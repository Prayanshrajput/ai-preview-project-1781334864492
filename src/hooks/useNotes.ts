import { useState, useEffect, useMemo } from 'react';
import { Note, NoteFormData, NoteColor, FilterState } from '../types';
import { mockNotes } from '../data/mockData';

const STORAGE_KEY = 'crud-notes-app';

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Note[];
  } catch {}
  return mockNotes;
}

function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    tag: '',
    sort: 'newest',
  });

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // CREATE
  const addNote = (data: NoteFormData): Note => {
    const now = new Date().toISOString();
    const note: Note = {
      id: crypto.randomUUID(),
      title: data.title,
      content: data.content,
      color: data.color,
      pinned: false,
      createdAt: now,
      updatedAt: now,
      tags: data.tags,
    };
    setNotes((prev) => [note, ...prev]);
    return note;
  };

  // UPDATE
  const updateNote = (id: string, data: Partial<NoteFormData>): void => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, ...data, updatedAt: new Date().toISOString() }
          : n
      )
    );
  };

  // DELETE
  const deleteNote = (id: string): void => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // TOGGLE PIN
  const togglePin = (id: string): void => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned, updatedAt: new Date().toISOString() } : n
      )
    );
  };

  // CHANGE COLOR
  const changeColor = (id: string, color: NoteColor): void => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, color, updatedAt: new Date().toISOString() } : n
      )
    );
  };

  // ALL TAGS
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    notes.forEach((n) => n.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [notes]);

  // FILTERED + SORTED NOTES
  const filteredNotes = useMemo(() => {
    let result = [...notes];

    if (filter.search.trim()) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filter.tag) {
      result = result.filter((n) => n.tags.includes(filter.tag));
    }

    switch (filter.sort) {
      case 'newest':
        result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'a-z':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'z-a':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    // pinned first
    result.sort((a, b) => Number(b.pinned) - Number(a.pinned));

    return result;
  }, [notes, filter]);

  return {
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
  };
}
