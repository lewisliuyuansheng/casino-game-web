import { useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { ApiResponse } from '../../types/api';
import { showSuccessToast } from '../../types/toast';
import type { LoginFormData as AuthLoginFormData, LoginResponse } from '../auth/typeAuth';
import { useAuthContext } from '../../context/useAuthContext';

export const useLogin = (onClose?: () => void) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState<AuthLoginFormData>({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const { loginState } = useAuthContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Invalid username or password');
      }

      const data: ApiResponse<LoginResponse> = await response.json();

      if (data.success && data.data?.token) {
        setSuccess(true);
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('username', data.data.username);

        loginState(data.data.username);

        if (onClose) onClose();

        showSuccessToast('login successful!');

        // Navigate after ensuring state updates are processed
        setTimeout(() => {
          const from = (location.state as { from?: string })?.from || '/';
          console.log('Location from:', from);
          navigate(from, {
            replace: true,
            state: undefined,
          });
        }, 100);
      } else {
        setError(data.message || 'Token not found');
      }
    } catch (err) {
      setError((err as Error).message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const reset = useCallback(() => {
    setFormData({ username: '', password: '' });
    setError('');
    setSuccess(false);
    setLoading(false);
  }, []);

  return {
    formData,
    loading,
    error,
    success,
    handleChange,
    handleSubmit,
    reset,
  };
};
