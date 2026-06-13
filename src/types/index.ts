export type NoteColor =
  | 'yellow'
  | 'blue'
  | 'green'
  | 'pink'
  | 'purple'
  | 'orange';

export type SortOption = 'newest' | 'oldest' | 'a-z' | 'z-a';

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  pinned: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  tags: string[];
}

export interface NoteFormData {
  title: string;
  content: string;
  color: NoteColor;
  tags: string[];
}

export interface FilterState {
  search: string;
  tag: string;
  sort: SortOption;
}
