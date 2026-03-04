
import AsyncStorage from '@react-native-async-storage/async-storage';
const ACCESS = 'RN123';

/**
 * STORAGE METHOD
 * MMKV is synchronous, so no async/await needed
 */
export const setCookie = async (value: string): Promise<void> => {

  await AsyncStorage.setItem(ACCESS, value);
};

/**
 * RETRIEVAL METHOD
 */
export const getCookie = async (): Promise<string | null> => {
  const value = await AsyncStorage.getItem(ACCESS);
  return value ?? null;
};

/**
 * DELETE METHOD
 */
export const removeCookie = async (): Promise<void> => {
  await AsyncStorage.removeItem(ACCESS);
};
