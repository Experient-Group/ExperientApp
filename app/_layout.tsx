import { AuthProvider, useAuth } from "@/core/auth/AuthProvider";

import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

/**
 * Navigation boundary.
 *
 * This file should remain thin.
 * All business logic lives in domain layer.
 */
function RootNavigator() {
  const { state } = useAuth();

  if (state.status === "bootstrapping") {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
