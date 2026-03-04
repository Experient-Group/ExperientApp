
import { AuthContext } from "@/core/auth/AuthProvider";
import { useContext } from "react";
import { Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Home() {
    // const auth = useAuth();

    const context = useContext(AuthContext);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 54, marginBottom: 350 }}>Home Screen</Text>

            <Button mode="contained" onPress={() => context?.signIn} >
                Log Out
            </Button>
        </View >
    );
}
