import { AuthProvider, useAuth } from "@/core/auth/AuthProvider";

import { Stack } from "expo-router";

function RootNavigator() {
  const { state } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {state.status === "authenticated" ? (
        <Stack.Screen name="(app)" />
      ) : (
        <Stack.Screen name="(login)" />
      )}
    </Stack>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
