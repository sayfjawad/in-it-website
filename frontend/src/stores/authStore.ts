import { create } from 'zustand';

interface User {
  id: string;
  linkedinId: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  profileVisibility: 'public' | 'private';
  status: 'requested' | 'approved' | 'active' | 'deactivated';
  createdAt: string;
  lastLogin: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  
  login: (token, user) => set({ user, token, isAuthenticated: true, isLoading: false }),
  
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  
  updateUser: (updates) => set((state) => ({
    user: state.user ? { ...state.user, ...updates } : null
  }))
}));
