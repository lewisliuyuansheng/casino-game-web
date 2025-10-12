import React, { useEffect } from 'react';
import { useRegister } from './useRegister';
import { useNavigate } from 'react-router-dom';
import { Container, Title, TextInput, Button, Text, Paper } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const { formData, loading, error, success, handleChange, handleDateChange, handleSubmit } =
    useRegister();

  useEffect(() => {
    if (success) {
      navigate('/', { replace: true });
    }
  }, [success, navigate]);

  return (
    <Container size="lg" p="md">
      <Paper shadow="md" p="lg" withBorder>
        <Title order={1} mb="lg">
          Register
        </Title>
        <TextInput
          label="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter your email"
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
        <div>
          <DatePickerInput
            label="Birthdate"
            value={formData.birthdate}
            onChange={(value) => handleDateChange(value ? new Date(value) : null)}
            placeholder="Select your birthdate"
            mb="md"
            maxDate={new Date()}
          />
        </div>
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
      </Paper>
    </Container>
  );
};

export default Register;
