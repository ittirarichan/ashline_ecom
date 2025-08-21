import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { User, AuthState } from '../types/index';

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: User }
  | { type: 'REGISTER_FAILURE' };

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<'admin' | 'user'>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true, // Set to true initially to check localStorage
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return { ...state, isLoading: true };
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return { ...state, isLoading: false };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check localStorage on app initialization
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const user = JSON.parse(savedUser);
          // Validate that the user object has required properties
          if (user && user.id && user.email && user.role) {
            dispatch({ type: 'LOGIN_SUCCESS', payload: user });
          } else {
            // Invalid user data, clear it
            localStorage.removeItem('user');
            dispatch({ type: 'LOGIN_FAILURE' });
          }
        } else {
          // No saved user, set loading to false
          dispatch({ type: 'LOGIN_FAILURE' });
        }
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
        dispatch({ type: 'LOGIN_FAILURE' });
      }
    };

    checkAuthState();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validate credentials first
      if ((email === 'admin@ashline.com' && password === 'admin123') || 
          (email === 'user@ashline.com' && password === 'user123')) {
        
        let mockUser: User;
        
        if (email === 'admin@ashline.com' && password === 'admin123') {
          mockUser = {
            id: 'admin-1',
            email,
            name: 'Admin User',
            role: 'admin',
            createdAt: new Date().toISOString(),
          };
        } else {
          mockUser = {
            id: '1',
            email,
            name: 'Abhishek Binish',
            role: 'user',
            createdAt: new Date().toISOString(),
          };
        }
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: mockUser });
        localStorage.setItem('user', JSON.stringify(mockUser));
        return mockUser.role;
      } else {
        // Invalid credentials
        dispatch({ type: 'LOGIN_FAILURE' });
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      throw error;
    }
  };

  const register = async (name: string, email: string, _password: string) => {
    try {
      dispatch({ type: 'REGISTER_START' });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in real app, this would come from API
      const mockUser: User = {
        id: '1',
        email,
        name,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      
      dispatch({ type: 'REGISTER_SUCCESS', payload: mockUser });
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE' });
      throw error;
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('user');
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
