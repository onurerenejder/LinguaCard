import notesService from '../services/notesService.js';

/**
 * Controller for Notes endpoints
 * Handles HTTP requests and responses
 */
class NotesController {
  /**
   * GET /api/notes
   * Get all notes
   */
  async getAllNotes(req, res, next) {
    try {
      const userId = req.query.userId || 'default';
      const notes = await notesService.getAllNotes(userId);
      res.json({ success: true, data: notes });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notes/:id
   * Get a single note by ID
   */
  async getNoteById(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.query.userId || 'default';

      const note = await notesService.getNoteById(id, userId);
      res.json({ success: true, data: note });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/notes
   * Create a new note
   */
  async createNote(req, res, next) {
    try {
      const userId = req.body.userId || 'default';
      const noteData = {
        title: req.body.title,
        content: req.body.content,
        topic: req.body.topic,
      };

      const newNote = await notesService.createNote(noteData, userId);
      res.status(201).json({ success: true, data: newNote });
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/notes/:id
   * Update an existing note
   */
  async updateNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || 'default';
      const updateData = {
        title: req.body.title,
        content: req.body.content,
        topic: req.body.topic,
      };

      const updatedNote = await notesService.updateNote(id, updateData, userId);
      res.json({ success: true, data: updatedNote });
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/notes/:id
   * Delete a note
   */
  async deleteNote(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.query.userId || 'default';

      await notesService.deleteNote(id, userId);
      res.json({ success: true, message: 'Note deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export default new NotesController();
