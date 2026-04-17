import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNoteRealtime } from '../hooks/useNoteRealtime';
import { useNotes } from '../hooks/useNotes';
import { 
  Box, 
  Button, 
  TextField, 
  Typography, 
  Paper,
  CircularProgress,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  FormHelperText,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  Divider,
  Tooltip
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShareIcon from '@mui/icons-material/Share';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SaveIcon from '@mui/icons-material/Save';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CircleIcon from '@mui/icons-material/Circle';
import { motion } from 'framer-motion';

const CATEGORIES = ['Work', 'Personal', 'Ideas', 'Urgent'];

const categoryColors = {
  Work: '#60a5fa',
  Personal: '#4ade80',
  Ideas: '#fbbf24',
  Urgent: '#f87171',
};

const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const { createNote, updateNoteDetails } = useNotes(currentUser?.uid, currentUser?.email);
  const { note: realtimeNote, loading: realtimeLoading } = useNoteRealtime(id);
  
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [newCollaborator, setNewCollaborator] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const { register, handleSubmit, setValue, getValues, watch, control, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      content: '',
      category: '',
      tags: []
    }
  });

  const tags = watch('tags');
  const watchedCategory = watch('category');

  useEffect(() => {
    if (id && realtimeNote) {
      setValue('title', realtimeNote.title);
      setValue('content', realtimeNote.content);
      setValue('category', realtimeNote.category || '');
      setValue('tags', realtimeNote.tags || []);
    }
  }, [id, realtimeNote, setValue]);

  const handleSave = async (data, noteId) => {
    if (saving) return;
    setSaving(true);
    try {
      if (noteId) {
        await updateNoteDetails(noteId, data);
        setSnackbar({ open: true, message: 'Note saved successfully!', severity: 'success' });
      } else {
        const newId = await createNote(data);
        setSnackbar({ open: true, message: 'Note created!', severity: 'success' });
        navigate(`/note/${newId}`, { replace: true });
      }
    } catch (err) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const onSubmit = (data) => {
    handleSave(data, id);
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagsInput.trim() !== '') {
      e.preventDefault();
      const currentTags = getValues('tags');
      if (!currentTags.includes(tagsInput.trim())) {
        setValue('tags', [...currentTags, tagsInput.trim()]);
      }
      setTagsInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setValue('tags', tags.filter(t => t !== tagToRemove));
  };

  const handleAddCollaborator = async () => {
    if (!newCollaborator.trim()) return;
    try {
      const currentCollabs = realtimeNote?.collaborators || [];
      if (!currentCollabs.includes(newCollaborator.trim())) {
        await updateNoteDetails(id, {
          collaborators: [...currentCollabs, newCollaborator.trim()]
        });
        setSnackbar({ open: true, message: 'Collaborator added!', severity: 'success' });
        setNewCollaborator('');
      }
    } catch (err) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
    }
  };

  const handleRemoveCollaborator = async (collab) => {
    try {
      const currentCollabs = realtimeNote?.collaborators || [];
      await updateNoteDetails(id, {
        collaborators: currentCollabs.filter(c => c !== collab)
      });
      setSnackbar({ open: true, message: 'Collaborator removed', severity: 'info' });
    } catch (err) {
      setSnackbar({ open: true, message: err.message, severity: 'error' });
    }
  };

  if (id && realtimeLoading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', mt: 12, gap: 2 }}>
        <CircularProgress sx={{ color: '#8b5cf6' }} />
        <Typography variant="body2" sx={{ color: '#71717a' }}>Loading note...</Typography>
      </Box>
    );
  }

  const isOwner = !id || (realtimeNote && realtimeNote.userId === currentUser.uid);

  return (
    <Box sx={{ width: '100%', maxWidth: 900, mx: 'auto' }}>
      {/* Header Bar */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              onClick={() => navigate('/')}
              component={motion.button}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              sx={{
                color: '#a1a1aa',
                background: 'rgba(139, 92, 246, 0.08)',
                border: '1px solid rgba(139, 92, 246, 0.12)',
                '&:hover': { background: 'rgba(139, 92, 246, 0.15)', color: '#e4e4e7' },
              }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h5"
              sx={{
                background: 'linear-gradient(135deg, #e4e4e7 0%, #a78bfa 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.2rem', sm: '1.5rem' },
              }}
            >
              {id ? 'Edit Note' : 'Create Note'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {id && realtimeNote && (
              <Tooltip title="Real-time sync active">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CircleIcon sx={{ fontSize: 10, color: '#22c55e', animation: 'pulse 2s infinite' }} />
                  <Typography variant="caption" sx={{ color: '#71717a' }}>Live</Typography>
                </Box>
              </Tooltip>
            )}
            {id && !isOwner && (
              <Chip
                label="Shared with you"
                size="small"
                sx={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  color: '#60a5fa',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  fontWeight: 600,
                }}
              />
            )}
            {id && isOwner && (
              <Button
                variant="outlined"
                startIcon={<ShareIcon />}
                onClick={() => setShareDialogOpen(true)}
                size="small"
                sx={{ borderRadius: 3 }}
              >
                Share
              </Button>
            )}
          </Box>
        </Box>
      </motion.div>

      {/* Editor Paper */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            background: 'rgba(19, 19, 26, 0.6)',
            backdropFilter: 'blur(40px)',
            border: '1px solid rgba(139, 92, 246, 0.1)',
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Title */}
            <TextField
              placeholder="Untitled Note"
              fullWidth
              variant="outlined"
              {...register('title', { 
                required: 'Title is required',
                minLength: { value: 3, message: 'Title must be at least 3 characters' }
              })}
              error={!!errors.title}
              helperText={errors.title?.message}
              sx={{
                mb: 3,
                '& .MuiOutlinedInput-root': {
                  fontSize: { xs: '1.3rem', sm: '1.6rem' },
                  fontWeight: 700,
                  '& input': { color: '#e4e4e7' },
                },
              }}
            />

            {/* Category & Tags Row */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
              <FormControl sx={{ minWidth: { xs: '100%', sm: 200 } }} error={!!errors.category}>
                <InputLabel>Category</InputLabel>
                <Select
                  label="Category"
                  defaultValue=""
                  {...register('category', { required: 'Select a category' })}
                  sx={{
                    background: 'rgba(19, 19, 26, 0.6)',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(139, 92, 246, 0.15)',
                    },
                  }}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CircleIcon sx={{ fontSize: 10, color: categoryColors[selected] || '#8b5cf6' }} />
                      {selected}
                    </Box>
                  )}
                >
                  {CATEGORIES.map(cat => (
                    <MenuItem key={cat} value={cat}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CircleIcon sx={{ fontSize: 10, color: categoryColors[cat] }} />
                        {cat}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
                {errors.category && <FormHelperText>{errors.category.message}</FormHelperText>}
              </FormControl>

              <TextField
                placeholder="Add tags (press Enter)"
                fullWidth
                variant="outlined"
                size="medium"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                onKeyDown={handleAddTag}
                InputProps={{
                  startAdornment: (
                    <Box sx={{ mr: 0.5, display: 'flex' }}>
                      <LocalOfferIcon sx={{ color: '#71717a', fontSize: 20 }} />
                    </Box>
                  ),
                }}
              />
            </Box>

            {/* Tags Display */}
            {tags?.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                {tags.map((tag, idx) => (
                  <Chip
                    key={idx}
                    label={`#${tag}`}
                    onDelete={() => handleRemoveTag(tag)}
                    component={motion.div}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    sx={{
                      background: 'rgba(139, 92, 246, 0.1)',
                      color: '#a78bfa',
                      border: '1px solid rgba(139, 92, 246, 0.2)',
                      fontWeight: 500,
                      '& .MuiChip-deleteIcon': { color: '#71717a', '&:hover': { color: '#ef4444' } },
                    }}
                  />
                ))}
              </Box>
            )}

            {/* Content */}
            <TextField
              placeholder="Start writing your note..."
              fullWidth
              multiline
              rows={14}
              variant="outlined"
              {...register('content', { 
                required: 'Content cannot be empty',
                minLength: { value: 10, message: 'Content must be at least 10 characters' }
              })}
              error={!!errors.content}
              helperText={errors.content?.message}
              sx={{
                mb: 4,
                '& .MuiOutlinedInput-root': {
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  '& textarea': { color: '#d4d4d8' },
                },
              }}
            />

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                onClick={() => navigate('/')}
                sx={{ color: '#71717a', '&:hover': { background: 'rgba(255,255,255,0.05)' } }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={saving}
                startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
                component={motion.button}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                sx={{ px: 4 }}
              >
                {saving ? 'Saving...' : 'Save Note'}
              </Button>
            </Box>
          </form>
        </Paper>
      </motion.div>

      {/* Collaborator Info below editor */}
      {id && realtimeNote?.collaborators?.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <Box
            sx={{
              mt: 3,
              p: 2.5,
              borderRadius: 3,
              background: 'rgba(19, 19, 26, 0.4)',
              border: '1px solid rgba(139, 92, 246, 0.08)',
            }}
          >
            <Typography variant="body2" sx={{ color: '#71717a', fontWeight: 600, mb: 1 }}>
              Collaborators ({realtimeNote.collaborators.length})
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {realtimeNote.collaborators.map((c, i) => (
                <Chip
                  key={i}
                  label={c}
                  size="small"
                  sx={{
                    background: 'rgba(59, 130, 246, 0.08)',
                    color: '#60a5fa',
                    border: '1px solid rgba(59, 130, 246, 0.15)',
                  }}
                />
              ))}
            </Box>
          </Box>
        </motion.div>
      )}

      {/* Share Dialog */}
      <Dialog open={shareDialogOpen} onClose={() => setShareDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, pb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <PersonAddIcon sx={{ color: '#8b5cf6' }} />
          Share Note
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#71717a', mb: 2.5 }}>
            Add collaborators by entering their email address or UID.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <TextField
              placeholder="email@example.com"
              fullWidth
              size="small"
              value={newCollaborator}
              onChange={(e) => setNewCollaborator(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCollaborator()}
            />
            <Button variant="contained" onClick={handleAddCollaborator} sx={{ px: 3 }}>
              Add
            </Button>
          </Box>

          <Divider sx={{ borderColor: 'rgba(139, 92, 246, 0.1)', mb: 2 }} />

          <Typography variant="body2" sx={{ color: '#71717a', fontWeight: 600, mb: 1 }}>
            Current Collaborators
          </Typography>
          {(!realtimeNote?.collaborators || realtimeNote.collaborators.length === 0) ? (
            <Typography variant="body2" sx={{ color: '#52525b', fontStyle: 'italic' }}>
              No collaborators added yet.
            </Typography>
          ) : (
            <List dense sx={{ maxHeight: 250, overflow: 'auto' }}>
              {realtimeNote.collaborators.map((collab, idx) => (
                <ListItem
                  key={idx}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      onClick={() => handleRemoveCollaborator(collab)}
                      size="small"
                      sx={{ color: '#71717a', '&:hover': { color: '#ef4444', background: 'rgba(239,68,68,0.1)' } }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  }
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    '&:hover': { background: 'rgba(139, 92, 246, 0.05)' },
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                      }}
                    >
                      {collab.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={collab}
                    primaryTypographyProps={{ fontSize: '0.85rem', color: '#d4d4d8' }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setShareDialogOpen(false)} sx={{ color: '#a1a1aa' }}>
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={4000} 
        onClose={() => setSnackbar(prev => ({...prev, open: false}))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{
            borderRadius: 3,
            fontWeight: 500,
            ...(snackbar.severity === 'success' && {
              background: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#4ade80',
            }),
            ...(snackbar.severity === 'error' && {
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#f87171',
            }),
            ...(snackbar.severity === 'info' && {
              background: 'rgba(59, 130, 246, 0.15)',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              color: '#60a5fa',
            }),
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Pulse animation for live indicator */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </Box>
  );
};

export default Editor;
