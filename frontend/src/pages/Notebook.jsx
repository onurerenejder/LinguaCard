import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes.js';
import { useToast } from '../contexts/ToastContext.jsx';
import NoteForm from '../components/notebook/NoteForm.jsx';
import NotesList from '../components/notebook/NotesList.jsx';
import NoteDetailModal from '../components/notebook/NoteDetailModal.jsx';
import Card from '../components/common/Card.jsx';
import Input from '../components/common/Input.jsx';

/**
 * Notebook page for managing notes/topics
 */
const Notebook = () => {
  const { notes, createNote, updateNote, deleteNote, loading } = useNotes();
  const { showToast } = useToast();
  const [editingNote, setEditingNote] = useState(null);
  const [viewingNote, setViewingNote] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');

  // Tüm kategorileri çıkar
  const allTopics = useMemo(() => {
    const topics = notes
      .map((note) => note.topic)
      .filter((topic) => topic && topic.trim() !== '');
    return [...new Set(topics)].sort();
  }, [notes]);

  // Filtrelenmiş notlar
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (note.topic && note.topic.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTopic = !selectedTopic || note.topic === selectedTopic;

      return matchesSearch && matchesTopic;
    });
  }, [notes, searchQuery, selectedTopic]);

  const handleCreateNote = async (noteData) => {
    try {
      await createNote(noteData);
      showToast('Not başarıyla oluşturuldu!', 'success');
      setShowForm(false);
    } catch (error) {
      showToast(error.message || 'Not oluşturulamadı', 'error');
    }
  };

  const handleUpdateNote = async (noteData) => {
    try {
      await updateNote(editingNote.id, noteData);
      showToast('Not başarıyla güncellendi!', 'success');
      setEditingNote(null);
      setShowForm(false);
    } catch (error) {
      showToast(error.message || 'Not güncellenemedi', 'error');
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (window.confirm('Bu notu silmek istediğine emin misin?')) {
      try {
        await deleteNote(noteId);
        showToast('Not başarıyla silindi!', 'success');
      } catch (error) {
        showToast(error.message || 'Not silinemedi', 'error');
      }
    }
  };

  const handleViewNote = (note) => {
    setViewingNote(note);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setViewingNote(null); // Modal'ı kapat
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingNote(null);
    setShowForm(false);
  };

  const handleCloseModal = () => {
    setViewingNote(null);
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
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">Konu Not Defteri</h1>
            <p className="text-sm sm:text-base text-text-secondary">
              Yazdığınız konu notlarını görüntüleyin ve yönetin
            </p>
          </div>
          {!showForm && (
            <motion.button
              onClick={() => setShowForm(true)}
              className="btn-primary text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3 w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              + Yeni Not Ekle
            </motion.button>
          )}
        </motion.div>

        {/* Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <NoteForm
              onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
              onCancel={handleCancel}
              initialData={editingNote}
              loading={loading}
            />
          </motion.div>
        )}

        {/* Filtreleme ve Arama - Sadece notlar varsa göster */}
        {!showForm && notes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 sm:mb-6"
          >
            <Card className="p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Input
                    label="Notlarınızda Ara"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Başlık, içerik veya kategoriye göre ara..."
                  />
                </div>
                {allTopics.length > 0 && (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-text-primary mb-2">
                      Kategoriye Göre Filtrele
                    </label>
                    <select
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="input-field text-sm sm:text-base"
                    >
                      <option value="">Tüm Kategoriler</option>
                      {allTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
              {filteredNotes.length !== notes.length && (
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-text-secondary">
                  {filteredNotes.length} not bulundu (toplam {notes.length} not)
                </p>
              )}
            </Card>
          </motion.div>
        )}

        {/* Notlarınız - Sadece yazdığınız notlar */}
        {!showForm && (
          <div>
            <div className="mb-3 sm:mb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-text-primary">
                Yazdığınız Notlar ({filteredNotes.length})
              </h2>
            </div>
            <NotesList
              notes={filteredNotes}
              onView={handleViewNote}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
              loading={loading}
            />
          </div>
        )}

        {/* Note Detail Modal */}
        <NoteDetailModal
          note={viewingNote}
          isOpen={!!viewingNote}
          onClose={handleCloseModal}
          onEdit={handleEditNote}
          onDelete={handleDeleteNote}
        />
      </div>
    </div>
  );
};

export default Notebook;
