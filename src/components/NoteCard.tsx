import React, { useState } from 'react';
import { Note, NoteColor } from '../types';

const COLOR_MAP: Record<NoteColor, string> = {
  yellow: 'bg-yellow-100 border-yellow-300',
  blue: 'bg-blue-100 border-blue-300',
  green: 'bg-green-100 border-green-300',
  pink: 'bg-pink-100 border-pink-300',
  purple: 'bg-purple-100 border-purple-300',
  orange: 'bg-orange-100 border-orange-300',
};

const COLOR_DOT: Record<NoteColor, string> = {
  yellow: 'bg-yellow-400',
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  pink: 'bg-pink-400',
  purple: 'bg-purple-400',
  orange: 'bg-orange-400',
};

const COLORS: NoteColor[] = ['yellow', 'blue', 'green', 'pink', 'purple', 'orange'];

interface Props {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onColorChange: (id: string, color: NoteColor) => void;
}

const NoteCard: React.FC<Props> = ({ note, onEdit, onDelete, onTogglePin, onColorChange }) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formattedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(note.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 2500);
    }
  };

  return (
    <div
      className={`group relative rounded-2xl border-2 p-4 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow break-inside-avoid ${
        COLOR_MAP[note.color]
      }`}
    >
      {/* Pin badge */}
      {note.pinned && (
        <span className="absolute top-3 right-3 text-base" title="Pinned">
          📌
        </span>
      )}

      {/* Title */}
      <h3 className="font-bold text-gray-800 text-base pr-6 leading-snug line-clamp-2">
        {note.title || <span className="italic text-gray-400">Untitled</span>}
      </h3>

      {/* Content */}
      {note.content && (
        <p className="text-gray-600 text-sm whitespace-pre-line line-clamp-6 flex-1">
          {note.content}
        </p>
      )}

      {/* Tags */}
      {note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-white/70 text-gray-500 px-2 py-0.5 rounded-full border border-gray-200"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-1">
        <span className="text-xs text-gray-400">{formattedDate}</span>

        {/* Actions — visible on hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Pin */}
          <button
            onClick={() => onTogglePin(note.id)}
            title={note.pinned ? 'Unpin' : 'Pin'}
            className="p-1.5 rounded-lg hover:bg-white/60 text-gray-500 hover:text-gray-800 transition text-sm"
          >
            {note.pinned ? '📌' : '📍'}
          </button>

          {/* Color */}
          <div className="relative">
            <button
              onClick={() => setShowColorPicker((v) => !v)}
              title="Change color"
              className="p-1.5 rounded-lg hover:bg-white/60 text-gray-500 hover:text-gray-800 transition text-sm"
            >
              🎨
            </button>
            {showColorPicker && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white border border-gray-200 rounded-xl shadow-lg p-2 flex gap-1.5 z-20">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      onColorChange(note.id, c);
                      setShowColorPicker(false);
                    }}
                    className={`w-5 h-5 rounded-full border-2 transition ${
                      COLOR_DOT[c]
                    } ${
                      note.color === c ? 'border-gray-700 scale-110' : 'border-transparent'
                    }`}
                    title={c}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Edit */}
          <button
            onClick={() => onEdit(note)}
            title="Edit"
            className="p-1.5 rounded-lg hover:bg-white/60 text-gray-500 hover:text-gray-800 transition text-sm"
          >
            ✏️
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            title={confirmDelete ? 'Click again to confirm' : 'Delete'}
            className={`p-1.5 rounded-lg transition text-sm ${
              confirmDelete
                ? 'bg-red-500 text-white'
                : 'hover:bg-white/60 text-gray-500 hover:text-red-500'
            }`}
          >
            {confirmDelete ? '⚠️' : '🗑️'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
