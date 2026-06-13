import React from 'react';

interface Props {
  hasFilter: boolean;
  onAddClick: () => void;
}

const EmptyState: React.FC<Props> = ({ hasFilter, onAddClick }) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
      <span className="text-7xl mb-4 select-none">{hasFilter ? '🔍' : '📋'}</span>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">
        {hasFilter ? 'No notes found' : 'No notes yet'}
      </h2>
      <p className="text-gray-400 text-sm mb-6 max-w-xs">
        {hasFilter
          ? 'Try a different search term or clear your filters.'
          : 'Create your first note to get started. Notes are saved locally in your browser.'}
      </p>
      {!hasFilter && (
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow transition"
        >
          <span className="text-lg leading-none">+</span> Create Note
        </button>
      )}
    </div>
  );
};

export default EmptyState;
