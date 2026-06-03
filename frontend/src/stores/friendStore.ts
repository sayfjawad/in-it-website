import { create } from 'zustand';

export interface FriendNomination {
  id: string;
  nominatedBy: string;
  friendName: string;
  friendEmail: string;
  friendLinkedinProfile: string;
  nominationMessage: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy: string;
  approvedAt: string;
  createdAt: string;
}

interface FriendState {
  nominations: FriendNomination[];
  selectedNomination: FriendNomination | null;
  isLoading: boolean;
  error: string | null;
  fetchNominations: (userId: string) => Promise<void>;
  createNomination: (nomination: Partial<FriendNomination>) => Promise<void>;
  updateNomination: (id: string, updates: Partial<FriendNomination>) => Promise<void>;
  deleteNomination: (id: string) => Promise<void>;
  approveNomination: (id: string) => Promise<void>;
}

export const useFriendStore = create<FriendState>((set, get) => ({
  nominations: [],
  selectedNomination: null,
  isLoading: false,
  error: null,
  
  fetchNominations: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get('/api/friends');
      set({ nominations: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch nominations' 
      });
    }
  },
  
  createNomination: async (nomination) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post('/api/friends', nomination);
      set((state) => ({ nominations: [...state.nominations, response.data], isLoading: false }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to create nomination' 
      });
    }
  },
  
  updateNomination: async (id: string, updates) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.patch(`/api/friends/${id}`, updates);
      set((state) => ({
        nominations: state.nominations.map((n) => n.id === id ? response.data : n),
        selectedNomination: state.selectedNomination?.id === id ? response.data : state.selectedNomination,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to update nomination' 
      });
    }
  },
  
  deleteNomination: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await axios.delete(`/api/friends/${id}`);
      set((state) => ({
        nominations: state.nominations.filter((n) => n.id !== id),
        selectedNomination: state.selectedNomination?.id === id ? null : state.selectedNomination,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to delete nomination' 
      });
    }
  },
  
  approveNomination: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.patch(`/api/admin/friend-nominations/${id}`, { status: 'approved' });
      set((state) => ({
        nominations: state.nominations.map((n) => n.id === id ? response.data : n),
        selectedNomination: state.selectedNomination?.id === id ? response.data : state.selectedNomination,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to approve nomination' 
      });
    }
  },
  
  clearError: () => set({ error: null })
}));
