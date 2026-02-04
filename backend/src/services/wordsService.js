import { db } from '../config/firebase.js';
import admin from 'firebase-admin';

const WORDS_COLLECTION = 'words';
const DEFAULT_USER_ID = 'default';

/**
 * Convert Firestore Timestamp to serializable format
 */
const serializeTimestamp = (timestamp) => {
  if (!timestamp || timestamp === null || timestamp === undefined) {
    return null;
  }

  try {
    // If it's a Firestore Timestamp, convert to Date
    if (timestamp.toDate && typeof timestamp.toDate === 'function') {
      const date = timestamp.toDate();
      return date.toISOString();
    }

    // If it's already a Date object
    if (timestamp instanceof Date) {
      return timestamp.toISOString();
    }

    // If it's {seconds, nanoseconds} format (from Firestore)
    if (timestamp.seconds !== undefined && typeof timestamp.seconds === 'number') {
      const date = new Date(timestamp.seconds * 1000);
      if (!isNaN(date.getTime())) {
        return date.toISOString();
      }
    }

    // If it's already an ISO string, return as is
    if (typeof timestamp === 'string' && timestamp.includes('T')) {
      return timestamp;
    }

    return null;
  } catch (error) {
    console.error('Error serializing timestamp:', error, timestamp);
    return null;
  }
};

/**
 * Serialize word document for JSON response
 */
const serializeWord = (doc) => {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    createdAt: serializeTimestamp(data.createdAt),
    learnedAt: serializeTimestamp(data.learnedAt),
    updatedAt: serializeTimestamp(data.updatedAt),
  };
};

/**
 * Service layer for Words operations
 * Handles all business logic related to vocabulary words
 */
class WordsService {
  /**
   * Get all words
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Array>} Array of word documents
   */
  async getAllWords(userId = DEFAULT_USER_ID) {
    try {
      const snapshot = await db
        .collection(WORDS_COLLECTION)
        .where('userId', '==', userId)
        .get();

      const words = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // İsteğe bağlı: en yeni en üstte olacak şekilde client-side sıralama
      return words.sort((a, b) => {
        const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return bTime - aTime; // desc
      });
    } catch (error) {
      console.error('Error fetching all words:', error);
      throw new Error('Failed to fetch words');
    }
  }

  /**
   * Get unlearned words only
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Array>} Array of unlearned word documents
   */
  async getUnlearnedWords(userId = DEFAULT_USER_ID) {
    try {
      const snapshot = await db
        .collection(WORDS_COLLECTION)
        .where('userId', '==', userId)
        .where('status', '==', 'unlearned')
        .get();

      return snapshot.docs.map(serializeWord);
    } catch (error) {
      console.error('Error fetching unlearned words:', error);
      throw new Error('Failed to fetch unlearned words');
    }
  }

  /**
   * Get learned words only
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Array>} Array of learned word documents
   */
  async getLearnedWords(userId = DEFAULT_USER_ID) {
    try {
      const snapshot = await db
        .collection(WORDS_COLLECTION)
        .where('userId', '==', userId)
        .where('status', '==', 'learned')
        .get();

      const words = snapshot.docs.map(serializeWord);

      // Öğrenilme tarihine göre client-side sıralama (yeni en üstte)
      return words.sort((a, b) => {
        const aTime = a.learnedAt ? new Date(a.learnedAt).getTime() : 0;
        const bTime = b.learnedAt ? new Date(b.learnedAt).getTime() : 0;
        return bTime - aTime; // desc
      });
    } catch (error) {
      console.error('Error fetching learned words:', error);
      throw new Error('Failed to fetch learned words');
    }
  }

  /**
   * Create a new word
   * @param {Object} wordData - Word data (englishWord, turkishMeaning)
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Created word document
   */
  async createWord(wordData, userId = DEFAULT_USER_ID) {
    try {
      const { englishWord, turkishMeaning } = wordData;

      // Validation
      if (!englishWord || !turkishMeaning) {
        throw new Error('English word and Turkish meaning are required');
      }

      const newWord = {
        englishWord: englishWord.trim(),
        turkishMeaning: turkishMeaning.trim(),
        status: 'unlearned',
        category: wordData.category?.trim() || '',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        learnedAt: null,
        userId,
      };

      const docRef = await db.collection(WORDS_COLLECTION).add(newWord);

      // Fetch the created document to get the actual timestamp
      const createdDoc = await docRef.get();
      return serializeWord(createdDoc);
    } catch (error) {
      console.error('Error creating word:', error);
      throw error;
    }
  }

