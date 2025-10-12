import React, { useEffect } from 'react';
import { useRegister } from './useRegister';
import { Modal, TextInput, Button, Text } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RegisterModal: React.FC<RegisterModalProps> = ({ isOpen, onClose }) => {
  const { formData, loading, error, success, handleChange, handleDateChange, handleSubmit, reset } =
    useRegister();

  useEffect(() => {
    if (success) {
      onClose();
      reset(); // <-- Reset state after closing
    }
  }, [success, onClose, reset]);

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
      title="Register"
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
      <TextInput
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Confirm your password"
        mb="md"
      />
      <DatePickerInput
        label="Birthdate"
        value={formData.birthdate}
        onChange={(value) => handleDateChange(value ? new Date(value) : null)}
        placeholder="Select your birthdate"
        mb="md"
        maxDate={new Date()}
        styles={{ input: { maxWidth: '100%' } }}
      />
      <Button onClick={handleSubmit} loading={loading} fullWidth mb="md">
        Register
      </Button>
      {error && (
        <Text c="red" size="sm" mb="md">
          {error}
        </Text>
      )}
      {success && (
        <Text c="green" size="sm" mb="md">
          Registration successful!
        </Text>
      )}
    </Modal>
  );
};

export default RegisterModal;
