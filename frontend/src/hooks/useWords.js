import { useState, useEffect, useCallback } from 'react';
import wordsService from '../services/wordsService.js';
import { DEFAULT_USER_ID } from '../utils/constants.js';

/**
 * Custom hook for managing words state and operations
 * @param {string} userId - User ID
 * @returns {Object} Words state and functions
 */
export const useWords = (userId = DEFAULT_USER_ID) => {
  const [words, setWords] = useState([]);
  const [unlearnedWords, setUnlearnedWords] = useState([]);
  const [learnedWords, setLearnedWords] = useState([]);
  const [statistics, setStatistics] = useState({
    totalWords: 0,
    learnedWords: 0,
    unlearnedWords: 0,
    weeklyLearned: 0,
    monthlyLearned: 0,
    categoryStats: {},
    progressPercentage: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all words
  const fetchWords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await wordsService.getAllWords(userId);
      setWords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Fetch unlearned words
  const fetchUnlearnedWords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await wordsService.getUnlearnedWords(userId);
      setUnlearnedWords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Fetch learned words
  const fetchLearnedWords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await wordsService.getLearnedWords(userId);
      setLearnedWords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Fetch statistics
  const fetchStatistics = useCallback(async () => {
    try {
      const data = await wordsService.getStatistics(userId);
      setStatistics(data);
    } catch (err) {
      console.error('Error fetching statistics:', err);
    }
  }, [userId]);

  // Create a new word
  const createWord = useCallback(async (wordData) => {
    setLoading(true);
    setError(null);
    try {
      const newWord = await wordsService.createWord(wordData, userId);
      await Promise.all([fetchWords(), fetchUnlearnedWords(), fetchStatistics()]);
      return newWord;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchStatistics]);

  // Mark word as learned
  const markAsLearned = useCallback(async (wordId) => {
    setLoading(true);
    setError(null);
    try {
      await wordsService.markAsLearned(wordId, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Mark word as unlearned
  const markAsUnlearned = useCallback(async (wordId) => {
    setLoading(true);
    setError(null);
    try {
      await wordsService.markAsUnlearned(wordId, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Update a word
  const updateWord = useCallback(async (wordId, updateData) => {
    setLoading(true);
    setError(null);
    try {
      await wordsService.updateWord(wordId, updateData, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Delete a word
  const deleteWord = useCallback(async (wordId) => {
    setLoading(true);
    setError(null);
    try {
      await wordsService.deleteWord(wordId, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Bulk update words
  const bulkUpdateWords = useCallback(async (wordIds, updateData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await wordsService.bulkUpdateWords(wordIds, updateData, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Bulk delete words
  const bulkDeleteWords = useCallback(async (wordIds) => {
    setLoading(true);
    setError(null);
    try {
      const result = await wordsService.bulkDeleteWords(wordIds, userId);
      await Promise.all([
        fetchWords(),
        fetchUnlearnedWords(),
        fetchLearnedWords(),
        fetchStatistics(),
      ]);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [userId, fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  // Export words
  const exportWords = useCallback(async (format = 'json') => {
    try {
      const blob = await wordsService.exportWords(format, userId);

      // Validate blob
      if (!blob) {
        throw new Error('Dosya oluşturulamadı');
      }

      if (!(blob instanceof Blob)) {
        console.error('Expected Blob, got:', typeof blob, blob);
        throw new Error('Geçersiz dosya verisi');
      }

      // Create object URL
      let url;
      try {
        url = window.URL.createObjectURL(blob);
      } catch (urlError) {
        console.error('Error creating object URL:', urlError);
        throw new Error('Dosya URL\'si oluşturulamadı');
      }

      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = `words.${format}`;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();

      // Clean up
      setTimeout(() => {
        document.body.removeChild(link);
        if (url) {
          window.URL.revokeObjectURL(url);
        }
      }, 100);
    } catch (err) {
      console.error('Export error:', err);
      setError(err.message);
      throw err;
    }
  }, [userId]);

  // Initial fetch
  useEffect(() => {
    fetchWords();
    fetchUnlearnedWords();
    fetchLearnedWords();
    fetchStatistics();
  }, [fetchWords, fetchUnlearnedWords, fetchLearnedWords, fetchStatistics]);

  return {
    words,
    unlearnedWords,
    learnedWords,
    statistics,
    loading,
    error,
    createWord,
    markAsLearned,
    markAsUnlearned,
    updateWord,
    deleteWord,
    bulkUpdateWords,
    bulkDeleteWords,
    exportWords,
    refetch: fetchWords,
    refetchUnlearned: fetchUnlearnedWords,
    refetchLearned: fetchLearnedWords,
    refetchStatistics: fetchStatistics,
  };
};
