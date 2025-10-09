import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define user types
export type UserType = 'BudgetUser';

// Define user interface for budget app
export interface User {
  id: number;
  name: string;
  email: string;
  userType?: UserType;
  monthlyIncome?: number;
}

// Define the context interface
interface AuthContextType {
  // State
  user: User | null;
  userType: UserType;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions
  login: (userData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  updateUser: (updatedUserData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
}

// Create the Auth Context with proper typing
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define props for the provider
interface AuthProviderProps {
  children: ReactNode;
}

// Auth Provider Component
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<UserType>('BudgetUser');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Initialize auth state on app start
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async (): Promise<void> => {
    try {
      setIsLoading(true);

      // Check if user data exists in AsyncStorage
      const userData = await AsyncStorage.getItem('user');
      const authStatus = await AsyncStorage.getItem('isAuthenticated');

      if (userData && authStatus === 'true') {
        const parsedUser: User = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
        setUserType('BudgetUser');
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Login function for dummy authentication
  const login = async (userData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      const newUser: User = {
        id: 1,
        name: userData.name || 'Budget User',
        email: userData.email || 'user@budget.com',
        userType: 'BudgetUser',
        monthlyIncome: userData.monthlyIncome || 0,
      };

      setUser(newUser);
      setIsAuthenticated(true);
      setUserType('BudgetUser');

      // Save to AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      await AsyncStorage.setItem('isAuthenticated', 'true');

      return { success: true };
    } catch (error) {
      console.error('Error logging in:', error);
      return { success: false, error: (error as Error).message };
    }
  };

  // Logout function
  const logout = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      setUser(null);
      setIsAuthenticated(false);

      // Clear AsyncStorage
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('isAuthenticated');

      return { success: true };
    } catch (error) {
      console.error('Error logging out:', error);
      return { success: false, error: (error as Error).message };
    }
  };

  const updateUser = async (updatedUserData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!user) {
        throw new Error('No user to update');
      }
      
      const updatedUser: User = { ...user, ...updatedUserData };
      setUser(updatedUser);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      return { success: true };
    } catch (error) {
      console.error('Error updating user:', error);
      return { success: false, error: (error as Error).message };
    }
  };

  const contextValue: AuthContextType = {
    // State
    user,
    userType,
    isLoading,
    isAuthenticated,

    // Actions
    login,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context with proper error handling
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};
