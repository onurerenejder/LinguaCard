import { motion, AnimatePresence } from 'framer-motion';
import Button from '../common/Button.jsx';

/**
 * Modal component for viewing note details
 */
const NoteDetailModal = ({ note, isOpen, onClose, onEdit, onDelete }) => {
  if (!isOpen || !note) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 sm:p-4"
        >
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg sm:rounded-xl shadow-2xl max-w-3xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col m-2 sm:m-4"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex justify-between items-start mb-3 sm:mb-4">
                <div className="flex-1 pr-2">
                  {note.topic && (
                    <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-2 sm:px-3 py-1 rounded-full mb-2 sm:mb-3">
                      📌 {note.topic}
                    </span>
                  )}
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-text-primary break-words">
                    {note.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="text-text-secondary hover:text-text-primary text-2xl sm:text-3xl font-bold ml-2 sm:ml-4 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center flex-shrink-0"
                  aria-label="Kapat"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-text-secondary text-sm sm:text-base leading-relaxed">
                  {note.content}
                </pre>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 sm:p-6 border-t border-gray-200 flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Button
                variant="secondary"
                onClick={() => {
                  onEdit(note);
                  onClose();
                }}
                className="flex-1 text-sm sm:text-base py-2 sm:py-3"
              >
                Düzenle
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  if (window.confirm('Bu notu silmek istediğine emin misin?')) {
                    onDelete(note.id);
                    onClose();
                  }
                }}
                className="flex-1 text-sm sm:text-base py-2 sm:py-3"
              >
                Sil
              </Button>
              <Button
                variant="primary"
                onClick={onClose}
                className="flex-1 text-sm sm:text-base py-2 sm:py-3"
              >
                Kapat
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoteDetailModal;
