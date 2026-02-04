import api from './api.js';
import { DEFAULT_USER_ID } from '../utils/constants.js';

/**
 * Service layer for Notes API calls
 * Handles all HTTP requests related to notebook entries
 */
class NotesService {
  /**
   * Get all notes
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of notes
   */
  async getAllNotes(userId = DEFAULT_USER_ID) {
    const response = await api.get('/notes', { params: { userId } });
    return response.data;
  }

  /**
   * Get a single note by ID
   * @param {string} noteId - Note ID
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Note object
   */
  async getNoteById(noteId, userId = DEFAULT_USER_ID) {
    const response = await api.get(`/notes/${noteId}`, { params: { userId } });
    return response.data;
  }

  /**
   * Create a new note
   * @param {Object} noteData - Note data (title, content, topic)
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Created note
   */
  async createNote(noteData, userId = DEFAULT_USER_ID) {
    const response = await api.post('/notes', { ...noteData, userId });
    return response.data;
  }

  /**
   * Update an existing note
   * @param {string} noteId - Note ID
   * @param {Object} updateData - Updated note data
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Updated note
   */
  async updateNote(noteId, updateData, userId = DEFAULT_USER_ID) {
    const response = await api.put(`/notes/${noteId}`, { ...updateData, userId });
    return response.data;
  }

  /**
   * Delete a note
   * @param {string} noteId - Note ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   */
  async deleteNote(noteId, userId = DEFAULT_USER_ID) {
    await api.delete(`/notes/${noteId}`, { params: { userId } });
  }
}

export default new NotesService();
