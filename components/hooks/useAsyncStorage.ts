import AsyncStorage from '@react-native-async-storage/async-storage';

export const useAsyncStorage = () => {
  const setStringValue = async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem('key', value)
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

  return {
    set: setStringValue,
    get: getStringValue
  }
}

