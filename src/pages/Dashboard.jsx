import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotes } from '../hooks/useNotes';
import useDebounce from '../hooks/useDebounce';
import { 
  Box, 
  Button, 
  Grid, 
  TextField, 
  Typography, 
  Card, 
  CardContent, 
  CardActions,
  CircularProgress,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import SortIcon from '@mui/icons-material/Sort';
import DeleteIcon from '@mui/icons-material/Delete';
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Work', 'Personal', 'Ideas', 'Urgent'];

const categoryColors = {
  Work: { bg: 'rgba(59, 130, 246, 0.12)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
  Personal: { bg: 'rgba(34, 197, 94, 0.12)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
  Ideas: { bg: 'rgba(251, 191, 36, 0.12)', text: '#fbbf24', border: 'rgba(251, 191, 36, 0.3)' },
  Urgent: { bg: 'rgba(239, 68, 68, 0.12)', text: '#f87171', border: 'rgba(239, 68, 68, 0.3)' },
};

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { notes, loading, error, fetchNotes, removeNote, hasMore } = useNotes(currentUser?.uid, currentUser?.email);
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [category, setCategory] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  useEffect(() => {
    if (currentUser?.uid) {
      fetchNotes(debouncedSearch, category, false);
    }
  }, [debouncedSearch, category, currentUser, fetchNotes]);

  const handleLoadMore = () => {
    fetchNotes(debouncedSearch, category, true);
  };

  const handleDeleteClick = (e, note) => {
    e.stopPropagation();
    setNoteToDelete(note);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (noteToDelete) {
      await removeNote(noteToDelete.id);
      setDeleteDialogOpen(false);
      setNoteToDelete(null);
    }
  };

  const sortedNotes = [...notes].sort((a, b) => {
    const aTime = a.updatedAt?.toMillis?.() || 0;
    const bTime = b.updatedAt?.toMillis?.() || 0;
    return sortOrder === 'desc' ? bTime - aTime : aTime - bTime;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <Box sx={{ pb: 4, width: '100%' }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: { xs: 3, md: 4 }, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography
              variant="h4"
              sx={{
                background: 'linear-gradient(135deg, #e4e4e7 0%, #a78bfa 50%, #ec4899 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.6rem', sm: '2rem', md: '2.2rem' },
              }}
            >
              My Notes
            </Typography>
            <Typography variant="body2" sx={{ color: '#71717a', mt: 0.5 }}>
              {notes.length} note{notes.length !== 1 ? 's' : ''} • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            onClick={() => navigate('/note/new')}
            component={motion.button}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            sx={{ px: 3, py: 1.2 }}
          >
            Create Note
          </Button>
        </Box>
      </motion.div>

      {/* Search & Filters Bar */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            mb: 4,
            flexDirection: { xs: 'column', md: 'row' },
            p: { xs: 2, md: 2.5 },
            borderRadius: 3,
            background: 'rgba(19, 19, 26, 0.5)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(139, 92, 246, 0.08)',
          }}
        >
          <TextField 
            placeholder="Search notes..." 
            variant="outlined" 
            fullWidth
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#71717a' }} />
                </InputAdornment>
              ),
            }}
          />
          <FormControl sx={{ minWidth: { xs: '100%', md: 180 } }} size="small">
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
              sx={{
                background: 'rgba(19, 19, 26, 0.6)',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(139, 92, 246, 0.15)',
                },
              }}
            >
              <MenuItem value=""><em>All</em></MenuItem>
              {CATEGORIES.map(cat => (
                <MenuItem key={cat} value={cat}>{cat}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            variant="outlined"
            startIcon={<SortIcon />}
            onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
            sx={{ minWidth: { xs: '100%', md: 140 }, whiteSpace: 'nowrap' }}
          >
            {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
          </Button>
        </Box>
      </motion.div>

      {/* Content */}
      {loading && notes.length === 0 ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', my: 12, gap: 2 }}>
          <CircularProgress sx={{ color: '#8b5cf6' }} />
          <Typography variant="body2" sx={{ color: '#71717a' }}>Loading your notes...</Typography>
        </Box>
      ) : error ? (
        <Box
          sx={{
            textAlign: 'center',
            my: 10,
            p: 4,
            borderRadius: 3,
            background: 'rgba(239, 68, 68, 0.05)',
            border: '1px solid rgba(239, 68, 68, 0.15)',
          }}
        >
          <Typography variant="h6" sx={{ color: '#f87171', mb: 1 }}>Error loading notes</Typography>
          <Typography variant="body2" sx={{ color: '#a1a1aa' }}>{error}</Typography>
        </Box>
      ) : (
        <>
          <Grid container spacing={2.5} component={motion.div} variants={containerVariants} initial="hidden" animate="visible">
            <AnimatePresence>
              {sortedNotes.map((note) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={note.id}>
                  <motion.div variants={itemVariants} layout>
                    <Card
                      onClick={() => navigate(`/note/${note.id}`)}
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          borderColor: 'rgba(139, 92, 246, 0.3)',
                          boxShadow: '0 8px 32px rgba(139, 92, 246, 0.15)',
                          '& .delete-btn': { opacity: 1 },
                        },
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 3,
                          background: note.category
                            ? `linear-gradient(90deg, ${categoryColors[note.category]?.text || '#8b5cf6'}, transparent)`
                            : 'linear-gradient(90deg, #8b5cf6, transparent)',
                          opacity: 0.6,
                        },
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5, gap: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem', lineHeight: 1.3, flex: 1 }} noWrap>
                            {note.title}
                          </Typography>
                          {note.category && (
                            <Chip
                              label={note.category}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                background: categoryColors[note.category]?.bg || 'rgba(139, 92, 246, 0.12)',
                                color: categoryColors[note.category]?.text || '#a78bfa',
                                border: `1px solid ${categoryColors[note.category]?.border || 'rgba(139, 92, 246, 0.3)'}`,
                              }}
                            />
                          )}
                        </Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#71717a',
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            fontSize: '0.85rem',
                            lineHeight: 1.6,
                          }}
                        >
                          {note.content}
                        </Typography>
                        {note.tags?.length > 0 && (
                          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {note.tags.slice(0, 3).map((tag, idx) => (
                              <Chip
                                key={idx}
                                label={`#${tag}`}
                                size="small"
                                sx={{
                                  height: 20,
                                  fontSize: '0.65rem',
                                  fontWeight: 500,
                                  background: 'rgba(139, 92, 246, 0.08)',
                                  color: '#a78bfa',
                                  border: 'none',
                                }}
                              />
                            ))}
                            {note.tags.length > 3 && (
                              <Chip label={`+${note.tags.length - 3}`} size="small" sx={{ height: 20, fontSize: '0.65rem', background: 'rgba(255,255,255,0.05)', color: '#71717a', border: 'none' }} />
                            )}
                          </Box>
                        )}
                      </CardContent>
                      <CardActions sx={{ justifyContent: 'space-between', px: 2.5, pb: 2, pt: 0 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTimeIcon sx={{ fontSize: 14, color: '#52525b' }} />
                          <Typography variant="caption" sx={{ color: '#52525b', fontSize: '0.7rem' }}>
                            {note.updatedAt?.toDate?.()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) || 'Just now'}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          {note.collaborators?.length > 0 && (
                            <Chip
                              icon={<PeopleIcon sx={{ fontSize: '14px !important', color: '#60a5fa !important' }} />}
                              label={note.collaborators.length}
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: '0.7rem',
                                background: 'rgba(59, 130, 246, 0.1)',
                                color: '#60a5fa',
                                border: '1px solid rgba(59, 130, 246, 0.2)',
                              }}
                            />
                          )}
                          {note.userId !== currentUser.uid && (
                            <Chip
                              label="Shared"
                              size="small"
                              sx={{
                                height: 22,
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                background: 'rgba(59, 130, 246, 0.1)',
                                color: '#60a5fa',
                                border: '1px solid rgba(59, 130, 246, 0.2)',
                              }}
                            />
                          )}
                          {note.userId === currentUser.uid && (
                            <Box
                              className="delete-btn"
                              component={motion.div}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => handleDeleteClick(e, note)}
                              sx={{
                                opacity: 0,
                                cursor: 'pointer',
                                p: 0.5,
                                borderRadius: 1,
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'all 0.2s',
                                '&:hover': { background: 'rgba(239, 68, 68, 0.1)' },
                              }}
                            >
                              <DeleteIcon sx={{ fontSize: 18, color: '#71717a', '&:hover': { color: '#ef4444' } }} />
                            </Box>
                          )}
                        </Box>
                      </CardActions>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </AnimatePresence>
          </Grid>
          
          {notes.length === 0 && !loading && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <Box
                sx={{
                  textAlign: 'center',
                  my: 10,
                  p: 6,
                  borderRadius: 4,
                  background: 'rgba(19, 19, 26, 0.5)',
                  border: '1px dashed rgba(139, 92, 246, 0.2)',
                }}
              >
                <Typography variant="h5" sx={{ color: '#52525b', mb: 1, fontWeight: 600 }}>No notes yet</Typography>
                <Typography variant="body2" sx={{ color: '#3f3f46', mb: 3 }}>Create your first note to get started.</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/note/new')}>
                  Create Note
                </Button>
              </Box>
            </motion.div>
          )}

          {notes.length > 0 && hasMore && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
              <Button 
                variant="outlined" 
                onClick={handleLoadMore}
                disabled={loading}
                sx={{ px: 5 }}
              >
                {loading ? <CircularProgress size={20} sx={{ color: '#8b5cf6' }} /> : 'Load More'}
              </Button>
            </Box>
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>Delete Note</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#a1a1aa' }}>
            Are you sure you want to delete <strong style={{ color: '#e4e4e7' }}>"{noteToDelete?.title}"</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} sx={{ color: '#a1a1aa' }}>Cancel</Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              boxShadow: '0 4px 14px rgba(239, 68, 68, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
                boxShadow: '0 6px 20px rgba(239, 68, 68, 0.4)',
              },
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
