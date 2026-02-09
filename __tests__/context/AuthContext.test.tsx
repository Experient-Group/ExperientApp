import React from 'react';
import { Text } from 'react-native';
import { render, waitFor, act, screen } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import * as authService from '@/services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createMockUser } from '../test-utils';

jest.mock('@/services/authService');

const mockAuthService = authService as jest.Mocked<typeof authService>;
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage> & {
  __resetMockStorage: () => void;
  __setMockStorage: (data: Record<string, string>) => void;
};

function TestConsumer() {
  const auth = useAuth();
  return (
    <>
      <Text testID="isLoading">{String(auth.isLoading)}</Text>
      <Text testID="isAuthenticated">{String(auth.isAuthenticated)}</Text>
      <Text testID="user">{auth.user ? auth.user.displayName : 'null'}</Text>
    </>
  );
}

function TestConsumerWithActions() {
  const auth = useAuth();
  return (
    <>
      <Text testID="isLoading">{String(auth.isLoading)}</Text>
      <Text testID="isAuthenticated">{String(auth.isAuthenticated)}</Text>
      <Text testID="user">{auth.user ? auth.user.displayName : 'null'}</Text>
      <Text testID="login" onPress={() => auth.login('user', 'pass')}>
        Login
      </Text>
      <Text testID="logout" onPress={() => auth.logout()}>
        Logout
      </Text>
    </>
  );
}

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.__resetMockStorage();
    mockAuthService.getStoredTokens.mockResolvedValue({
      accessToken: null,
      refreshToken: null,
      user: null,
    });
  });

  describe('useAuth hook', () => {
    it('should throw error when used outside AuthProvider', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => {
        render(<TestConsumer />);
      }).toThrow('useAuth must be used within an AuthProvider');

      consoleError.mockRestore();
    });
  });

  describe('AuthProvider initial state', () => {
    it('should start with isLoading true', async () => {
      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      expect(screen.getByTestId('isLoading')).toHaveTextContent('true');
    });

    it('should start with isAuthenticated false', async () => {
      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('false');
      });
    });

    it('should start with user null', async () => {
      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });
    });
  });

  describe('token restoration', () => {
    it('should restore tokens from storage on mount', async () => {
      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'stored-token',
        refreshToken: 'stored-refresh',
        user: mockUser,
      });

      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('true');
        expect(screen.getByTestId('user')).toHaveTextContent('Test User');
      });
    });

    it('should set isLoading false when no tokens in storage', async () => {
      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('false');
      });
    });

    it('should set isLoading false when token restoration fails', async () => {
      mockAuthService.getStoredTokens.mockRejectedValue(new Error('Storage error'));

      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('false');
      });
    });

    it('should not authenticate when only partial token data exists', async () => {
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: null,
        user: null,
      });

      render(
        <AuthProvider>
          <TestConsumer />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('false');
      });
    });
  });

  describe('login action', () => {
    it('should update state on successful login', async () => {
      const mockUser = createMockUser({ displayName: 'Logged In User' });
      mockAuthService.login.mockResolvedValue({
        user: mockUser,
        accessToken: 'new-token',
        refreshToken: 'new-refresh',
      });

      render(
        <AuthProvider>
          <TestConsumerWithActions />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });

      await act(async () => {
        screen.getByTestId('login').props.onPress();
      });

      await waitFor(() => {
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('true');
        expect(screen.getByTestId('user')).toHaveTextContent('Logged In User');
      });
    });

    it('should call authService.login with credentials', async () => {
      mockAuthService.login.mockResolvedValue({
        user: createMockUser(),
        accessToken: 'token',
        refreshToken: 'refresh',
      });

      render(
        <AuthProvider>
          <TestConsumerWithActions />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });

      await act(async () => {
        screen.getByTestId('login').props.onPress();
      });

      expect(mockAuthService.login).toHaveBeenCalledWith('user', 'pass');
    });

    it('should propagate login errors', async () => {
      mockAuthService.login.mockRejectedValue(new Error('Invalid credentials'));

      render(
        <AuthProvider>
          <TestConsumerWithActions />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });

      await expect(
        act(async () => {
          await screen.getByTestId('login').props.onPress();
        })
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('logout action', () => {
    it('should clear state on logout', async () => {
      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });
      mockAuthService.logout.mockResolvedValue(undefined);

      render(
        <AuthProvider>
          <TestConsumerWithActions />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('true');
      });

      await act(async () => {
        screen.getByTestId('logout').props.onPress();
      });

      await waitFor(() => {
        expect(screen.getByTestId('isAuthenticated')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });
    });

    it('should call authService.logout', async () => {
      mockAuthService.logout.mockResolvedValue(undefined);

      render(
        <AuthProvider>
          <TestConsumerWithActions />
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });

      await act(async () => {
        screen.getByTestId('logout').props.onPress();
      });

      expect(mockAuthService.logout).toHaveBeenCalled();
    });
  });
});
