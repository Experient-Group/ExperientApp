import AsyncStorage from '@react-native-async-storage/async-storage';
const ACCESS = 'accessToken'

export const removeCookie = async (): Promise<any> => {
  
  return await AsyncStorage.removeItem(ACCESS);
};

export const setCookie = async (value: string): Promise<any> => {
  // fire and forget
  return await AsyncStorage.setItem(ACCESS, value);
};

export const getCookie = async (): Promise< string | null> => {
  try {
    const res = await AsyncStorage.getItem(ACCESS);
    if (res != null) {
      
      return res;
    } else {
      return null; // No data found
    }
  } catch (e) {
    console.error('Error retrieving user data', e);
    return null;
  }
};

