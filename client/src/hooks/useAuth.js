import { useEffect } from 'react';
import useAuthStore from '../store/authStore';

const useAuth = () => {
  const { user, isAuthenticated, isLoading, checkAuth, login, logout } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return { user, isAuthenticated, isLoading, login, logout };
};

export default useAuth;
