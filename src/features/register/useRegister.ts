import { useState, useCallback } from 'react';
import type { ApiResponse } from '../../types/common';
import { showSuccessToast } from '../../types/toast';
import type { RegisterFormData } from '../auth/typeAuth';
import { useDispatch } from 'react-redux';
import { setBalance } from '../../redux/userSlice';

export const useRegister = (onClose?: () => void) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState<RegisterFormData>({
    username: '',
    password: '',
    confirmPassword: '',
    birthdate: null,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date: Date | null) => {
    setFormData((prev) => ({ ...prev, birthdate: date }));
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    // Password validation: at least 5 chars, 1 special char, 1 number, 1 letter
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{5,}$/;
    if (!passwordRegex.test(formData.password)) {
      setError(
        'Password must be at least 5 characters and include 1 special character, 1 number, and 1 letter'
      );
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Birthdate validation: must be over 18
    if (!formData.birthdate) {
      setError('Birthdate is required');
      setLoading(false);
      return;
    }
    const today = new Date();
    const minAgeDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    if (formData.birthdate > minAgeDate) {
      setError('You must be at least 18 years old');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          birthdate: formData.birthdate.toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      const data: ApiResponse<null> = await response.json();
      if (data.success) {
        setSuccess(true);
        dispatch(setBalance(100)); // Set initial balance to $100
        localStorage.setItem('userBalance', '100'); // For demo; replace with backend storage
        if (onClose) onClose(); // Close modal if provided

        showSuccessToast(`${formData.username} registration successful!`);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError((err as Error).message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const reset = useCallback(() => {
    setFormData({
      username: '',
      password: '',
      confirmPassword: '',
      birthdate: null,
    });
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
    handleDateChange,
    handleSubmit,
    reset,
  };
};
