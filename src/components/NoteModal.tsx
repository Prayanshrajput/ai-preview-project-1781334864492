import React, { useState, useEffect, useRef } from 'react';
import { Note, NoteFormData, NoteColor } from '../types';

const COLORS: { value: NoteColor; label: string; bg: string; ring: string }[] = [
  { value: 'yellow', label: 'Yellow', bg: 'bg-yellow-300', ring: 'ring-yellow-400' },
  { value: 'blue', label: 'Blue', bg: 'bg-blue-300', ring: 'ring-blue-400' },
  { value: 'green', label: 'Green', bg: 'bg-green-300', ring: 'ring-green-400' },
  { value: 'pink', label: 'Pink', bg: 'bg-pink-300', ring: 'ring-pink-400' },
  { value: 'purple', label: 'Purple', bg: 'bg-purple-300', ring: 'ring-purple-400' },
  { value: 'orange', label: 'Orange', bg: 'bg-orange-300', ring: 'ring-orange-400' },
];

interface Props {
  isOpen: boolean;
  editingNote: Note | null;
  onClose: () => void;
  onSave: (data: NoteFormData) => void;
}

const NoteModal: React.FC<Props> = ({ isOpen, editingNote, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState<NoteColor>('yellow');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (editingNote) {
        setTitle(editingNote.title);
        setContent(editingNote.content);
        setColor(editingNote.color);
        setTags(editingNote.tags);
      } else {
        setTitle('');
        setContent('');
        setColor('yellow');
        setTags([]);
      }
      setTagInput('');
      setTimeout(() => titleRef.current?.focus(), 50);
    }
  }, [isOpen, editingNote]);

  if (!isOpen) return null;

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
      if (!tags.includes(newTag)) {
        setTags((prev) => [...prev, newTag]);
      }
      setTagInput('');
    } else if (e.key === 'Backspace' && !tagInput && tags.length) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const removeTag = (tag: string) => setTags((prev) => prev.filter((t) => t !== tag));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), color, tags });
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn">
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">
            {editingNote ? '✏️ Edit Note' : '📝 New Note'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-xl leading-none transition"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-5 py-4">
          {/* Title */}
          <input
            ref={titleRef}
            type="text"
            placeholder="Note title…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-lg font-semibold border-0 border-b border-gray-200 pb-2 focus:outline-none focus:border-indigo-400 placeholder-gray-300 transition"
          />

          {/* Content */}
          <textarea
            placeholder="Write your note here…"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
            className="w-full text-sm text-gray-700 resize-none border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-gray-300 transition"
          />

          {/* Color picker */}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">Color</p>
            <div className="flex gap-2">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.label}
                  onClick={() => setColor(c.value)}
                  className={`w-7 h-7 rounded-full ${c.bg} border-2 transition ${
                    color === c.value
                      ? `ring-2 ring-offset-2 ${c.ring} border-gray-600 scale-110`
                      : 'border-transparent hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">Tags</p>
            <div className="flex flex-wrap gap-1.5 border border-gray-200 rounded-xl p-2 focus-within:ring-2 focus-within:ring-indigo-300 transition">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-indigo-400 hover:text-indigo-700 leading-none"
                  >
                    ✕
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder={tags.length === 0 ? 'Add tags (Enter or comma)…' : ''}
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                className="flex-1 min-w-[120px] text-sm focus:outline-none placeholder-gray-300"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() && !content.trim()}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold shadow transition"
            >
              {editingNote ? 'Save Changes' : 'Create Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
