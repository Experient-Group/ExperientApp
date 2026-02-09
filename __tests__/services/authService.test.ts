import AsyncStorage from '@react-native-async-storage/async-storage';
import { login, logout, getStoredTokens, storeTokens } from '@/services/authService';

const mockAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage> & {
  __resetMockStorage: () => void;
  __getMockStorage: () => Record<string, string>;
  __setMockStorage: (data: Record<string, string>) => void;
};

describe('authService', () => {
  beforeEach(() => {
    mockAsyncStorage.__resetMockStorage();
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return user and tokens on successful login', async () => {
      const loginPromise = login('testuser', 'password123');
      jest.advanceTimersByTime(600);
      const result = await loginPromise;

      expect(result).toHaveProperty('user');
      expect(result).toHaveProperty('accessToken');
      expect(result).toHaveProperty('refreshToken');
      expect(result.user.username).toBe('VShah');
      expect(result.accessToken).toBe('abc123');
      expect(result.refreshToken).toBe('xyz789');
    });

    it('should store tokens and user in AsyncStorage', async () => {
      const loginPromise = login('testuser', 'password123');
      jest.advanceTimersByTime(600);
      await loginPromise;

      expect(AsyncStorage.multiSet).toHaveBeenCalledWith([
        ['accessToken', 'abc123'],
        ['refreshToken', 'xyz789'],
      ]);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        'user',
        expect.any(String)
      );
    });

    it('should throw error when username is empty', async () => {
      await expect(login('', 'password123')).rejects.toThrow(
        'Username and password are required'
      );
    });

    it('should throw error when password is empty', async () => {
      await expect(login('testuser', '')).rejects.toThrow(
        'Username and password are required'
      );
    });

    it('should throw error when username is only whitespace', async () => {
      await expect(login('   ', 'password123')).rejects.toThrow(
        'Username and password are required'
      );
    });

    it('should throw error when password is only whitespace', async () => {
      await expect(login('testuser', '   ')).rejects.toThrow(
        'Username and password are required'
      );
    });

    it('should throw error when both fields are empty', async () => {
      await expect(login('', '')).rejects.toThrow(
        'Username and password are required'
      );
    });
  });

  describe('logout', () => {
    it('should clear all stored auth data from AsyncStorage', async () => {
      await logout();

      expect(AsyncStorage.multiRemove).toHaveBeenCalledWith([
        'accessToken',
        'refreshToken',
        'user',
      ]);
    });
  });

  describe('getStoredTokens', () => {
    it('should return stored tokens and user when all data exists', async () => {
      const mockUser = { username: 'testuser', displayName: 'Test User' };
      mockAsyncStorage.__setMockStorage({
        accessToken: 'stored-access-token',
        refreshToken: 'stored-refresh-token',
        user: JSON.stringify(mockUser),
      });

      const result = await getStoredTokens();

      expect(result.accessToken).toBe('stored-access-token');
      expect(result.refreshToken).toBe('stored-refresh-token');
      expect(result.user).toEqual(mockUser);
    });

    it('should return null values when no data is stored', async () => {
      const result = await getStoredTokens();

      expect(result.accessToken).toBeNull();
      expect(result.refreshToken).toBeNull();
      expect(result.user).toBeNull();
    });

    it('should return null for user when JSON is malformed', async () => {
      mockAsyncStorage.__setMockStorage({
        accessToken: 'token',
        refreshToken: 'refresh',
        user: 'not-valid-json{',
      });

      const result = await getStoredTokens();

      expect(result.accessToken).toBe('token');
      expect(result.refreshToken).toBe('refresh');
      expect(result.user).toBeNull();
    });

    it('should return null for user when user data is not stored', async () => {
      mockAsyncStorage.__setMockStorage({
        accessToken: 'token',
        refreshToken: 'refresh',
      });

      const result = await getStoredTokens();

      expect(result.accessToken).toBe('token');
      expect(result.refreshToken).toBe('refresh');
      expect(result.user).toBeNull();
    });
  });

  describe('storeTokens', () => {
    it('should store access and refresh tokens', async () => {
      await storeTokens('new-access-token', 'new-refresh-token');

      expect(AsyncStorage.multiSet).toHaveBeenCalledWith([
        ['accessToken', 'new-access-token'],
        ['refreshToken', 'new-refresh-token'],
      ]);
    });
  });
});
