import { motion } from 'framer-motion';
import { useWords } from '../hooks/useWords.js';
import { useToast } from '../contexts/ToastContext.jsx';
import LearnedWordsList from '../components/vocabulary/LearnedWordsList.jsx';
import Card from '../components/common/Card.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

/**
 * Profile page showing learned words and statistics
 */
const Profile = () => {
  const { learnedWords, statistics, loading, markAsUnlearned } = useWords();
  const { showToast } = useToast();

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">Profilin</h1>
          <p className="text-sm sm:text-base text-text-secondary">Öğrenme ilerlemeni takip et</p>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">
                  {loading ? '...' : statistics.totalWords}
                </div>
                <div className="text-text-secondary">Toplam Kelime</div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-success mb-2">
                  {loading ? '...' : statistics.learnedWords}
                </div>
                <div className="text-text-secondary">Öğrenilen Kelime</div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-light mb-2">
                  {loading ? '...' : statistics.unlearnedWords}
                </div>
                <div className="text-text-secondary">Öğrenilecek Kelime</div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Progress Bar */}
        {statistics.totalWords > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6 sm:mb-8"
          >
            <Card className="p-4 sm:p-5 md:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-3 sm:mb-4">
                Öğrenme İlerlemesi
              </h2>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 sm:h-4">
                <motion.div
                  className="bg-success h-3 sm:h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(statistics.learnedWords / statistics.totalWords) * 100}%`,
                  }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <p className="text-text-secondary text-xs sm:text-sm mt-2">
                %{Math.round((statistics.learnedWords / statistics.totalWords) * 100)} tamamlandı
              </p>
            </Card>
          </motion.div>
        )}

        {/* Advanced Statistics */}
        {(statistics.weeklyLearned > 0 || statistics.monthlyLearned > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="p-4 sm:p-5 md:p-6">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-success mb-2">
                    {loading ? '...' : statistics.weeklyLearned || 0}
                  </div>
                  <div className="text-sm sm:text-base text-text-secondary">Bu Hafta Öğrenilen</div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="p-4 sm:p-5 md:p-6">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">
                    {loading ? '...' : statistics.monthlyLearned || 0}
                  </div>
                  <div className="text-sm sm:text-base text-text-secondary">Bu Ay Öğrenilen</div>
                </div>
              </Card>
            </motion.div>
          </div>
        )}

        {/* Category Statistics */}
        {statistics.categoryStats && Object.keys(statistics.categoryStats).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-6 sm:mb-8"
          >
            <Card className="p-4 sm:p-5 md:p-6">
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-4">Kategori İstatistikleri</h2>
              <div className="space-y-3">
                {Object.entries(statistics.categoryStats).map(([category, stats]) => (
                  <div key={category}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm sm:text-base font-medium text-text-primary">{category}</span>
                      <span className="text-xs sm:text-sm text-text-secondary">
                        {stats.learned}/{stats.total} öğrenildi
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        className="bg-success h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{
                          width: `${stats.total > 0 ? (stats.learned / stats.total) * 100 : 0}%`,
                        }}
                        transition={{ duration: 1, delay: 0.8 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Learned Words List */}
        <LearnedWordsList
          words={learnedWords}
          loading={loading}
          onMarkAsUnlearned={async (wordId) => {
            try {
              await markAsUnlearned(wordId);
              showToast('Kelime öğrenilecek olarak işaretlendi!', 'success');
            } catch (error) {
              showToast(error.message || 'İşlem başarısız', 'error');
            }
          }}
        />
      </div>
    </div>
  );
};

export default Profile;
