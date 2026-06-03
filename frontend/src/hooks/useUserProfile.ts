import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import api from '../lib/api';

interface UserProfile {
  user: User;
  isMe: boolean;
}

export const useUserProfile = (userId: string) => {
  const { user: currentUser } = useAuthStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(`/api/users/${userId}`);
        setProfile({
          user: response.data,
          isMe: currentUser ? response.data.id === currentUser.id : false
        });
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load profile');
        setIsLoading(false);
      }
    };
    
    fetchProfile();
  }, [userId, currentUser]);
  
  return { profile, isLoading, error };
};
