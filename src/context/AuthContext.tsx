import React, { createContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

interface AuthContextType extends AuthState {
  loginState: (username: string) => void;
  logoutState: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: !!localStorage.getItem('authToken'),
    username: localStorage.getItem('username'),
  });

  const loginState = (username: string) => {
    localStorage.setItem('username', username);
    setAuthState({ isAuthenticated: true, username });
  };

  const logoutState = () => {
    localStorage.removeItem('username');
    localStorage.removeItem('authToken');
    setAuthState({ isAuthenticated: false, username: null });
  };

  return (
    <AuthContext.Provider value={{ ...authState, loginState, logoutState }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
