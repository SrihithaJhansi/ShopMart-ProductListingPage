import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { authApi } from '../services/api';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get('auth-token');
    const userData = Cookies.get('user-data');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        Cookies.remove('auth-token');
        Cookies.remove('user-data');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const { token } = await authApi.login(email, password);
      
      // Mock user data since FakeStore API doesn't return user info on login
      const mockUser = {
        id: 1,
        email,
        username: email,
        password: '',
        name: {
          firstname: 'John',
          lastname: 'Doe',
        },
        address: {
          city: 'New York',
          street: '123 Main St',
          number: 123,
          zipcode: '10001',
          geolocation: {
            lat: '40.7128',
            long: '-74.0060',
          },
        },
        phone: '555-0123',
      };

      Cookies.set('auth-token', token, { expires: 7 });
      Cookies.set('user-data', JSON.stringify(mockUser), { expires: 7 });
      setUser(mockUser);
    } catch (error) {
      throw new Error('Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    setIsLoading(true);
    try {
      const newUser = await authApi.register(userData);
      
      // Auto-login after registration
      const mockToken = 'mock-token-' + Date.now();
      Cookies.set('auth-token', mockToken, { expires: 7 });
      Cookies.set('user-data', JSON.stringify(newUser), { expires: 7 });
      setUser(newUser);
    } catch (error) {
      throw new Error('Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove('auth-token');
    Cookies.remove('user-data');
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};