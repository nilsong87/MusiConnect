
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Alert } from 'react-native';

// --- DATA INTERFACES ---
export interface User {
  name: string;
  handle: string;
  avatar: string;
}

export interface Post {
  id: string;
  author: User;
  timestamp: string;
  text: string;
  image?: string;
  video?: string;
  music?: { title: string; artist: string };
  groupId?: string;
  originalAuthor?: User; // If this exists, it's a shared post
}

export interface Group {
    id: string;
    name: string;
    description: string;
    coverImage: string;
    members: User[];
    posts: Post[];
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  posts: Post[];
  groups: Group[];
  login: () => void;
  logout: () => void;
  updateUser: (newUserData: Partial<User>) => void;
  addPost: (postData: Pick<Post, 'text' | 'image' | 'video' | 'music'>, groupId?: string) => void;
  editPost: (postId: string, updatedData: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  sharePost: (post: Post) => void;
  createGroup: (groupData: Pick<Group, 'name' | 'description' | 'coverImage'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- MOCK DATA ---
const mockUser: User = { name: 'Usuário MusiConnect', handle: '@music_user', avatar: 'https://i.pravatar.cc/150?u=profile' };
const mockUser2: User = { name: 'Alice', handle: '@alice', avatar: 'https://i.pravatar.cc/150?u=alice' };
const mockGroups: Group[] = [
    {   id: 'group1', name: 'Fãs de Rock Clássico', description: 'Um grupo para todos os amantes de Led Zeppelin, Pink Floyd, e mais.', coverImage: 'https://i.pravatar.cc/400?u=rockgroup', members: [mockUser, mockUser2],
        posts: [ { id: 'gpost1', author: mockUser2, timestamp: 'há 3 horas', text: 'Qual o melhor solo de guitarra do David Gilmour?', groupId: 'group1' } ]
    }
]

// --- AUTH PROVIDER COMPONENT ---
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [groups, setGroups] = useState<Group[]>(mockGroups);

  const login = () => { setIsAuthenticated(true); setUser(mockUser); setPosts([]); };
  const logout = () => { setIsAuthenticated(false); setUser(null); setPosts([]); };
  const updateUser = (newUserData: Partial<User>) => { if (user) setUser({ ...user, ...newUserData }); };

  const addPost = (postData: Pick<Post, 'text' | 'image' | 'video' | 'music'>, groupId?: string) => {
    if (!user) return;
    const newPost: Post = { id: `post${Date.now()}`, author: user, timestamp: 'agora mesmo', ...postData };
    if (groupId) {
        setGroups(groups.map(g => g.id === groupId ? { ...g, posts: [newPost, ...g.posts] } : g));
    } else {
        setPosts([newPost, ...posts]);
    }
  };

  const editPost = (postId: string, updatedData: Partial<Post>) => {
    const editor = (p: Post) => p.id === postId ? { ...p, ...updatedData, timestamp: `${p.timestamp} (editado)` } : p;
    setPosts(posts.map(editor));
    setGroups(groups.map(g => ({ ...g, posts: g.posts.map(editor) })));
  };

  const deletePost = (postId: string) => {
      if (!user) return;
      const postToDelete = [...posts, ...groups.flatMap(g => g.posts)].find(p => p.id === postId);
      if (postToDelete?.author.handle !== user.handle) {
          Alert.alert("Erro", "Você só pode deletar seus próprios posts.");
          return;
      }
      setPosts(posts.filter(p => p.id !== postId));
      setGroups(groups.map(g => ({ ...g, posts: g.posts.filter(p => p.id !== postId) })));
      Alert.alert("Sucesso", "Post deletado.");
  }

  const sharePost = (post: Post) => {
      if (!user) return;
      const newSharedPost: Post = {
          ...post, // Copy original content
          id: `shared${Date.now()}`,
          author: user, // The new author is the user who shares
          originalAuthor: post.author, // Keep track of the original author
          timestamp: 'agora mesmo',
          groupId: undefined, // Shared posts appear on the user's personal feed
      };
      setPosts([newSharedPost, ...posts]);
      Alert.alert("Sucesso", "Post compartilhado no seu perfil!");
  }

  const createGroup = (groupData: Pick<Group, 'name' | 'description' | 'coverImage'>) => {
      if (!user) return;
      const newGroup: Group = { id: `group${Date.now()}`, ...groupData, members: [user], posts: [] };
      setGroups([newGroup, ...groups]);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, posts, groups, login, logout, updateUser, addPost, editPost, deletePost, sharePost, createGroup }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- CUSTOM HOOK ---
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) { throw new Error('useAuth must be used within an AuthProvider'); }
  return context;
};
