import wordsService from '../services/wordsService.js';

/**
 * Controller for Words endpoints
 * Handles HTTP requests and responses
 */
class WordsController {
  /**
   * GET /api/words
   * Get all words
   */
  async getAllWords(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const words = await wordsService.getAllWords(userId);
      res.json({ success: true, data: words });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/words/unlearned
   * Get unlearned words only
   */
  async getUnlearnedWords(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const words = await wordsService.getUnlearnedWords(userId);
      res.json({ success: true, data: words });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/words/learned
   * Get learned words only
   */
  async getLearnedWords(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const words = await wordsService.getLearnedWords(userId);
      res.json({ success: true, data: words });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/words
   * Create a new word
   */
  async createWord(req, res, next) {
    try {
      const userId = req.body.userId || 'default';
      const wordData = {
        englishWord: req.body.englishWord,
        turkishMeaning: req.body.turkishMeaning,
      };

      const newWord = await wordsService.createWord(wordData, userId);
      res.status(201).json({ success: true, data: newWord });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/words/:id/learn
   * Mark a word as learned
   */
  async markAsLearned(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || 'default';

      const updatedWord = await wordsService.markAsLearned(id, userId);
      res.json({ success: true, data: updatedWord });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/words/:id
   * Delete a word
   */
  async deleteWord(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.query.userId || 'default';

      await wordsService.deleteWord(id, userId);
      res.json({ success: true, message: 'Word deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/words/statistics
   * Get word statistics
   */
  async getStatistics(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const statistics = await wordsService.getStatistics(userId);
      res.json({ success: true, data: statistics });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/words/:id
   * Update a word
   */
  async updateWord(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || 'default';
      const updateData = {
        englishWord: req.body.englishWord,
        turkishMeaning: req.body.turkishMeaning,
        category: req.body.category,
      };

      const updatedWord = await wordsService.updateWord(id, updateData, userId);
      res.json({ success: true, data: updatedWord });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PATCH /api/words/:id/unlearn
   * Mark a word as unlearned
   */
  async markAsUnlearned(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || 'default';

      const updatedWord = await wordsService.markAsUnlearned(id, userId);
      res.json({ success: true, data: updatedWord });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/words/bulk-update
   * Bulk update words
   */
  async bulkUpdateWords(req, res, next) {
    try {
      const userId = req.body.userId || 'default';
      const { wordIds, updateData } = req.body;

      if (!wordIds || !Array.isArray(wordIds) || wordIds.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'wordIds array is required'
        });
      }

      const result = await wordsService.bulkUpdateWords(wordIds, updateData, userId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/words/bulk-delete
   * Bulk delete words
   */
  async bulkDeleteWords(req, res, next) {
    try {
      const userId = req.body.userId || 'default';
      const { wordIds } = req.body;

      if (!wordIds || !Array.isArray(wordIds) || wordIds.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'wordIds array is required'
        });
      }

      const result = await wordsService.bulkDeleteWords(wordIds, userId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/words/export
   * Export words as CSV or JSON
   */
  async exportWords(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const format = req.query.format || 'json'; // 'json' or 'csv'

      const words = await wordsService.getAllWords(userId);

      if (format === 'csv') {
        const csvHeader = 'English Word,Turkish Meaning,Status,Category,Created At,Learned At\n';
        const csvRows = words.map(word => {
          const createdAt = word.createdAt?.toDate?.()
            ? word.createdAt.toDate().toISOString()
            : (word.createdAt || '');
          const learnedAt = word.learnedAt?.toDate?.()
            ? word.learnedAt.toDate().toISOString()
            : (word.learnedAt || '');
          return `"${word.englishWord}","${word.turkishMeaning}","${word.status}","${word.category || ''}","${createdAt}","${learnedAt}"`;
        }).join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=words.csv');
        res.send(csvHeader + csvRows);
      } else {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', 'attachment; filename=words.json');
        res.json({ success: true, data: words });
      }
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/words/import
   * Import words from JSON array
   */
  async importWords(req, res, next) {
    try {
      const userId = req.body.userId || 'default';
      const { words: wordsData } = req.body;

      if (!wordsData || !Array.isArray(wordsData) || wordsData.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'words array is required'
        });
      }

      const result = await wordsService.importWords(wordsData, userId);
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}

export default new WordsController();
