import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../context/useAuthContext';

export const useAuth = () => {
  const { isAuthenticated, username, loginState, logoutState } = useAuthContext();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername && !isAuthenticated) {
      loginState(storedUsername);
    } else if (!storedUsername && isAuthenticated) {
      logoutState();
      navigate('/');
    }
  }, [isAuthenticated, loginState, logoutState, navigate]);

  const handleLogout = () => {
    logoutState();
    navigate('/');
  };

  return {
    isAuthenticated,
    username,
    handleLogout,
    loginState,
  };
};
