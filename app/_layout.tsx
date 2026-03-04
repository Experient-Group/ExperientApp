import { AuthContext, AuthProvider } from "@/core/auth/AuthProvider";
import { Stack } from "expo-router";
import { useContext } from "react";

function RootNavigator() {

  const context = useContext(AuthContext);

  console.log('CONTEXT >>>>', context)

  const userLoggedIn = context!.state.status === 'unauthenticated';

  console.log()

  return (

    <Stack screenOptions={{ headerShown: false }}>
      {userLoggedIn ? (
        <Stack.Screen name="(home)" />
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
