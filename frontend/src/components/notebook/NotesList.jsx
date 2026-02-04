import { motion, AnimatePresence } from 'framer-motion';
import NoteCard from './NoteCard.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import Card from '../common/Card.jsx';

/**
 * Component for displaying a list of notes
 */
const NotesList = ({ notes, onView, onEdit, onDelete, loading }) => {
  if (loading && notes.length === 0) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <Card className="p-6 sm:p-8 md:p-12">
        <div className="text-center py-8 sm:py-12">
          <div className="text-5xl sm:text-6xl mb-4">📝</div>
          <p className="text-text-secondary text-base sm:text-lg mb-2">
            Henüz not yazmadınız
          </p>
          <p className="text-text-secondary text-xs sm:text-sm">
            İlk notunuzu yazarak başlayın!
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
      <AnimatePresence>
        {notes.map((note, index) => (
          <NoteCard
            key={note.id}
            note={note}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            loading={loading}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotesList;
