import { motion } from 'framer-motion';
import Card from '../common/Card.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import Button from '../common/Button.jsx';

/**
 * Format Firestore timestamp to readable date
 */
const formatDate = (timestamp) => {
  if (!timestamp || timestamp === null || timestamp === undefined) return 'N/A';

  try {
    let date;

    // Handle different timestamp formats
    if (timestamp.toDate && typeof timestamp.toDate === 'function') {
      // Firestore Timestamp object (client-side)
      date = timestamp.toDate();
    } else if (timestamp.seconds !== undefined) {
      // {seconds, nanoseconds} object
      date = new Date(timestamp.seconds * 1000);
    } else if (timestamp instanceof Date) {
      // Already a Date object
      date = timestamp;
    } else if (typeof timestamp === 'number') {
      // Unix timestamp in milliseconds
      date = new Date(timestamp);
    } else if (typeof timestamp === 'string') {
      // ISO string (from backend)
      if (timestamp.trim() === '' || timestamp === 'null') {
        return 'N/A';
      }
      date = new Date(timestamp);
    } else {
      return 'N/A';
    }

    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date:', timestamp, typeof timestamp);
      return 'N/A';
    }

    // Format as Turkish locale date
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    console.error('Error formatting date:', error, timestamp);
    return 'N/A';
  }
};

/**
 * Component for displaying learned words in a table/list format
 */
const LearnedWordsList = ({ words, loading, onMarkAsUnlearned }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <p className="text-text-secondary text-lg">
            Henüz öğrenilmiş kelime yok. İlerlemeni görmek için çalışmaya başla!
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 sm:p-5 md:p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 sm:mb-6">Öğrenilen Kelimeler</h2>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-text-primary text-sm">İngilizce</th>
              <th className="text-left py-3 px-4 font-semibold text-text-primary text-sm">Türkçe</th>
              <th className="text-left py-3 px-4 font-semibold text-text-primary text-sm">Öğrenilme Tarihi</th>
              {onMarkAsUnlearned && (
                <th className="text-left py-3 px-4 font-semibold text-text-primary text-sm">İşlemler</th>
              )}
            </tr>
          </thead>
          <tbody>
            {words.map((word, index) => (
              <motion.tr
                key={word.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4 font-medium text-text-primary">
                  {word.englishWord}
                </td>
                <td className="py-4 px-4 text-text-secondary">
                  {word.turkishMeaning}
                </td>
                <td className="py-4 px-4 text-text-secondary text-sm">
                  {formatDate(word.learnedAt)}
                </td>
                {onMarkAsUnlearned && (
                  <td className="py-4 px-4">
                    <Button
                      variant="secondary"
                      onClick={() => onMarkAsUnlearned(word.id)}
                      disabled={loading}
                      className="text-xs px-3 py-1"
                    >
                      🔄 Geri Al
                    </Button>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {words.map((word, index) => (
          <motion.div
            key={word.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-gray-50 rounded-lg p-4 border border-gray-200"
          >
            <div className="mb-2">
              <div className="text-xs text-text-secondary mb-1">İngilizce</div>
              <div className="font-medium text-text-primary text-base">{word.englishWord}</div>
            </div>
            <div className="mb-2">
              <div className="text-xs text-text-secondary mb-1">Türkçe</div>
              <div className="text-text-secondary text-sm">{word.turkishMeaning}</div>
            </div>
            <div className="mb-2">
              <div className="text-xs text-text-secondary mb-1">Öğrenilme Tarihi</div>
              <div className="text-text-secondary text-xs">
                {formatDate(word.learnedAt)}
              </div>
            </div>
            {onMarkAsUnlearned && (
              <div>
                <Button
                  variant="secondary"
                  onClick={() => onMarkAsUnlearned(word.id)}
                  disabled={loading}
                  className="w-full text-xs py-1.5"
                >
                  🔄 Geri Al
                </Button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default LearnedWordsList;
