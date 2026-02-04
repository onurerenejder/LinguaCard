import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import wordsRoutes from './routes/words.js';
import notesRoutes from './routes/notes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import './config/firebase.js'; // Initialize Firebase

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'LinguaCard API is running' });
});

// API Routes
app.use('/api/words', wordsRoutes);
app.use('/api/notes', notesRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API endpoints available at http://localhost:${PORT}/api`);
});
