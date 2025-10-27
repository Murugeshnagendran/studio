export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  coverUrl: string;
  bio: string;
};

export type Post = {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  mood?: string;
  createdAt: string;
  likes: number;
  comments: Comment[];
};

export type Comment = {
  id: string;
  author: User;
  content: string;
  createdAt: string;
};

export type Conversation = {
  id: string;
  participants: User[];
  lastMessage: Message;
};

export type Message = {
  id: string;
  sender: User;
  text: string;
  timestamp: string;
};
