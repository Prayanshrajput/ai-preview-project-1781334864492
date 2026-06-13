import { Note } from '../types';

export const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to Notes App 🎉',
    content:
      'This is your personal notes app. You can create, edit, pin, and delete notes. Use the search bar to filter notes quickly.',
    color: 'yellow',
    pinned: true,
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z',
    tags: ['intro', 'welcome'],
  },
  {
    id: '2',
    title: 'Shopping List',
    content:
      '- Milk\n- Eggs\n- Bread\n- Butter\n- Apples\n- Orange juice\n- Pasta\n- Tomato sauce',
    color: 'green',
    pinned: false,
    createdAt: '2024-02-14T10:30:00.000Z',
    updatedAt: '2024-02-14T10:30:00.000Z',
    tags: ['personal', 'shopping'],
  },
  {
    id: '3',
    title: 'Project Ideas',
    content:
      '1. Build a weather dashboard\n2. Create a habit tracker\n3. Develop a recipe manager\n4. Make a budget planner\n5. Design a portfolio website',
    color: 'blue',
    pinned: true,
    createdAt: '2024-03-01T14:00:00.000Z',
    updatedAt: '2024-03-05T09:15:00.000Z',
    tags: ['work', 'ideas'],
  },
  {
    id: '4',
    title: 'Book Recommendations',
    content:
      'Fiction:\n- The Midnight Library by Matt Haig\n- Project Hail Mary by Andy Weir\n\nNon-fiction:\n- Atomic Habits by James Clear\n- Sapiens by Yuval Noah Harari',
    color: 'purple',
    pinned: false,
    createdAt: '2024-03-10T16:45:00.000Z',
    updatedAt: '2024-03-10T16:45:00.000Z',
    tags: ['reading', 'personal'],
  },
  {
    id: '5',
    title: 'Meeting Notes – Q1 Review',
    content:
      'Attendees: Alice, Bob, Carol, Dave\n\nKey Points:\n- Revenue up 12% YoY\n- New product launch in April\n- Hire 3 engineers by end of Q2\n- Improve customer support response time',
    color: 'orange',
    pinned: false,
    createdAt: '2024-03-15T11:00:00.000Z',
    updatedAt: '2024-03-15T12:30:00.000Z',
    tags: ['work', 'meeting'],
  },
  {
    id: '6',
    title: 'Workout Routine',
    content:
      'Monday: Chest & Triceps\nTuesday: Back & Biceps\nWednesday: Rest\nThursday: Legs\nFriday: Shoulders & Core\nSaturday: Cardio 30 min\nSunday: Rest',
    color: 'pink',
    pinned: false,
    createdAt: '2024-04-01T07:00:00.000Z',
    updatedAt: '2024-04-01T07:00:00.000Z',
    tags: ['health', 'fitness'],
  },
  {
    id: '7',
    title: 'React Best Practices',
    content:
      '- Use functional components\n- Keep components small and focused\n- Lift state up when needed\n- Use custom hooks to share logic\n- Avoid prop drilling with Context\n- Memoize expensive computations',
    color: 'blue',
    pinned: false,
    createdAt: '2024-04-10T09:20:00.000Z',
    updatedAt: '2024-04-12T08:00:00.000Z',
    tags: ['work', 'dev'],
  },
  {
    id: '8',
    title: 'Travel Bucket List',
    content:
      '🗾 Japan – Cherry Blossom season\n🏔️ Iceland – Northern Lights\n🏛️ Greece – Santorini & Athens\n🌴 Maldives – Beach resort\n🗺️ Peru – Machu Picchu\n🦁 Kenya – Safari',
    color: 'green',
    pinned: false,
    createdAt: '2024-04-20T18:00:00.000Z',
    updatedAt: '2024-04-20T18:00:00.000Z',
    tags: ['personal', 'travel'],
  },
  {
    id: '9',
    title: 'Daily Affirmations',
    content:
      '✨ I am capable of achieving my goals\n✨ I embrace challenges as opportunities\n✨ I am grateful for today\n✨ I choose progress over perfection\n✨ I am enough',
    color: 'yellow',
    pinned: false,
    createdAt: '2024-05-01T06:30:00.000Z',
    updatedAt: '2024-05-01T06:30:00.000Z',
    tags: ['personal', 'mindset'],
  },
  {
    id: '10',
    title: 'API Design Checklist',
    content:
      '☐ Use meaningful resource names\n☐ Use proper HTTP methods (GET/POST/PUT/DELETE)\n☐ Version your API (/v1/)\n☐ Return consistent error responses\n☐ Add pagination for list endpoints\n☐ Document with OpenAPI/Swagger',
    color: 'purple',
    pinned: false,
    createdAt: '2024-05-05T13:00:00.000Z',
    updatedAt: '2024-05-05T13:00:00.000Z',
    tags: ['work', 'dev'],
  },
];
