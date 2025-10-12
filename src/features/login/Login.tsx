import React from 'react';
import { useLogin } from './useLogin';
import { Container, Title, TextInput, Button, Text, Paper } from '@mantine/core';

const Login: React.FC = () => {
  const { formData, loading, error, success, handleChange, handleSubmit } = useLogin();

  return (
    <Container size="sm" p="md" w={500}>
      <Paper shadow="sm" p="lg" withBorder>
        <Title order={1} mb="lg">
          Login
        </Title>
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
      </Paper>
    </Container>
  );
};

export default Login;
