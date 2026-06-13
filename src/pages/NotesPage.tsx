import React, { useState } from 'react';
import { Note } from '../types';
import { useNotes } from '../hooks/useNotes';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import EmptyState from '../components/EmptyState';
import StatsBar from '../components/StatsBar';

const NotesPage: React.FC = () => {
  const {
    notes,
    filteredNotes,
    filter,
    setFilter,
    allTags,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
    changeColor,
  } = useNotes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const openCreate = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEdit = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSave = (data: Parameters<typeof addNote>[0]) => {
    if (editingNote) {
      updateNote(editingNote.id, data);
    } else {
      addNote(data);
    }
    setIsModalOpen(false);
    setEditingNote(null);
  };

  const hasActiveFilter =
    filter.search.trim() !== '' || filter.tag !== '';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        search={filter.search}
        onSearchChange={(v) => setFilter((f) => ({ ...f, search: v }))}
        onAddClick={openCreate}
      />

      {/* Stats */}
      <StatsBar notes={notes} />

      {/* Filters */}
      <FilterBar
        tags={allTags}
        activeTag={filter.tag}
        sort={filter.sort}
        onTagChange={(tag) => setFilter((f) => ({ ...f, tag }))}
        onSortChange={(sort) => setFilter((f) => ({ ...f, sort }))}
        totalCount={notes.length}
        filteredCount={filteredNotes.length}
      />

      {/* Notes Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredNotes.length === 0 ? (
          <EmptyState hasFilter={hasActiveFilter} onAddClick={openCreate} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openEdit}
                onDelete={deleteNote}
                onTogglePin={togglePin}
                onColorChange={changeColor}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      <NoteModal
        isOpen={isModalOpen}
        editingNote={editingNote}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
};

export default NotesPage;
