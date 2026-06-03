import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import axios from 'axios';

export const useAuth = () => {
  const navigate = useNavigate();
  const { login, logout, user, isAuthenticated, updateUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (token) {
          const response = await axios.get('/api/auth/session');
          if (response.data.authenticated) {
            login(token, response.data.user);
          } else {
            logout();
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        logout();
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, [login, logout]);
  
  const handleLinkedInLogin = async () => {
    window.location.href = '/api/auth/linkedin';
  };
  
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    logout();
    navigate('/');
  };
  
  return {
    user,
    isAuthenticated,
    isLoading,
    handleLinkedInLogin,
    handleLogout,
    updateUser
  };
};
