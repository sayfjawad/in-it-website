import { create } from 'zustand';

export interface User {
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

export interface UserForm {
  firstName: string;
  lastName: string;
  displayName: string;
  profileVisibility: 'public' | 'private';
}

interface UserState {
  users: User[];
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
  usersForm: UserForm;
  fetchUsers: () => Promise<void>;
  fetchUserById: (id: string) => Promise<void>;
  updateUser: (id: string, updates: Partial<UserForm>) => Promise<void>;
  setUsersForm: (updates: Partial<UserForm>) => void;
  clearError: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,
  usersForm: {
    firstName: '',
    lastName: '',
    displayName: '',
    profileVisibility: 'private'
  },
  
  fetchUsers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get('/api/users');
      set({ users: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch users' 
      });
    }
  },
  
  fetchUserById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`/api/users/${id}`);
      set({ selectedUser: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch user' 
      });
    }
  },
  
  updateUser: async (id: string, updates) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.patch(`/api/users/${id}`, updates);
      set((state) => ({
        users: state.users.map((u) => u.id === id ? response.data : u),
        selectedUser: state.selectedUser?.id === id ? response.data : state.selectedUser,
        usersForm: { ...state.usersForm, ...updates },
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to update user' 
      });
    }
  },
  
  setUsersForm: (updates) => set((state) => ({ usersForm: { ...state.usersForm, ...updates } })),
  
  clearError: () => set({ error: null })
}));
