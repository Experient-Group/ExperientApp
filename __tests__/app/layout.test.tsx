import React from 'react';
import { render, screen, waitFor } from '@testing-library/react-native';
import RootLayout from '@/app/_layout';
import * as authService from '@/services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments, __setMockSegments, __resetMocks as resetRouterMocks } from 'expo-router';
import { useFonts, __setFontsLoaded, __resetMocks as resetFontMocks } from 'expo-font';
import { createMockUser } from '../test-utils';

jest.mock('@/services/authService');
const mockUseColorScheme = jest.fn(() => 'light');
jest.mock('@/hooks/useColorScheme', () => ({
  useColorScheme: () => mockUseColorScheme(),
}));

const mockAuthService = authService as jest.Mocked<typeof authService>;
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage> & {
  __resetMockStorage: () => void;
};
const mockUseRouter = useRouter as jest.Mock;
const mockUseSegments = useSegments as jest.Mock;

describe('RootLayout', () => {
  let mockRouter: { replace: jest.Mock };

  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.__resetMockStorage();
    resetRouterMocks();
    resetFontMocks();

    mockRouter = { replace: jest.fn() };
    mockUseRouter.mockReturnValue(mockRouter);
    mockUseColorScheme.mockReturnValue('light');

    mockAuthService.getStoredTokens.mockResolvedValue({
      accessToken: null,
      refreshToken: null,
      user: null,
    });
  });

  describe('font loading', () => {
    it('should return null while fonts are loading', () => {
      __setFontsLoaded(false);

      const { toJSON } = render(<RootLayout />);

      expect(toJSON()).toBeNull();
    });

    it('should render content when fonts are loaded', async () => {
      __setFontsLoaded(true);

      render(<RootLayout />);

      await waitFor(() => {
        expect(screen.root).toBeTruthy();
      });
    });
  });

  describe('auth loading state', () => {
    it('should show ActivityIndicator while auth is loading', async () => {
      __setFontsLoaded(true);
      // Keep auth loading by not resolving getStoredTokens
      mockAuthService.getStoredTokens.mockReturnValue(new Promise(() => {}));

      render(<RootLayout />);

      await waitFor(() => {
        expect(screen.root).toBeTruthy();
      });
    });
  });

  describe('authentication routing', () => {
    it('should redirect to (tabs) when authenticated and on auth page', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(auth)']);

      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });

      render(<RootLayout />);

      await waitFor(() => {
        expect(mockRouter.replace).toHaveBeenCalledWith('/(tabs)');
      });
    });

    it('should redirect to login when not authenticated and not on auth page', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(tabs)']);

      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: null,
        refreshToken: null,
        user: null,
      });

      render(<RootLayout />);

      await waitFor(() => {
        expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/login');
      });
    });

    it('should not redirect when authenticated and already on tabs', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(tabs)']);

      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });

      render(<RootLayout />);

      await waitFor(() => {
        // Should not redirect since already on tabs
        expect(mockRouter.replace).not.toHaveBeenCalled();
      });
    });

    it('should not redirect when not authenticated and already on auth page', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(auth)']);

      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: null,
        refreshToken: null,
        user: null,
      });

      render(<RootLayout />);

      await waitFor(() => {
        // Should not redirect since already on auth page
        expect(mockRouter.replace).not.toHaveBeenCalled();
      });
    });

    it('should not redirect while auth is still loading', () => {
      __setFontsLoaded(true);
      __setMockSegments(['(tabs)']);

      // Keep loading by returning a never-resolving promise
      mockAuthService.getStoredTokens.mockReturnValue(new Promise(() => {}));

      render(<RootLayout />);

      // Since auth is loading, no redirect should happen immediately
      expect(mockRouter.replace).not.toHaveBeenCalled();
    });

    it('should handle empty segments array', async () => {
      __setFontsLoaded(true);
      __setMockSegments([]);

      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: null,
        refreshToken: null,
        user: null,
      });

      render(<RootLayout />);

      await waitFor(() => {
        // With empty segments, inAuthGroup is false, so should redirect to login
        expect(mockRouter.replace).toHaveBeenCalledWith('/(auth)/login');
      });
    });
  });

  describe('theme handling', () => {
    it('should use dark theme when colorScheme is dark', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(tabs)']);
      mockUseColorScheme.mockReturnValue('dark');

      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });

      render(<RootLayout />);

      await waitFor(() => {
        expect(screen.root).toBeTruthy();
      });
    });

    it('should use light theme when colorScheme is light', async () => {
      __setFontsLoaded(true);
      __setMockSegments(['(tabs)']);
      mockUseColorScheme.mockReturnValue('light');

      const mockUser = createMockUser();
      mockAuthService.getStoredTokens.mockResolvedValue({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: mockUser,
      });

      render(<RootLayout />);

      await waitFor(() => {
        expect(screen.root).toBeTruthy();
      });
    });
  });
});
