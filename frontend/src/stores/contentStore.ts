import { create } from 'zustand';

export interface Content {
  id: string;
  userId: string;
  type: string;
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  isPublished: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ContentState {
  contents: Content[];
  selectedContent: Content | null;
  isLoading: boolean;
  error: string | null;
  fetchContents: (userId: string) => Promise<void>;
  fetchContentById: (id: string) => Promise<void>;
  createContent: (content: Partial<Content>) => Promise<void>;
  updateContent: (id: string, updates: Partial<Content>) => Promise<void>;
  deleteContent: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useContentStore = create<ContentState>((set, get) => ({
  contents: [],
  selectedContent: null,
  isLoading: false,
  error: null,
  
  fetchContents: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get('/api/content');
      set({ contents: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch content' 
      });
    }
  },
  
  fetchContentById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`/api/content/${id}`);
      set({ selectedContent: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch content' 
      });
    }
  },
  
  createContent: async (content) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post('/api/content', content);
      set((state) => ({ contents: [...state.contents, response.data], isLoading: false }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to create content' 
      });
    }
  },
  
  updateContent: async (id: string, updates) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.patch(`/api/content/${id}`, updates);
      set((state) => ({
        contents: state.contents.map((c) => c.id === id ? response.data : c),
        selectedContent: state.selectedContent?.id === id ? response.data : state.selectedContent,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to update content' 
      });
    }
  },
  
  deleteContent: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await axios.delete(`/api/content/${id}`);
      set((state) => ({
        contents: state.contents.filter((c) => c.id !== id),
        selectedContent: state.selectedContent?.id === id ? null : state.selectedContent,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to delete content' 
      });
    }
  },
  
  clearError: () => set({ error: null })
}));
