import React, { useContext, useState } from 'react'
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native'
import { AuthContext } from '../context/AuthContext'
import { login } from '../services/authService'
import { colors } from '../theme/colors'

export default function LoginScreen() {
    const { signIn } = useContext(AuthContext)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async () => {
        try {
            const res: any = await login(username, password)
            signIn(res.accessToken, res.refreshToken)
        } catch {
            Alert.alert('Login Failed', 'Please enter valid credentials.')
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Experient</Text>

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

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        marginBottom: 40,
        color: colors.primary,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: 14,
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    button: {
        backgroundColor: colors.accent,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
})
