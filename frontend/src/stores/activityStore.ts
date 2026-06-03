import { create } from 'zustand';

export interface Activity {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  isPublic: boolean;
  createdBy: string;
  attendees?: ActivityAttendee[];
  createdAt: string;
}

export interface ActivityAttendee {
  userId: string;
  response: 'attending' | 'maybe' | 'not_attending';
}

interface ActivityState {
  activities: Activity[];
  selectedActivity: Activity | null;
  isLoading: boolean;
  error: string | null;
  fetchActivities: () => Promise<void>;
  fetchActivityById: (id: string) => Promise<void>;
  createActivity: (activity: Partial<Activity>) => Promise<void>;
  updateActivity: (id: string, updates: Partial<Activity>) => Promise<void>;
  deleteActivity: (id: string) => Promise<void>;
  selectActivity: (activity: Activity | null) => void;
  clearError: () => void;
}

export const useActivityStore = create<ActivityState>((set, get) => ({
  activities: [],
  selectedActivity: null,
  isLoading: false,
  error: null,
  
  fetchActivities: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get('/api/activities');
      set({ activities: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch activities' 
      });
    }
  },
  
  fetchActivityById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`/api/activities/${id}`);
      set({ selectedActivity: response.data, isLoading: false });
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to fetch activity' 
      });
    }
  },
  
  createActivity: async (activity) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post('/api/activities', activity);
      set((state) => ({ activities: [...state.activities, response.data], isLoading: false }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to create activity' 
      });
    }
  },
  
  updateActivity: async (id: string, updates) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.patch(`/api/activities/${id}`, updates);
      set((state) => ({
        activities: state.activities.map((a) => a.id === id ? response.data : a),
        selectedActivity: state.selectedActivity?.id === id ? response.data : state.selectedActivity,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to update activity' 
      });
    }
  },
  
  deleteActivity: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await axios.delete(`/api/activities/${id}`);
      set((state) => ({
        activities: state.activities.filter((a) => a.id !== id),
        selectedActivity: state.selectedActivity?.id === id ? null : state.selectedActivity,
        isLoading: false
      }));
    } catch (error) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to delete activity' 
      });
    }
  },
  
  selectActivity: (activity) => set({ selectedActivity: activity }),
  
  clearError: () => set({ error: null })
}));
