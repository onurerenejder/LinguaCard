import { db } from '../config/firebase.js';
import admin from 'firebase-admin';

const NOTES_COLLECTION = 'notes';
const DEFAULT_USER_ID = 'default';

/**
 * Service layer for Notes operations
 * Handles all business logic related to notebook entries
 */
class NotesService {
  /**
   * Get all notes
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Array>} Array of note documents
   */
  async getAllNotes(userId = DEFAULT_USER_ID) {
    try {
      const snapshot = await db
        .collection(NOTES_COLLECTION)
        .where('userId', '==', userId)
        .get();

      const notes = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Index gerektirmemesi için sıralamayı client-side yapıyoruz
      return notes.sort((a, b) => {
        const aTime = a.createdAt?.toMillis?.() ?? 0;
        const bTime = b.createdAt?.toMillis?.() ?? 0;
        return bTime - aTime; // en yeni en üstte
      });
    } catch (error) {
      console.error('Error fetching all notes:', error);
      throw new Error('Failed to fetch notes');
    }
  }

  /**
   * Get a single note by ID
   * @param {string} noteId - Note document ID
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Note document
   */
  async getNoteById(noteId, userId = DEFAULT_USER_ID) {
    try {
      const noteRef = db.collection(NOTES_COLLECTION).doc(noteId);
      const noteDoc = await noteRef.get();

      if (!noteDoc.exists) {
        throw new Error('Note not found');
      }

      const noteData = noteDoc.data();
      if (noteData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      return {
        id: noteDoc.id,
        ...noteData,
      };
    } catch (error) {
      console.error('Error fetching note:', error);
      throw error;
    }
  }

  /**
   * Create a new note
   * @param {Object} noteData - Note data (title, content, topic)
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Created note document
   */
  async createNote(noteData, userId = DEFAULT_USER_ID) {
    try {
      const { title, content, topic } = noteData;

      // Validation
      if (!title || !content) {
        throw new Error('Title and content are required');
      }

      const newNote = {
        title: title.trim(),
        content: content.trim(),
        topic: topic?.trim() || '',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        userId,
      };

      const docRef = await db.collection(NOTES_COLLECTION).add(newNote);

      return {
        id: docRef.id,
        ...newNote,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error('Error creating note:', error);
      throw error;
    }
  }

  /**
   * Update an existing note
   * @param {string} noteId - Note document ID
   * @param {Object} updateData - Updated note data
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Updated note document
   */
  async updateNote(noteId, updateData, userId = DEFAULT_USER_ID) {
    try {
      const noteRef = db.collection(NOTES_COLLECTION).doc(noteId);

      // Verify the note belongs to the user
      const noteDoc = await noteRef.get();
      if (!noteDoc.exists) {
        throw new Error('Note not found');
      }

      const noteData = noteDoc.data();
      if (noteData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      const updateFields = {
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      if (updateData.title !== undefined) {
        updateFields.title = updateData.title.trim();
      }
      if (updateData.content !== undefined) {
        updateFields.content = updateData.content.trim();
      }
      if (updateData.topic !== undefined) {
        updateFields.topic = updateData.topic.trim() || '';
      }

      await noteRef.update(updateFields);

      const updatedDoc = await noteRef.get();
      return {
        id: updatedDoc.id,
        ...updatedDoc.data(),
      };
    } catch (error) {
      console.error('Error updating note:', error);
      throw error;
    }
  }

  /**
   * Delete a note
   * @param {string} noteId - Note document ID
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<void>}
   */
  async deleteNote(noteId, userId = DEFAULT_USER_ID) {
    try {
      const noteRef = db.collection(NOTES_COLLECTION).doc(noteId);

      // Verify the note belongs to the user
      const noteDoc = await noteRef.get();
      if (!noteDoc.exists) {
        throw new Error('Note not found');
      }

      const noteData = noteDoc.data();
      if (noteData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      await noteRef.delete();
    } catch (error) {
      console.error('Error deleting note:', error);
      throw error;
    }
  }
}

export default new NotesService();
