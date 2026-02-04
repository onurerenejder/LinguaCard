import { motion } from 'framer-motion';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';

/**
 * Component for displaying a single note card
 */
const NoteCard = ({ note, onView, onEdit, onDelete, loading }) => {
  // İçeriği önizleme için kısalt (ilk 150 karakter)
  const previewContent = note.content.length > 150
    ? note.content.substring(0, 150) + '...'
    : note.content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <Card className="h-full flex flex-col cursor-pointer hover:shadow-card-hover transition-shadow p-4 sm:p-5 md:p-6" onClick={() => onView(note)}>
        {note.topic && (
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-2 sm:px-3 py-1 rounded-full mb-2 sm:mb-3 w-fit">
            📌 {note.topic}
          </span>
        )}
        <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-2 sm:mb-3 break-words">
          {note.title}
        </h3>
        <p className="text-sm sm:text-base text-text-secondary mb-3 sm:mb-4 flex-grow whitespace-pre-wrap line-clamp-4">
          {previewContent}
        </p>
        <div className="flex flex-col sm:flex-row gap-2 mt-auto pt-3 sm:pt-4 border-t border-gray-100" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="primary"
            onClick={() => onView(note)}
            disabled={loading}
            className="flex-1 text-xs sm:text-sm md:text-base py-2 sm:py-2.5"
          >
            📖 Görüntüle
          </Button>
          <Button
            variant="secondary"
            onClick={() => onEdit(note)}
            disabled={loading}
            className="flex-1 text-xs sm:text-sm md:text-base py-2 sm:py-2.5"
          >
            ✏️ Düzenle
          </Button>
          <Button
            variant="danger"
            onClick={() => onDelete(note.id)}
            disabled={loading}
            className="flex-1 text-xs sm:text-sm md:text-base py-2 sm:py-2.5"
          >
            🗑️ Sil
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default NoteCard;
