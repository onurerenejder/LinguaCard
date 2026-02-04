import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

/**
 * Form component for adding new vocabulary words
 */
const WordInputForm = ({ onSubmit, loading, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    englishWord: '',
    turkishMeaning: '',
    category: '',
  });
  const [errors, setErrors] = useState({});

  // Load initial data if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        englishWord: initialData.englishWord || '',
        turkishMeaning: initialData.turkishMeaning || '',
        category: initialData.category || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.englishWord.trim()) {
      newErrors.englishWord = 'İngilizce kelime zorunludur';
    }
    if (!formData.turkishMeaning.trim()) {
      newErrors.turkishMeaning = 'Türkçe anlam zorunludur';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        await onSubmit(formData);
        // Reset form on success (only if creating new)
        if (!initialData) {
          setFormData({
            englishWord: '',
            turkishMeaning: '',
            category: '',
          });
        }
        setErrors({});
      } catch (error) {
        // Error handling is done in parent component
      }
    }
  };

  return (
    <Card className="p-4 sm:p-5 md:p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-4 sm:mb-6">
        {initialData ? 'Kelimeyi Düzenle' : 'Yeni Kelime Ekle'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        <Input
          label="İngilizce Kelime"
          name="englishWord"
          value={formData.englishWord}
          onChange={handleChange}
          placeholder="İngilizce kelimeyi yazın..."
          error={errors.englishWord}
          disabled={loading}
        />
        <Input
          label="Türkçe Anlam"
          name="turkishMeaning"
          value={formData.turkishMeaning}
          onChange={handleChange}
          placeholder="Türkçe anlamı yazın..."
          error={errors.turkishMeaning}
          disabled={loading}
        />
        <Input
          label="Kategori (Opsiyonel)"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Örn: İş, Günlük, Seyahat, Yemek..."
          disabled={loading}
        />
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 text-sm sm:text-base py-2 sm:py-3"
            >
              İptal
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="flex-1 text-sm sm:text-base py-2 sm:py-3"
          >
            {loading ? <LoadingSpinner size="sm" /> : initialData ? 'Güncelle' : 'Kelime Ekle'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default WordInputForm;
