import { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';

export const useNoteRealtime = (noteId) => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!noteId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const docRef = doc(db, 'notes', noteId);
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setNote({ id: docSnap.id, ...docSnap.data() });
      } else {
        setNote(null);
        setError("Note not found or deleted");
      }
      setLoading(false);
    }, (err) => {
      console.error("Realtime note fetch error:", err);
      setError(err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [noteId]);

  return { note, loading, error };
};
