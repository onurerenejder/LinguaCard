import { useState, useEffect, useCallback } from 'react';
import notesService from '../services/notesService.js';
import { DEFAULT_USER_ID } from '../utils/constants.js';

/**
 * Custom hook for managing notes state and operations
 * @param {string} userId - User ID
 * @returns {Object} Notes state and functions
 */
export const useNotes = (userId = DEFAULT_USER_ID) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all notes
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notesService.getAllNotes(userId);
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Create a new note
  const createNote = useCallback(async (noteData) => {
    setLoading(true);
    setError(null);
    try {
      const newNote = await notesService.createNote(noteData, userId);
      await fetchNotes();
      return newNote;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchNotes]);

  // Update an existing note
  const updateNote = useCallback(async (noteId, updateData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedNote = await notesService.updateNote(noteId, updateData, userId);
      await fetchNotes();
      return updatedNote;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchNotes]);

  // Delete a note
  const deleteNote = useCallback(async (noteId) => {
    setLoading(true);
    setError(null);
    try {
      await notesService.deleteNote(noteId, userId);
      await fetchNotes();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchNotes]);

  // Initial fetch
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    refetch: fetchNotes,
  };
};
