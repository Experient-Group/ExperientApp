import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/constants/Constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAsyncStorage = () => {
  const setStringValue = async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value)
    } catch (e) { }
  }

  const getStringValue = async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (e) {
      return '';
    }
  };

  const removeItems = async (keys: string[]) => {
    //const keys = ['@MyApp_USER_1', '@MyApp_USER_2']
    try {
      await AsyncStorage.multiRemove(keys)
    } catch (e) {
      console.error('Error removing stored items', e);
    }

    console.log('Done')
  }

  const deleteSession = async () => {
    const keys = [ACCESS_TOKEN, REFRESH_TOKEN];
    await removeItems(keys);
  }

  return {
    set: setStringValue,
    get: getStringValue,
    deleteSession
  }
}

