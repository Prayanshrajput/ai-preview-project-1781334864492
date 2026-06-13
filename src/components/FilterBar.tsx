import React from 'react';
import { SortOption } from '../types';

interface Props {
  tags: string[];
  activeTag: string;
  sort: SortOption;
  onTagChange: (tag: string) => void;
  onSortChange: (sort: SortOption) => void;
  totalCount: number;
  filteredCount: number;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: '🕒 Newest' },
  { value: 'oldest', label: '📅 Oldest' },
  { value: 'a-z', label: '🔤 A → Z' },
  { value: 'z-a', label: '🔤 Z → A' },
];

const FilterBar: React.FC<Props> = ({
  tags,
  activeTag,
  sort,
  onTagChange,
  onSortChange,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2">
      {/* Tag pills */}
      <div className="flex flex-wrap gap-2 flex-1">
        <button
          onClick={() => onTagChange('')}
          className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
            activeTag === ''
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
          }`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onTagChange(activeTag === tag ? '' : tag)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
              activeTag === tag
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Note count */}
      <span className="text-xs text-gray-400 whitespace-nowrap">
        {filteredCount} / {totalCount} notes
      </span>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
