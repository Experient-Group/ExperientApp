import { useState } from "react";
import {
    Button,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useAuth } from "@/core/auth/AuthProvider";
import { login } from "../../core/auth/LoginService";

export default function Login() {

    const auth = useAuth();

    const { signIn } = auth;

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const response = await login(username, password);
            await signIn(response.accessToken);
        } catch {
            alert("Login failed");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <TextInput
                placeholder="Username"
                style={styles.input}
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                placeholder="Password"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <Button title="Login" onPress={handleLogin} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 24 },
    title: { fontSize: 28, marginBottom: 24 },
    input: {
        borderWidth: 1,
        padding: 12,
        marginBottom: 16,
        borderRadius: 6,
    },
});
