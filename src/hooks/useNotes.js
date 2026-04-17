import { useState, useCallback, useRef } from 'react';
import { db } from '../firebase/config';
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  startAfter, 
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';

const NOTES_PER_PAGE = 10;

export const useNotes = (userId, userEmail) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const lastVisibleRef = useRef(null);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotes = useCallback(async (searchTerm = '', filterCategory = '', isLoadMore = false) => {
    if (!userId) return;
    
    try {
      setLoading(true);
      let notesRef = collection(db, 'notes');
      
      // Basic query for user's notes OR where user is a collaborator
      // Note: Firestore doesn't support logical OR across different fields easily in a single query
      // For simplicity in a real app, we might query twice (owned + collaborated) and merge, 
      // or just query where 'collaborators' array-contains userEmail (and add owner email to collaborators).
      // Here we assume owner UID is what we check, and we will query owned notes first.
      
      let q = query(
        notesRef, 
        where('userId', '==', userId),
        orderBy('updatedAt', 'desc')
      );

      // Category filtering is done client-side to avoid needing extra Firestore composite indexes

      if (isLoadMore && lastVisibleRef.current) {
        q = query(q, startAfter(lastVisibleRef.current), limit(NOTES_PER_PAGE));
      } else {
        q = query(q, limit(NOTES_PER_PAGE));
      }

      const querySnapshot = await getDocs(q);
      
      let newNotes = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Fetch collaborated notes if this is the initial load (to avoid fetching all every time we paginate)
      // Since 'collaborators' array-contains doesn't use orderBy, we can fetch all shared notes at once
      if (!isLoadMore && userEmail) {
        const qCollabEmail = query(notesRef, where('collaborators', 'array-contains', userEmail));
        const qCollabUid = query(notesRef, where('collaborators', 'array-contains', userId));
        
        const [snapEmail, snapUid] = await Promise.all([getDocs(qCollabEmail), getDocs(qCollabUid)]);
        
        const collabNotes = [...snapEmail.docs, ...snapUid.docs].map(doc => ({
          id: doc.id, ...doc.data()
        }));

        // Deduplicate using a Map
        const allNotes = [...newNotes, ...collabNotes];
        newNotes = Array.from(new Map(allNotes.map(item => [item.id, item])).values());
        
        // Re-apply the category filter to the merged set since we couldn't query it for array-contains without an index
        if (filterCategory) {
          newNotes = newNotes.filter(n => n.category === filterCategory);
        }

        // Sort by updatedAt descending
        newNotes.sort((a, b) => (b.updatedAt?.toMillis() || 0) - (a.updatedAt?.toMillis() || 0));
      }

      // Basic client-side search filtering
      let filteredNotes = newNotes;
      if (searchTerm) {
        const lowerTerm = searchTerm.toLowerCase();
        filteredNotes = filteredNotes.filter(n => 
          n.title.toLowerCase().includes(lowerTerm) || 
          n.content.toLowerCase().includes(lowerTerm)
        );
      }

      // Client-side category filtering
      if (filterCategory) {
        filteredNotes = filteredNotes.filter(n => n.category === filterCategory);
      }

      if (isLoadMore) {
        setNotes(prev => [...prev, ...filteredNotes]);
      } else {
        setNotes(filteredNotes);
      }

      const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
      lastVisibleRef.current = lastDoc;
      setHasMore(querySnapshot.docs.length === NOTES_PER_PAGE);

    } catch (err) {
      console.error("Error fetching notes:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId, userEmail]);

  const createNote = async (data) => {
    try {
      const newNote = {
        ...data,
        userId,
        collaborators: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      const docRef = await addDoc(collection(db, 'notes'), newNote);
      return docRef.id;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateNoteDetails = async (id, data) => {
    try {
      const docRef = doc(db, 'notes', id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeNote = async (id) => {
    try {
      await deleteDoc(doc(db, 'notes', id));
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return {
    notes,
    loading,
    error,
    hasMore,
    fetchNotes,
    createNote,
    updateNoteDetails,
    removeNote
  };
};