  /**
   * Mark a word as learned
   * @param {string} wordId - Word document ID
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Updated word document
   */
  async markAsLearned(wordId, userId = DEFAULT_USER_ID) {
    try {
      const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);

      // Verify the word belongs to the user
      const wordDoc = await wordRef.get();
      if (!wordDoc.exists) {
        throw new Error('Word not found');
      }

      const wordData = wordDoc.data();
      if (wordData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      await wordRef.update({
        status: 'learned',
        learnedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      const updatedDoc = await wordRef.get();
      return serializeWord(updatedDoc);
    } catch (error) {
      console.error('Error marking word as learned:', error);
      throw error;
    }
  }

  /**
   * Mark a word as unlearned (reset)
   * @param {string} wordId - Word document ID
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Updated word document
   */
  async markAsUnlearned(wordId, userId = DEFAULT_USER_ID) {
    try {
      const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);

      // Verify the word belongs to the user
      const wordDoc = await wordRef.get();
      if (!wordDoc.exists) {
        throw new Error('Word not found');
      }

      const wordData = wordDoc.data();
      if (wordData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      await wordRef.update({
        status: 'unlearned',
        learnedAt: null,
      });

      const updatedDoc = await wordRef.get();
      return serializeWord(updatedDoc);
    } catch (error) {
      console.error('Error marking word as unlearned:', error);
      throw error;
    }
  }

  /**
   * Update a word
   * @param {string} wordId - Word document ID
   * @param {Object} updateData - Updated word data (englishWord, turkishMeaning, category)
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Updated word document
   */
  async updateWord(wordId, updateData, userId = DEFAULT_USER_ID) {
    try {
      const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);

      // Verify the word belongs to the user
      const wordDoc = await wordRef.get();
      if (!wordDoc.exists) {
        throw new Error('Word not found');
      }

      const wordData = wordDoc.data();
      if (wordData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      const updateFields = {
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      };

      if (updateData.englishWord !== undefined) {
        updateFields.englishWord = updateData.englishWord.trim();
      }
      if (updateData.turkishMeaning !== undefined) {
        updateFields.turkishMeaning = updateData.turkishMeaning.trim();
      }
      if (updateData.category !== undefined) {
        updateFields.category = updateData.category.trim() || '';
      }

      await wordRef.update(updateFields);

      const updatedDoc = await wordRef.get();
      return serializeWord(updatedDoc);
    } catch (error) {
      console.error('Error updating word:', error);
      throw error;
    }
  }

  /**
   * Delete a word
   * @param {string} wordId - Word document ID
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<void>}
   */
  async deleteWord(wordId, userId = DEFAULT_USER_ID) {
    try {
      const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);

      // Verify the word belongs to the user
      const wordDoc = await wordRef.get();
      if (!wordDoc.exists) {
        throw new Error('Word not found');
      }

      const wordData = wordDoc.data();
      if (wordData.userId !== userId) {
        throw new Error('Unauthorized access');
      }

      await wordRef.delete();
    } catch (error) {
      console.error('Error deleting word:', error);
      throw error;
    }
  }

  /**
   * Get statistics for words
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Statistics object
   */
  async getStatistics(userId = DEFAULT_USER_ID) {
    try {
      const allWords = await this.getAllWords(userId);
      const learnedWords = allWords.filter((word) => word.status === 'learned');
      const unlearnedWords = allWords.filter((word) => word.status === 'unlearned');

      // Calculate weekly progress
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const weeklyLearned = learnedWords.filter((word) => {
        const learnedDate = word.learnedAt?.toDate?.() || word.learnedAt;
        return learnedDate && new Date(learnedDate) >= weekAgo;
      }).length;

      // Calculate monthly progress
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      const monthlyLearned = learnedWords.filter((word) => {
        const learnedDate = word.learnedAt?.toDate?.() || word.learnedAt;
        return learnedDate && new Date(learnedDate) >= monthAgo;
      }).length;

      // Category statistics
      const categoryStats = {};
      allWords.forEach((word) => {
        const category = word.category || 'Kategori Yok';
        if (!categoryStats[category]) {
          categoryStats[category] = { total: 0, learned: 0 };
        }
        categoryStats[category].total++;
        if (word.status === 'learned') {
          categoryStats[category].learned++;
        }
      });

      return {
        totalWords: allWords.length,
        learnedWords: learnedWords.length,
        unlearnedWords: unlearnedWords.length,
        weeklyLearned,
        monthlyLearned,
        categoryStats,
        progressPercentage: allWords.length > 0
          ? Math.round((learnedWords.length / allWords.length) * 100)
          : 0,
      };
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw new Error('Failed to fetch statistics');
    }
  }

  /**
   * Bulk update words (for batch operations)
   * @param {Array<string>} wordIds - Array of word IDs
   * @param {Object} updateData - Update data
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Result object
   */
  async bulkUpdateWords(wordIds, updateData, userId = DEFAULT_USER_ID) {
    try {
      const batch = db.batch();
      let successCount = 0;
      let errorCount = 0;

      for (const wordId of wordIds) {
        try {
          const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);
          const wordDoc = await wordRef.get();

          if (!wordDoc.exists) {
            errorCount++;
            continue;
          }

          const wordData = wordDoc.data();
          if (wordData.userId !== userId) {
            errorCount++;
            continue;
          }

          const updateFields = {
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          };

          if (updateData.status !== undefined) {
            updateFields.status = updateData.status;
            if (updateData.status === 'learned') {
              updateFields.learnedAt = admin.firestore.FieldValue.serverTimestamp();
            } else if (updateData.status === 'unlearned') {
              updateFields.learnedAt = null;
            }
          }
          if (updateData.category !== undefined) {
            updateFields.category = updateData.category.trim() || '';
          }

          batch.update(wordRef, updateFields);
          successCount++;
        } catch (error) {
          console.error(`Error updating word ${wordId}:`, error);
          errorCount++;
        }
      }

      await batch.commit();

      return {
        success: true,
        successCount,
        errorCount,
        total: wordIds.length,
      };
    } catch (error) {
      console.error('Error in bulk update:', error);
      throw error;
    }
  }

