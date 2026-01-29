import { Redirect, Stack } from "expo-router";
import { ActivityIndicator } from "react-native";
import { AuthProvider, useAuth } from "./context/AuthContext";

const AuthChecker = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <ActivityIndicator size={"large"} />;
  }
  return isAuthenticated ? (
    <Redirect href="/(app)/home" />
  ) : (
    <Redirect href="/(auth)/login" />
  );
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(app)" />
      </Stack>
      <AuthChecker />
    </AuthProvider>
  );
}
