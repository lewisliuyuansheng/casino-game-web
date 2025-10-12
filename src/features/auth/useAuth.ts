import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../context/useAuthContext';

export const useAuth = () => {
  const { isAuthenticated, username, loginState, logoutState } = useAuthContext();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    const storedToken = localStorage.getItem('authToken');

    if (storedUsername && storedToken && !isAuthenticated) {
      loginState(storedUsername);
    } else if ((!storedUsername || !storedToken) && isAuthenticated) {
      logoutState();
    }
  }, [isAuthenticated, loginState, logoutState]);

  const handleLogout = () => {
    console.log('Logout clicked - before logoutState');
    logoutState();
    console.log('Logout - after logoutState, navigating to home');
    // Small delay to ensure auth state is updated before navigation
    setTimeout(() => {
      navigate('/', {
        replace: true,
        state: undefined,
      });
      console.log('Logout - navigation completed');
    }, 50);
  };

  return {
    isAuthenticated,
    username,
    handleLogout,
    loginState,
  };
};
