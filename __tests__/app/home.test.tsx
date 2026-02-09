import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react-native';
import HomeScreen from '@/app/(tabs)/index';
import { AuthProvider } from '@/context/AuthContext';
import * as authService from '@/services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createMockUser } from '../test-utils';

jest.mock('@/services/authService');

const mockAuthService = authService as jest.Mocked<typeof authService>;
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage> & {
  __resetMockStorage: () => void;
};

function renderHomeScreen() {
  return render(
    <AuthProvider>
      <HomeScreen />
    </AuthProvider>
  );
}

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.__resetMockStorage();
  });

  describe('rendering with authenticated user', () => {
    beforeEach(() => {
      const mockUser = createMockUser({ displayName: 'John Doe' });
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });
    });

    it('should display welcome message with user displayName', async () => {
      renderHomeScreen();

      await waitFor(() => {
        expect(screen.getByText('Welcome, John Doe!')).toBeTruthy();
      });
    });

    it('should render logout button', async () => {
      renderHomeScreen();

      await waitFor(() => {
        expect(screen.getByText('Logout')).toBeTruthy();
      });
    });

    it('should call logout when logout button is pressed', async () => {
      mockAuthService.logout.mockResolvedValue(undefined);

      renderHomeScreen();

      await waitFor(() => {
        expect(screen.getByText('Logout')).toBeTruthy();
      });

      await act(async () => {
        fireEvent.press(screen.getByText('Logout'));
      });

      expect(mockAuthService.logout).toHaveBeenCalled();
    });
  });

  describe('rendering with null user', () => {
    beforeEach(() => {
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: null,
        refreshToken: null,
        user: null,
      });
    });

    it('should handle null user gracefully', async () => {
      renderHomeScreen();

      await waitFor(() => {
        // Should render "Welcome, !" since user?.displayName is undefined
        expect(screen.getByText(/Welcome/)).toBeTruthy();
      });
    });

    it('should still render logout button when user is null', async () => {
      renderHomeScreen();

      await waitFor(() => {
        expect(screen.getByText('Logout')).toBeTruthy();
      });
    });
  });
});
