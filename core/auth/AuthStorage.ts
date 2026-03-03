import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Storage key isolated in one location.
 * Prevents key drift across codebase.
 */
const ACCESS_TOKEN_KEY = "accessToken";

/**
 * authStorage is the only module allowed
 * to interact directly with AsyncStorage.
 */
export const authStorage = {
  async getToken(): Promise<string | null> {
    return AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  },

  async setToken(token: string): Promise<void> {
    await AsyncStorage.setItem(ACCESS_TOKEN_KEY, token);
  },

  async clearToken(): Promise<void> {
    await AsyncStorage.removeItem(ACCESS_TOKEN_KEY);
  },
};
