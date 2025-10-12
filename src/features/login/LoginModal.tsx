import React, { useEffect } from 'react';
import { useLogin } from './useLogin';
import { useAuth } from '../auth/useAuth';
import { Modal, TextInput, Button, Text } from '@mantine/core';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { formData, loading, error, success, handleChange, handleSubmit, reset } = useLogin();
  const { loginState } = useAuth();

  useEffect(() => {
    if (success) {
      loginState(formData.username);
      onClose();
      reset(); // <-- Reset login state after closing
    }
  }, [success, onClose, reset, loginState, formData]);

  useEffect(() => {
    if (!isOpen) {
      reset(); // <-- Reset when modal is closed manually
    }
  }, [isOpen, reset]);

  return (
    <Modal
      opened={isOpen}
      onClose={() => {
        onClose();
        reset();
      }}
      title="Login"
      centered
      size="md"
    >
      <TextInput
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Enter your username"
        mb="md"
      />
      <TextInput
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        mb="md"
      />
      <Button onClick={handleSubmit} loading={loading} fullWidth mb="md">
        Login
      </Button>
      {error && (
        <Text c="red" size="sm" mb="md">
          {error}
        </Text>
      )}
      {success && (
        <Text c="green" size="sm" mb="md">
          Login successful!
        </Text>
      )}
    </Modal>
  );
};

export default LoginModal;
