import { useAuth } from "@/core/auth/AuthProvider";
import { Button, Text, View } from "react-native";

export default function Home() {

    const auth = useAuth()

    return (
        <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
            <Text style={{ fontSize: 24, marginBottom: 20 }}>
                Home Screen
            </Text>

            <Button title="Logout" onPress={auth.signOut} />
        </View>
    );
}
