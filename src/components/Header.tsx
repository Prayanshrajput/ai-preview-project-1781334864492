import React from 'react';

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  onAddClick: () => void;
}

const Header: React.FC<Props> = ({ search, onSearchChange, onAddClick }) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">📝</span>
          <h1 className="text-xl font-bold text-gray-800 hidden sm:block">
            My Notes
          </h1>
        </div>

        {/* Search */}
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search notes…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition"
          />
          {search && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Add */}
        <button
          onClick={onAddClick}
          className="shrink-0 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow transition"
        >
          <span className="text-base leading-none">+</span>
          <span className="hidden sm:inline">New Note</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