  /**
   * Bulk delete words
   * @param {Array<string>} wordIds - Array of word IDs
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Result object
   */
  async bulkDeleteWords(wordIds, userId = DEFAULT_USER_ID) {
    try {
      const batch = db.batch();
      let successCount = 0;
      let errorCount = 0;

      for (const wordId of wordIds) {
        try {
          const wordRef = db.collection(WORDS_COLLECTION).doc(wordId);
          const wordDoc = await wordRef.get();

          if (!wordDoc.exists) {
            errorCount++;
            continue;
          }

          const wordData = wordDoc.data();
          if (wordData.userId !== userId) {
            errorCount++;
            continue;
          }

          batch.delete(wordRef);
          successCount++;
        } catch (error) {
          console.error(`Error deleting word ${wordId}:`, error);
          errorCount++;
        }
      }

      await batch.commit();

      return {
        success: true,
        successCount,
        errorCount,
        total: wordIds.length,
      };
    } catch (error) {
      console.error('Error in bulk delete:', error);
      throw error;
    }
  }

  /**
   * Import words from array
   * @param {Array<Object>} wordsData - Array of word objects
   * @param {string} userId - User ID (default: 'default')
   * @returns {Promise<Object>} Result object
   */
  async importWords(wordsData, userId = DEFAULT_USER_ID) {
    try {
      const batch = db.batch();
      let successCount = 0;
      let errorCount = 0;

      for (const wordData of wordsData) {
        try {
          const { englishWord, turkishMeaning, category, status } = wordData;

          if (!englishWord || !turkishMeaning) {
            errorCount++;
            continue;
          }

          const newWord = {
            englishWord: englishWord.trim(),
            turkishMeaning: turkishMeaning.trim(),
            category: category?.trim() || '',
            status: status === 'learned' ? 'learned' : 'unlearned',
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            learnedAt: status === 'learned'
              ? admin.firestore.FieldValue.serverTimestamp()
              : null,
            userId,
          };

          const wordRef = db.collection(WORDS_COLLECTION).doc();
          batch.set(wordRef, newWord);
          successCount++;
        } catch (error) {
          console.error('Error importing word:', error);
          errorCount++;
        }
      }

      await batch.commit();

      return {
        success: true,
        successCount,
        errorCount,
        total: wordsData.length,
      };
    } catch (error) {
      console.error('Error in import words:', error);
      throw error;
    }
  }
}

export default new WordsService();
