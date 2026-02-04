import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWords } from '../hooks/useWords.js';
import { useToast } from '../contexts/ToastContext.jsx';
import WordCard from '../components/vocabulary/WordCard.jsx';
import Card from '../components/common/Card.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import Button from '../components/common/Button.jsx';

/**
 * Learning page with flashcard system
 */
const Learning = () => {
  const { unlearnedWords, markAsLearned, loading } = useWords();
  const { showToast } = useToast();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [randomizedWords, setRandomizedWords] = useState([]);

  // Randomize words when unlearnedWords changes
  useEffect(() => {
    if (unlearnedWords.length > 0) {
      const shuffled = [...unlearnedWords].sort(() => Math.random() - 0.5);
      setRandomizedWords(shuffled);
      setCurrentWordIndex(0);
    } else {
      setRandomizedWords([]);
      setCurrentWordIndex(0);
    }
  }, [unlearnedWords]);

  const handleMarkAsLearned = async (wordId) => {
    try {
      await markAsLearned(wordId);
      showToast('Kelime öğrenildi olarak işaretlendi! 🎉', 'success');

      // Move to next word if available
      if (currentWordIndex < randomizedWords.length - 1) {
        setCurrentWordIndex(currentWordIndex + 1);
      } else if (randomizedWords.length > 1) {
        // If it was the last word, go back to first
        setCurrentWordIndex(0);
      }
    } catch (error) {
      showToast(error.message || 'Failed to mark word as learned', 'error');
    }
  };

  const handleNextWord = () => {
    if (randomizedWords.length > 0) {
      setCurrentWordIndex((prev) => (prev + 1) % randomizedWords.length);
    }
  };

  const handlePreviousWord = () => {
    if (randomizedWords.length > 0) {
      setCurrentWordIndex((prev) =>
        prev === 0 ? randomizedWords.length - 1 : prev - 1
      );
    }
  };

  const currentWord = randomizedWords[currentWordIndex];

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">Öğrenme Modu</h1>
          <p className="text-sm sm:text-base text-text-secondary mb-3 sm:mb-4 px-2">
            Kartlarla pratik yap ve yeni kelimeleri öğren
          </p>
          <Link to="/words">
            <Button variant="secondary" className="inline-flex items-center gap-2 text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3">
              📝 Kelime Ekle
            </Button>
          </Link>
        </motion.div>

        {/* Main Learning Area */}
        <div className="max-w-2xl mx-auto">
          {loading && randomizedWords.length === 0 ? (
            <div className="flex justify-center items-center py-24">
              <LoadingSpinner size="lg" />
            </div>
          ) : randomizedWords.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <p className="text-text-secondary text-lg mb-4">
                  Öğrenilecek kelime yok!
                </p>
                <p className="text-text-secondary text-sm mb-6">
                  Başlamak için önce kelime eklemeniz gerekiyor.
                </p>
                <Link to="/words">
                  <Button variant="primary">
                    + Kelime Ekle
                  </Button>
                </Link>
              </div>
            </Card>
          ) : currentWord ? (
            <div>
              {/* Word Counter */}
              <div className="text-center mb-6">
                <span className="text-text-secondary">
                  Kelime {currentWordIndex + 1} / {randomizedWords.length}
                </span>
              </div>

              {/* Flashcard */}
              <WordCard
                word={currentWord}
                onMarkAsLearned={handleMarkAsLearned}
                loading={loading}
              />

              {/* Navigation */}
              {randomizedWords.length > 1 && (
                <div className="flex justify-center gap-3 sm:gap-4 mt-4 sm:mt-6">
                  <Button variant="secondary" onClick={handlePreviousWord} className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3">
                    Önceki
                  </Button>
                  <Button variant="secondary" onClick={handleNextWord} className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3">
                    Sonraki
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <Card className="p-6 sm:p-8 md:p-12">
              <div className="text-center py-8 sm:py-12">
                <div className="text-5xl sm:text-6xl mb-4">📚</div>
                <p className="text-text-secondary text-base sm:text-lg mb-4">
                  Kelime yükleniyor...
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Learning;
