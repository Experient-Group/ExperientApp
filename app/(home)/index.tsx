import { useAuth } from "@/core/auth/AuthProvider";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Home() {
  const auth = useAuth();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 54, marginBottom: 350 }}>Home Screen</Text>

      <Button icon="activity" mode="contained" onPress={() => auth.signOut}>
        Log Out
      </Button>
    </View>
  );
}
