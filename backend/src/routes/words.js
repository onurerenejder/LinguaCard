import express from 'express';
import wordsController from '../controllers/wordsController.js';

const router = express.Router();

// GET /api/words - Get all words
router.get('/', wordsController.getAllWords.bind(wordsController));

// GET /api/words/unlearned - Get unlearned words
router.get('/unlearned', wordsController.getUnlearnedWords.bind(wordsController));

// GET /api/words/learned - Get learned words
router.get('/learned', wordsController.getLearnedWords.bind(wordsController));

// GET /api/words/statistics - Get statistics
router.get('/statistics', wordsController.getStatistics.bind(wordsController));

// POST /api/words - Create a new word
router.post('/', wordsController.createWord.bind(wordsController));

// PATCH /api/words/:id/learn - Mark word as learned
router.patch('/:id/learn', wordsController.markAsLearned.bind(wordsController));

// PATCH /api/words/:id/unlearn - Mark word as unlearned
router.patch('/:id/unlearn', wordsController.markAsUnlearned.bind(wordsController));

// PATCH /api/words/:id - Update a word
router.patch('/:id', wordsController.updateWord.bind(wordsController));

// DELETE /api/words/:id - Delete a word
router.delete('/:id', wordsController.deleteWord.bind(wordsController));

// POST /api/words/bulk-update - Bulk update words
router.post('/bulk-update', wordsController.bulkUpdateWords.bind(wordsController));

// POST /api/words/bulk-delete - Bulk delete words
router.post('/bulk-delete', wordsController.bulkDeleteWords.bind(wordsController));

// GET /api/words/export - Export words
router.get('/export', wordsController.exportWords.bind(wordsController));

// POST /api/words/import - Import words
router.post('/import', wordsController.importWords.bind(wordsController));

export default router;
