import { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { useWords } from '../hooks/useWords.js';
import { useToast } from '../contexts/ToastContext.jsx';
import WordInputForm from '../components/vocabulary/WordInputForm.jsx';
import Card from '../components/common/Card.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';

/**
 * Words management page - for adding and managing vocabulary words
 */
const Words = () => {
  const { words, createWord, updateWord, deleteWord, bulkUpdateWords, bulkDeleteWords, exportWords, loading } = useWords();
  const { showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editingWord, setEditingWord] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedWords, setSelectedWords] = useState(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);
  const fileInputRef = useRef(null);

  // Get all unique categories
  const allCategories = useMemo(() => {
    const categories = words
      .map((word) => word.category)
      .filter((cat) => cat && cat.trim() !== '');
    return [...new Set(categories)].sort();
  }, [words]);

  // Filtered words based on search and category
  const filteredWords = useMemo(() => {
    let filtered = words;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (word) =>
          word.englishWord.toLowerCase().includes(query) ||
          word.turkishMeaning.toLowerCase().includes(query) ||
          (word.category && word.category.toLowerCase().includes(query))
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((word) => word.category === selectedCategory);
    }

    return filtered;
  }, [words, searchQuery, selectedCategory]);

  const handleAddWord = async (wordData) => {
    try {
      await createWord(wordData);
      showToast('Kelime başarıyla eklendi!', 'success');
      setShowForm(false);
    } catch (error) {
      showToast(error.message || 'Kelime eklenemedi', 'error');
    }
  };

  const handleEditWord = async (wordData) => {
    try {
      await updateWord(editingWord.id, wordData);
      showToast('Kelime başarıyla güncellendi!', 'success');
      setEditingWord(null);
      setShowForm(false);
    } catch (error) {
      showToast(error.message || 'Kelime güncellenemedi', 'error');
    }
  };

  const handleDeleteWord = async (wordId) => {
    if (window.confirm('Bu kelimeyi silmek istediğine emin misin?')) {
      try {
        await deleteWord(wordId);
        showToast('Kelime başarıyla silindi!', 'success');
      } catch (error) {
        showToast(error.message || 'Kelime silinemedi', 'error');
      }
    }
  };

  const handleToggleSelect = (wordId) => {
    const newSelected = new Set(selectedWords);
    if (newSelected.has(wordId)) {
      newSelected.delete(wordId);
    } else {
      newSelected.add(wordId);
    }
    setSelectedWords(newSelected);
    setShowBulkActions(newSelected.size > 0);
  };

  const handleSelectAll = () => {
    if (selectedWords.size === filteredWords.length) {
      setSelectedWords(new Set());
      setShowBulkActions(false);
    } else {
      setSelectedWords(new Set(filteredWords.map((w) => w.id)));
      setShowBulkActions(true);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedWords.size === 0) return;
    if (window.confirm(`${selectedWords.size} kelimeyi silmek istediğine emin misin?`)) {
      try {
        const result = await bulkDeleteWords(Array.from(selectedWords));
        showToast(`${result.data.successCount} kelime başarıyla silindi!`, 'success');
        setSelectedWords(new Set());
        setShowBulkActions(false);
      } catch (error) {
        showToast(error.message || 'Kelimeler silinemedi', 'error');
      }
    }
  };

  const handleBulkMarkAsLearned = async () => {
    if (selectedWords.size === 0) return;
    try {
      const result = await bulkUpdateWords(Array.from(selectedWords), { status: 'learned' });
      showToast(`${result.data.successCount} kelime öğrenildi olarak işaretlendi!`, 'success');
      setSelectedWords(new Set());
      setShowBulkActions(false);
    } catch (error) {
      showToast(error.message || 'Kelimeler güncellenemedi', 'error');
    }
  };

  const handleBulkMarkAsUnlearned = async () => {
    if (selectedWords.size === 0) return;
    try {
      const result = await bulkUpdateWords(Array.from(selectedWords), { status: 'unlearned' });
      showToast(`${result.data.successCount} kelime öğrenilecek olarak işaretlendi!`, 'success');
      setSelectedWords(new Set());
      setShowBulkActions(false);
    } catch (error) {
      showToast(error.message || 'Kelimeler güncellenemedi', 'error');
    }
  };

  const handleExport = async (format = 'json') => {
    try {
      await exportWords(format);
      showToast(`Kelimeler ${format.toUpperCase()} formatında dışa aktarıldı!`, 'success');
    } catch (error) {
      showToast(error.message || 'Dışa aktarma başarısız', 'error');
    }
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const text = await file.text();
      let wordsData;

      if (file.name.endsWith('.json')) {
        const json = JSON.parse(text);
        wordsData = json.data || json;
      } else if (file.name.endsWith('.csv')) {
        // Simple CSV parser
        const lines = text.split('\n');
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        wordsData = lines.slice(1)
          .filter(line => line.trim())
          .map(line => {
            const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
            return {
              englishWord: values[0] || '',
              turkishMeaning: values[1] || '',
              status: values[2] || 'unlearned',
              category: values[3] || '',
            };
          })
          .filter(word => word.englishWord && word.turkishMeaning);
      } else {
        showToast('Desteklenmeyen dosya formatı!', 'error');
        return;
      }

      // Import via API
      const response = await fetch(`${import.meta.env.VITE_API_URL}/words/import`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ words: wordsData, userId: 'default' }),
      });

      const result = await response.json();
      if (result.success) {
        showToast(`${result.data.successCount} kelime başarıyla içe aktarıldı!`, 'success');
        window.location.reload(); // Refresh to show new words
      } else {
        showToast('İçe aktarma başarısız', 'error');
      }
    } catch (error) {
      showToast('Dosya okunamadı: ' + error.message, 'error');
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleStartEdit = (word) => {
    setEditingWord(word);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingWord(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">Kelime Yönetimi</h1>
            <p className="text-sm sm:text-base text-text-secondary">
              Kelimelerinizi ekleyin, düzenleyin ve yönetin
            </p>
          </div>
          {!showForm && (
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <motion.button
                onClick={() => setShowForm(true)}
                className="btn-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                + Yeni Kelime
              </motion.button>
              <Button
                variant="secondary"
                onClick={() => handleExport('json')}
                className="text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
              >
                📥 Dışa Aktar
              </Button>
              <label className="btn-secondary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 cursor-pointer">
                📤 İçe Aktar
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,.csv"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </motion.div>

        {/* Bulk Actions */}
        {showBulkActions && selectedWords.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <Card className="p-4 bg-primary/10 border-2 border-primary">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="text-sm sm:text-base font-medium text-primary">
                  {selectedWords.size} kelime seçildi
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="success"
                    onClick={handleBulkMarkAsLearned}
                    disabled={loading}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
                  >
                    ✅ Öğrenildi İşaretle
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={handleBulkMarkAsUnlearned}
                    disabled={loading}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
                  >
                    📚 Öğrenilecek İşaretle
                  </Button>
                  <Button
                    variant="danger"
                    onClick={handleBulkDelete}
                    disabled={loading}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
                  >
                    🗑️ Toplu Sil
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSelectedWords(new Set());
                      setShowBulkActions(false);
                    }}
                    className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
                  >
                    ✖️ İptal
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <WordInputForm
              onSubmit={editingWord ? handleEditWord : handleAddWord}
              loading={loading}
              initialData={editingWord}
              onCancel={handleCancelEdit}
            />
          </motion.div>
        )}

        {/* Search and Filters */}
        {!showForm && words.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 sm:mb-6"
          >
            <Card className="p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Input
                    label="Kelime Ara"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="İngilizce, Türkçe veya kategoriye göre ara..."
                  />
                </div>
                {allCategories.length > 0 && (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-text-primary mb-1 sm:mb-2">
                      Kategoriye Göre Filtrele
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="input-field text-sm sm:text-base"
                    >
                      <option value="">Tüm Kategoriler</option>
                      {allCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              {filteredWords.length !== words.length && (
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-text-secondary">
                  {filteredWords.length} kelime bulundu (toplam {words.length})
                </p>
              )}
            </Card>
          </motion.div>
        )}

        {/* Words List */}
        {loading && words.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : filteredWords.length === 0 ? (
          <Card className="p-6 sm:p-8 md:p-12">
            <div className="text-center py-8 sm:py-12">
              <div className="text-5xl sm:text-6xl mb-4">📖</div>
              <p className="text-text-secondary text-base sm:text-lg mb-2">
                {searchQuery || selectedCategory ? 'Aradığın kelime bulunamadı' : 'Henüz kelime yok'}
              </p>
              <p className="text-text-secondary text-xs sm:text-sm">
                {searchQuery || selectedCategory
                  ? 'Farklı bir arama terimi veya kategori dene'
                  : 'İlk kelimeni ekleyerek başla!'}
              </p>
            </div>
          </Card>
        ) : (
          <div>
            {filteredWords.length > 0 && (
              <div className="mb-3 flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedWords.size === filteredWords.length && filteredWords.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4"
                  />
                  <span>Tümünü Seç</span>
                </label>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {filteredWords.map((word, index) => (
                <motion.div
                  key={word.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`h-full flex flex-col p-4 sm:p-5 md:p-6 ${selectedWords.has(word.id) ? 'ring-2 ring-primary' : ''}`}>
                    <div className="mb-3 sm:mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <input
                          type="checkbox"
                          checked={selectedWords.has(word.id)}
                          onChange={() => handleToggleSelect(word.id)}
                          className="w-4 h-4 mt-1"
                        />
                        {word.category && (
                          <span className="text-xs font-semibold px-2 py-1 rounded bg-primary/10 text-primary">
                            {word.category}
                          </span>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm text-text-secondary mb-1">İngilizce</div>
                      <h3 className="text-lg sm:text-xl font-bold text-primary mb-2 sm:mb-3">
                        {word.englishWord}
                      </h3>
                      <div className="text-xs sm:text-sm text-text-secondary mb-1">Türkçe</div>
                      <p className="text-base sm:text-lg text-text-secondary">
                        {word.turkishMeaning}
                      </p>
                    </div>
                    <div className="mt-auto pt-3 sm:pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-semibold px-2 py-1 rounded ${word.status === 'learned'
                          ? 'bg-success/10 text-success'
                          : 'bg-primary/10 text-primary'
                          }`}>
                          {word.status === 'learned' ? '✅ Öğrenildi' : '📚 Öğrenilecek'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="secondary"
                          onClick={() => handleStartEdit(word)}
                          disabled={loading}
                          className="flex-1 text-xs sm:text-sm py-1.5 sm:py-2"
                        >
                          ✏️ Düzenle
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleDeleteWord(word.id)}
                          disabled={loading}
                          className="flex-1 text-xs sm:text-sm py-1.5 sm:py-2"
                        >
                          🗑️ Sil
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Words;
