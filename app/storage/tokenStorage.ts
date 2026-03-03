import Storage from 'expo-native-storage';

const ACCESS = 'accessToken'
const REFRESH = 'refreshToken'

export function saveCookies(accessToken: string, refreshToken: string) {
   Storage.setItem(ACCESS, accessToken);
   Storage.setItem(REFRESH, refreshToken);
   
}

export async function getCookies() {
  const keys = [ACCESS, REFRESH];
  const values = await Storage.multiGet(keys);
  return {
    accessToken: values,
    refreshToken: values,
  }
}

export async function kill() {
  Storage.removeItem(ACCESS);
  Storage.removeItem(REFRESH);
}

