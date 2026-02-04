import api from './api.js';
import { DEFAULT_USER_ID } from '../utils/constants.js';

/**
 * Service layer for Words API calls
 * Handles all HTTP requests related to vocabulary words
 */
class WordsService {
  /**
   * Get all words
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of words
   */
  async getAllWords(userId = DEFAULT_USER_ID) {
    const response = await api.get('/words', { params: { userId } });
    return response.data;
  }

  /**
   * Get unlearned words only
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of unlearned words
   */
  async getUnlearnedWords(userId = DEFAULT_USER_ID) {
    const response = await api.get('/words/unlearned', { params: { userId } });
    return response.data;
  }

  /**
   * Get learned words only
   * @param {string} userId - User ID
   * @returns {Promise<Array>} Array of learned words
   */
  async getLearnedWords(userId = DEFAULT_USER_ID) {
    const response = await api.get('/words/learned', { params: { userId } });
    return response.data;
  }

  /**
   * Create a new word
   * @param {Object} wordData - Word data (englishWord, turkishMeaning)
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Created word
   */
  async createWord(wordData, userId = DEFAULT_USER_ID) {
    const response = await api.post('/words', { ...wordData, userId });
    return response.data;
  }

  /**
   * Mark a word as learned
   * @param {string} wordId - Word ID
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Updated word
   */
  async markAsLearned(wordId, userId = DEFAULT_USER_ID) {
    const response = await api.patch(`/words/${wordId}/learn`, { userId });
    return response.data;
  }

  /**
   * Mark a word as unlearned
   * @param {string} wordId - Word ID
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Updated word
   */
  async markAsUnlearned(wordId, userId = DEFAULT_USER_ID) {
    const response = await api.patch(`/words/${wordId}/unlearn`, { userId });
    return response.data;
  }

  /**
   * Update a word
   * @param {string} wordId - Word ID
   * @param {Object} updateData - Update data (englishWord, turkishMeaning, category)
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Updated word
   */
  async updateWord(wordId, updateData, userId = DEFAULT_USER_ID) {
    const response = await api.patch(`/words/${wordId}`, { ...updateData, userId });
    return response.data;
  }

  /**
   * Delete a word
   * @param {string} wordId - Word ID
   * @param {string} userId - User ID
   * @returns {Promise<void>}
   */
  async deleteWord(wordId, userId = DEFAULT_USER_ID) {
    await api.delete(`/words/${wordId}`, { params: { userId } });
  }

  /**
   * Bulk update words
   * @param {Array<string>} wordIds - Array of word IDs
   * @param {Object} updateData - Update data
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Result object
   */
  async bulkUpdateWords(wordIds, updateData, userId = DEFAULT_USER_ID) {
    const response = await api.post('/words/bulk-update', { wordIds, updateData, userId });
    return response.data;
  }

  /**
   * Bulk delete words
   * @param {Array<string>} wordIds - Array of word IDs
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Result object
   */
  async bulkDeleteWords(wordIds, userId = DEFAULT_USER_ID) {
    const response = await api.post('/words/bulk-delete', { wordIds, userId });
    return response.data;
  }

  /**
   * Export words
   * @param {string} format - Export format ('json' or 'csv')
   * @param {string} userId - User ID
   * @returns {Promise<Blob>} File blob
   */
  async exportWords(format = 'json', userId = DEFAULT_USER_ID) {
    if (format === 'json') {
      // For JSON, get the data and create a blob manually
      const response = await api.get('/words/export', {
        params: { format, userId }
      });

      // Extract data from response
      const data = response.data?.data || response.data;
      const jsonString = JSON.stringify(data, null, 2);

      // Create blob with proper encoding
      return new Blob([jsonString], {
        type: 'application/json;charset=utf-8'
      });
    } else {
      // For CSV, get as blob
      const response = await api.get('/words/export', {
        params: { format, userId },
        responseType: 'blob'
      });

      // Validate blob
      if (!(response.data instanceof Blob)) {
        // If not a blob, convert text to blob
        const text = typeof response.data === 'string'
          ? response.data
          : await response.data.text();
        return new Blob([text], { type: 'text/csv;charset=utf-8' });
      }

      return response.data;
    }
  }

  /**
   * Import words from file
   * @param {File} file - File to import
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Result object
   */
  async importWords(file, userId = DEFAULT_USER_ID) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);

    const response = await api.post('/words/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  /**
   * Get word statistics
   * @param {string} userId - User ID
   * @returns {Promise<Object>} Statistics object
   */
  async getStatistics(userId = DEFAULT_USER_ID) {
    const response = await api.get('/words/statistics', { params: { userId } });
    return response.data;
  }
}

export default new WordsService();
