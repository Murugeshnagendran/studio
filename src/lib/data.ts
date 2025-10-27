import { PlaceHolderImages } from './placeholder-images';
import type { User, Post, Comment, Conversation, Message } from './types';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const mockUsers: User[] = [
  { id: '1', name: 'Alice', email: 'alice@example.com', avatarUrl: findImage('profile-1'), coverUrl: findImage('cover-1'), bio: 'Designer & Dreamer. Exploring the world one pixel at a time.' },
  { id: '2', name: 'Bob', email: 'bob@example.com', avatarUrl: findImage('profile-2'), coverUrl: findImage('cover-2'), bio: 'Coffeeholic, coder, and cat lover. Building the future of the web.' },
  { id: '3', name: 'Charlie', email: 'charlie@example.com', avatarUrl: findImage('profile-3'), coverUrl: findImage('cover-3'), bio: 'Adventurer and photographer. Seeking beauty in the unseen.' },
  { id: '4', name: 'Diana', email: 'diana@example.com', avatarUrl: findImage('profile-4'), bio: 'Musician and storyteller. Crafting melodies and tales.', coverUrl: 'https://picsum.photos/seed/204/1200/400' },
];

export const mockComments: Comment[] = [
  { id: 'c1', author: mockUsers[1], content: 'This is amazing!', createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { id: 'c2', author: mockUsers[2], content: 'Great shot!', createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
];

export const mockPosts: Post[] = [
  {
    id: 'p1',
    author: mockUsers[0],
    content: 'Just finished a new design project. So excited to share it with everyone! What do you all think?',
    imageUrl: findImage('post-1'),
    mood: '😊',
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    likes: 12,
    comments: mockComments,
  },
  {
    id: 'p2',
    author: mockUsers[1],
    content: 'Morning hike to catch the sunrise. The view was worth the early wake-up call! Feeling so refreshed.',
    imageUrl: findImage('post-2'),
    mood: '🤩',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: 45,
    comments: [],
  },
  {
    id: 'p3',
    author: mockUsers[2],
    content: "There's nothing like a quiet evening at the beach. The sound of the waves is so calming.",
    imageUrl: findImage('post-3'),
    mood: '😌',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    likes: 89,
    comments: [
      { id: 'c3', author: mockUsers[0], content: 'I wish I was there!', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString() }
    ],
  },
    {
    id: 'p4',
    author: mockUsers[3],
    content: 'Exploring the city streets and found this hidden gem. Love the vibrant energy of this place!',
    imageUrl: findImage('post-4'),
    mood: '🏙️',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likes: 33,
    comments: [],
  },
];


export const mockMessages: Record<string, Message[]> = {
  'chat-1': [
    { id: 'm1', sender: mockUsers[1], text: 'Hey Alice, how are you?', timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString() },
    { id: 'm2', sender: mockUsers[0], text: "Hey Bob! I'm good, thanks. How about you?", timestamp: new Date(Date.now() - 1000 * 60 * 9).toISOString() },
    { id: 'm3', sender: mockUsers[1], text: "Doing great! Just saw your new post, looks awesome.", timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString() },
    { id: 'm4', sender: mockUsers[0], text: "Thanks so much! I appreciate it. 😊", timestamp: new Date(Date.now() - 1000 * 60 * 7).toISOString() },
  ],
  'chat-2': [
    { id: 'm5', sender: mockUsers[2], text: 'Hey, planning any new photo trips?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
    { id: 'm6', sender: mockUsers[0], text: 'Definitely! Thinking about the mountains next month.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23).toISOString() },
  ],
  'chat-3': [
    { id: 'm7', sender: mockUsers[3], text: 'Loved your latest song!', timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString() },
  ],
};


export const mockConversations: Conversation[] = [
  { id: 'chat-1', participants: [mockUsers[0], mockUsers[1]], lastMessage: mockMessages['chat-1'][3] },
  { id: 'chat-2', participants: [mockUsers[0], mockUsers[2]], lastMessage: mockMessages['chat-2'][1] },
  { id: 'chat-3', participants: [mockUsers[0], mockUsers[3]], lastMessage: mockMessages['chat-3'][0] },
];
