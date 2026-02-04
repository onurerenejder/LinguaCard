import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';

/**
 * Flashcard component for displaying words in learning mode
 */
const WordCard = ({ word, onMarkAsLearned, loading }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Guard: If word is undefined, don't render
  if (!word) {
    return null;
  }

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleSpeak = (text, lang = 'en-US') => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMarkAsLearned = async () => {
    try {
      await onMarkAsLearned(word.id);
      setIsFlipped(false);
    } catch (error) {
      // Error handling is done in parent component
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-2 sm:px-0">
      <motion.div
        className="relative w-full h-56 sm:h-64 md:h-72"
        style={{ perspective: '1000px' }}
      >
        <motion.div
          className="relative w-full h-full"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front side - English */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            <Card
              className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-4 sm:p-6"
              onClick={handleFlip}
              hover={true}
            >
              <div className="text-xs sm:text-sm text-text-secondary mb-2">İngilizce</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3 sm:mb-4 text-center break-words px-2">
                  {word.englishWord}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeak(word.englishWord, 'en-US');
                  }}
                  className="text-primary hover:text-primary-dark text-xl sm:text-2xl"
                  aria-label="Telaffuz et"
                >
                  🔊
                </button>
              </div>
              <p className="text-text-secondary text-xs sm:text-sm text-center">Anlamı görmek için tıkla</p>
            </Card>
          </motion.div>

          {/* Back side - Turkish */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <Card className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6" hover={true}>
              <div className="text-xs sm:text-sm text-text-secondary mb-2">Türkçe</div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-success mb-4 sm:mb-6 text-center break-words px-2">
                  {word.turkishMeaning}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeak(word.turkishMeaning, 'tr-TR');
                  }}
                  className="text-success hover:text-success-dark text-xl sm:text-2xl"
                  aria-label="Telaffuz et"
                >
                  🔊
                </button>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <Button
                  variant="secondary"
                  onClick={handleFlip}
                  disabled={loading}
                  className="text-xs sm:text-sm md:text-base px-3 sm:px-4 py-2 sm:py-2.5 w-full sm:w-auto"
                >
                  İngilizceyi Göster
                </Button>
                <Button
                  variant="success"
                  onClick={handleMarkAsLearned}
                  disabled={loading}
                  className="text-xs sm:text-sm md:text-base px-3 sm:px-4 py-2 sm:py-2.5 w-full sm:w-auto"
                >
                  Öğrenildi İşaretle
                </Button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WordCard;
