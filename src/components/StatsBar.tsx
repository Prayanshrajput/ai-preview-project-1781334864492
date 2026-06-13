import React from 'react';
import { Note } from '../types';

interface Props {
  notes: Note[];
}

const StatsBar: React.FC<Props> = ({ notes }) => {
  const pinned = notes.filter((n) => n.pinned).length;
  const tagSet = new Set(notes.flatMap((n) => n.tags));

  const stats = [
    { icon: '📝', label: 'Total', value: notes.length },
    { icon: '📌', label: 'Pinned', value: pinned },
    { icon: '🏷️', label: 'Tags', value: tagSet.size },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex gap-3 flex-wrap">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-sm shadow-sm"
        >
          <span>{s.icon}</span>
          <span className="font-bold text-gray-700">{s.value}</span>
          <span className="text-gray-400">{s.label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
