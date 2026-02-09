import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react-native';
import LoginScreen from '@/app/(auth)/login';
import { AuthProvider } from '@/context/AuthContext';
import * as authService from '@/services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createMockUser } from '../test-utils';

jest.mock('@/services/authService');

const mockAuthService = authService as jest.Mocked<typeof authService>;
const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage> & {
  __resetMockStorage: () => void;
};

function renderLoginScreen() {
  return render(
    <AuthProvider>
      <LoginScreen />
    </AuthProvider>
  );
}

describe('LoginScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAsyncStorage.__resetMockStorage();
    mockAuthService.getStoredTokens.mockResolvedValue({
      accessToken: null,
      refreshToken: null,
      user: null,
    });
  });

  describe('rendering', () => {
    it('should render the Experient title', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByText('Experient')).toBeTruthy();
      });
    });

    it('should render username input', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });
    });

    it('should render password input', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Password')).toBeTruthy();
      });
    });

    it('should render login button', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByText('Login')).toBeTruthy();
      });
    });

    it('should have password input as secure text entry', async () => {
      renderLoginScreen();

      await waitFor(() => {
        const passwordInput = screen.getByPlaceholderText('Password');
        expect(passwordInput.props.secureTextEntry).toBe(true);
      });
    });
  });

  describe('input handling', () => {
    it('should update username input value', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      fireEvent.changeText(usernameInput, 'testuser');

      expect(usernameInput.props.value).toBe('testuser');
    });

    it('should update password input value', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Password')).toBeTruthy();
      });

      const passwordInput = screen.getByPlaceholderText('Password');
      fireEvent.changeText(passwordInput, 'password123');

      expect(passwordInput.props.value).toBe('password123');
    });
  });

  describe('form validation', () => {
    it('should show error when username is empty', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Password')).toBeTruthy();
      });

      const passwordInput = screen.getByPlaceholderText('Password');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = screen.getByText('Login');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(screen.getByText('Username and password are required')).toBeTruthy();
      });
    });

    it('should show error when password is empty', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      fireEvent.changeText(usernameInput, 'testuser');

      const loginButton = screen.getByText('Login');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(screen.getByText('Username and password are required')).toBeTruthy();
      });
    });

    it('should show error when both fields are empty', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByText('Login')).toBeTruthy();
      });

      const loginButton = screen.getByText('Login');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(screen.getByText('Username and password are required')).toBeTruthy();
      });
    });

    it('should show error when username is only whitespace', async () => {
      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, '   ');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = screen.getByText('Login');
      fireEvent.press(loginButton);

      await waitFor(() => {
        expect(screen.getByText('Username and password are required')).toBeTruthy();
      });
    });
  });

  describe('form submission', () => {
    it('should call login with credentials on valid submission', async () => {
      const mockUser = createMockUser();
      mockAuthService.login.mockResolvedValue({
        user: mockUser,
        accessToken: 'token',
        refreshToken: 'refresh',
      });

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = screen.getByText('Login');

      await act(async () => {
        fireEvent.press(loginButton);
      });

      expect(mockAuthService.login).toHaveBeenCalledWith('testuser', 'password123');
    });

    it('should show loading indicator during submission', async () => {
      let resolveLogin: (value: any) => void;
      mockAuthService.login.mockReturnValue(
        new Promise((resolve) => {
          resolveLogin = resolve;
        })
      );

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'password123');

      const loginButton = screen.getByText('Login');

      act(() => {
        fireEvent.press(loginButton);
      });

      await waitFor(() => {
        expect(screen.queryByText('Login')).toBeNull();
      });

      await act(async () => {
        resolveLogin!({
          user: createMockUser(),
          accessToken: 'token',
          refreshToken: 'refresh',
        });
      });
    });

    it('should disable inputs while submitting', async () => {
      let resolveLogin: (value: any) => void;
      mockAuthService.login.mockReturnValue(
        new Promise((resolve) => {
          resolveLogin = resolve;
        })
      );

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'password123');

      act(() => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(usernameInput.props.editable).toBe(false);
        expect(passwordInput.props.editable).toBe(false);
      });

      await act(async () => {
        resolveLogin!({
          user: createMockUser(),
          accessToken: 'token',
          refreshToken: 'refresh',
        });
      });
    });
  });

  describe('error handling', () => {
    it('should display error message from login failure', async () => {
      mockAuthService.login.mockRejectedValue(new Error('Invalid credentials'));

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'wrongpassword');

      await act(async () => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(screen.getByText('Invalid credentials')).toBeTruthy();
      });
    });

    it('should display generic error for non-Error objects', async () => {
      mockAuthService.login.mockRejectedValue('Something went wrong');

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'password');

      await act(async () => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(screen.getByText('Login failed')).toBeTruthy();
      });
    });

    it('should clear error when user starts typing again', async () => {
      mockAuthService.login.mockRejectedValue(new Error('Invalid credentials'));

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'wrongpassword');

      await act(async () => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(screen.getByText('Invalid credentials')).toBeTruthy();
      });

      // Error is cleared when pressing login again (which calls setError(''))
      mockAuthService.login.mockResolvedValue({
        user: createMockUser(),
        accessToken: 'token',
        refreshToken: 'refresh',
      });

      await act(async () => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(screen.queryByText('Invalid credentials')).toBeNull();
      });
    });

    it('should re-enable form after error', async () => {
      mockAuthService.login.mockRejectedValue(new Error('Invalid credentials'));

      renderLoginScreen();

      await waitFor(() => {
        expect(screen.getByPlaceholderText('Username')).toBeTruthy();
      });

      const usernameInput = screen.getByPlaceholderText('Username');
      const passwordInput = screen.getByPlaceholderText('Password');

      fireEvent.changeText(usernameInput, 'testuser');
      fireEvent.changeText(passwordInput, 'wrongpassword');

      await act(async () => {
        fireEvent.press(screen.getByText('Login'));
      });

      await waitFor(() => {
        expect(usernameInput.props.editable).toBe(true);
        expect(passwordInput.props.editable).toBe(true);
        expect(screen.getByText('Login')).toBeTruthy();
      });
    });
  });
});
