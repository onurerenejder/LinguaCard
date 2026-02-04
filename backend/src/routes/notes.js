import express from 'express';
import notesController from '../controllers/notesController.js';

const router = express.Router();

// GET /api/notes - Get all notes
router.get('/', notesController.getAllNotes.bind(notesController));

// GET /api/notes/:id - Get a single note
router.get('/:id', notesController.getNoteById.bind(notesController));

// POST /api/notes - Create a new note
router.post('/', notesController.createNote.bind(notesController));

// PUT /api/notes/:id - Update a note
router.put('/:id', notesController.updateNote.bind(notesController));

// DELETE /api/notes/:id - Delete a note
router.delete('/:id', notesController.deleteNote.bind(notesController));

export default router;
