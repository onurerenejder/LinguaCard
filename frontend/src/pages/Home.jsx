import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card.jsx';
import Button from '../components/common/Button.jsx';
import { useWords } from '../hooks/useWords.js';

/**
 * Home page with overview and quick actions
 */
const Home = () => {
  const { statistics, loading } = useWords();

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-2 sm:mb-3 md:mb-4">LinguaCard</h1>
          <p className="text-base sm:text-lg md:text-xl text-text-secondary px-2">
            Etkileşimli kartlarla kelime bilginizi güçlendirin
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-4 sm:p-5 md:p-6">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  {loading ? '...' : statistics.totalWords}
                </div>
                <div className="text-sm sm:text-base text-text-secondary">Toplam Kelime</div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-4 sm:p-5 md:p-6">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-success mb-2">
                  {loading ? '...' : statistics.learnedWords}
                </div>
                <div className="text-sm sm:text-base text-text-secondary">Öğrenilen Kelime</div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <Card className="p-4 sm:p-5 md:p-6">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-primary-light mb-2">
                  {loading ? '...' : statistics.unlearnedWords}
                </div>
                <div className="text-sm sm:text-base text-text-secondary">Öğrenilecek Kelime</div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-6">
          {/* Kelime Yönetimi */}
          <Card className="p-4 sm:p-5 md:p-6">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-3xl sm:text-4xl mb-2">📖</div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
                Kelime Yönetimi
              </h2>
            </div>
            <p className="text-text-secondary mb-4 sm:mb-6 text-xs sm:text-sm">
              Kelimelerini ekle, düzenle ve yönet.
            </p>
            <Link to="/words">
              <Button variant="primary" className="w-full text-sm sm:text-base py-2 sm:py-3">
                Kelimelere Git
              </Button>
            </Link>
          </Card>

          {/* Öğrenme Modu */}
          <Card className="p-4 sm:p-5 md:p-6">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-3xl sm:text-4xl mb-2">📚</div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
                Öğrenme Modu
              </h2>
            </div>
            <p className="text-text-secondary mb-4 sm:mb-6 text-xs sm:text-sm">
              Kartlarla pratik yap ve kelimeleri öğren.
            </p>
            <Link to="/learning">
              <Button variant="primary" className="w-full text-sm sm:text-base py-2 sm:py-3">
                Öğrenmeye Başla
              </Button>
            </Link>
          </Card>

          {/* Profil */}
          <Card className="p-4 sm:p-5 md:p-6">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-3xl sm:text-4xl mb-2">👤</div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
                Kelime İlerlemesi
              </h2>
            </div>
            <p className="text-text-secondary mb-4 sm:mb-6 text-xs sm:text-sm">
              Öğrendiğin kelimeleri gör ve ilerlemeni takip et.
            </p>
            <Link to="/profile">
              <Button variant="success" className="w-full text-sm sm:text-base py-2 sm:py-3">
                Profili Görüntüle
              </Button>
            </Link>
          </Card>

          {/* Not Defteri */}
          <Card className="p-4 sm:p-5 md:p-6">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-3xl sm:text-4xl mb-2">📝</div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
                Konu Notları
              </h2>
            </div>
            <p className="text-text-secondary mb-4 sm:mb-6 text-xs sm:text-sm">
              Dil bilgisi kuralları ve konu notlarını kaydet.
            </p>
            <Link to="/notebook">
              <Button variant="primary" className="w-full text-sm sm:text-base py-2 sm:py-3">
                Notlara Git
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;
