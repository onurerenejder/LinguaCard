import { useState, useEffect } from 'react';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

/**
 * Form component for creating/editing notes
 */
const NoteForm = ({ onSubmit, onCancel, initialData, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    topic: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        topic: initialData.topic || '',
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
    if (!formData.title.trim()) {
      newErrors.title = 'Başlık zorunludur';
    }
    if (!formData.content.trim()) {
      newErrors.content = 'İçerik zorunludur';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        await onSubmit(formData);
        // Reset form on success if creating new note
        if (!initialData) {
          setFormData({
            title: '',
            content: '',
            topic: '',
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
        {initialData ? 'Konu Notunu Düzenle' : 'Yeni Konu Notu Oluştur'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
        <Input
          label="Konu Başlığı"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Örn: Present Tense, Past Tense, Modal Verbs..."
          error={errors.title}
          disabled={loading}
        />
        <Input
          label="Kategori (Opsiyonel)"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="Örn: Dil Bilgisi, Kalıplar, İfadeler, Kelime Grupları..."
          disabled={loading}
        />
        <div className="w-full">
          <label className="block text-xs sm:text-sm font-medium text-text-primary mb-1 sm:mb-2">
            Konu İçeriği
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Konuyla ilgili notlarınızı, kuralları, örnekleri buraya yazın...

Örnek:
- Present Simple: I/You/We/They + verb
- He/She/It + verb + s/es
- Örnek: I go to school every day."
            rows={8}
            className={`input-field text-sm sm:text-base ${errors.content ? 'border-red-500 focus:ring-red-500' : ''}`}
            disabled={loading}
          />
          {errors.content && (
            <p className="mt-1 text-xs sm:text-sm text-red-500">{errors.content}</p>
          )}
          <p className="mt-2 text-xs text-text-secondary">
            💡 İpucu: Dil bilgisi kuralları, örnek cümleler, önemli notlar ve hatırlatmalarınızı buraya yazabilirsiniz.
          </p>
        </div>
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
            {loading ? <LoadingSpinner size="sm" /> : initialData ? 'Güncelle' : 'Oluştur'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default NoteForm;
