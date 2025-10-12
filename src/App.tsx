import React from 'react';
import { Routes } from 'react-router-dom';
import { Notifications } from '@mantine/notifications';
import { AppRoutes } from './AppRoutes';
import { AuthProvider } from './context/AuthContext';
const App: React.FC = () => {
  return (
    <AuthProvider>
      <Notifications />
      <Routes>{AppRoutes}</Routes>;
    </AuthProvider>
  );
};

export default App;
