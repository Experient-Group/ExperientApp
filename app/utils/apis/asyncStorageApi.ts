import AsyncStorage from "@react-native-async-storage/async-storage";
import type { AuthToken } from "../../types/authTypes";

type StoredTokens = {
  accessToken: AuthToken;
  refreshToken: AuthToken;
};

//these are the keys the values are stored inside of in AsyncStorage, need them to access
const KEYS = {
  ACCESS_TOKEN: "ACCESS_TOKEN",
  REFRESH_TOKEN: "REFRESH_TOKEN",
};

//dont forget to pass the argument as a single object
export const asyncSetTokens = async (tokens: StoredTokens): Promise<void> => {
  await AsyncStorage.setItem(
    KEYS.ACCESS_TOKEN,
    JSON.stringify(tokens.accessToken),
  );
  await AsyncStorage.setItem(
    KEYS.REFRESH_TOKEN,
    JSON.stringify(tokens.refreshToken),
  );
};

export const asyncGetTokens = async (): Promise<StoredTokens | null> => {
  //try to keep these variable names below 20 chars...
  const asyncJSONAccessToken = await AsyncStorage.getItem(KEYS.ACCESS_TOKEN);
  const asyncJSONRefreshToken = await AsyncStorage.getItem(KEYS.REFRESH_TOKEN);

  //incase there isnt anything there
  if (!asyncJSONAccessToken || !asyncJSONRefreshToken) {
    return null;
  }

  const accessToken = JSON.parse(asyncJSONAccessToken) as AuthToken;
  const refreshToken = JSON.parse(asyncJSONRefreshToken) as AuthToken;

  //not authenticated if the accessToken is expired(10 minutes)
  if (Date.now() >= accessToken.tokenExpiration) {
    return null;
  }

  return { accessToken, refreshToken };
};

//gonna be for logout
export const asyncRemoveTokens = async (): Promise<void> => {
  await AsyncStorage.removeItem(KEYS.ACCESS_TOKEN);
  await AsyncStorage.removeItem(KEYS.REFRESH_TOKEN);
};
