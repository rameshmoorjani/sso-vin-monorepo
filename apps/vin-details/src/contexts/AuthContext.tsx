import React, { createContext, useState, useEffect } from 'react';
import { AuthUser, AuthState } from '@sso-vin/shared';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  handleSSOCallback: (token: string) => void;
  refreshToken: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Initialize auth from localStorage on mount and handle SSO callback
  useEffect(() => {
    const initAuth = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const ssoToken = urlParams.get('token');

      // Check for SSO token from admin app
      if (ssoToken) {
        handleSSOCallback(ssoToken);
        // Clean up URL
        window.history.replaceState({}, document.title, window.location.pathname);
      } else {
        // Check localStorage for existing auth
        const storedToken = localStorage.getItem('accessToken');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
          try {
            const user = JSON.parse(storedUser) as AuthUser;
            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } catch (error) {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        } else {
          setAuthState((prev) => ({ ...prev, isLoading: false }));
        }
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      // In production, this would hit real OAuth endpoint
      const mockUser: AuthUser = {
        id: '1',
        email,
        username: email.split('@')[0],
        fullName: 'Test User',
        role: 'user',
        idToken: 'mock-id-token',
        accessToken: 'mock-access-token',
        expiresIn: 3600,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      localStorage.setItem('accessToken', mockUser.accessToken);
      localStorage.setItem('user', JSON.stringify(mockUser));

      setAuthState({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        isLoading: false,
        error: (error as Error).message || 'Login failed',
      }));
    }
  };

  const handleSSOCallback = (token: string) => {
    try {
      // In production, verify token with backend
      const mockUser: AuthUser = {
        id: '1',
        email: 'sso@example.com',
        username: 'sso_user',
        fullName: 'SSO User',
        role: 'user',
        idToken: token,
        accessToken: token,
        expiresIn: 3600,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      localStorage.setItem('accessToken', token);
      localStorage.setItem('user', JSON.stringify(mockUser));

      setAuthState({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setAuthState((prev) => ({
        ...prev,
        isLoading: false,
        error: 'SSO authentication failed',
      }));
    }
  };

  const logout = async () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  };

  const refreshToken = async () => {
    // Mock token refresh
    console.log('Token refreshed');
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        handleSSOCallback,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
