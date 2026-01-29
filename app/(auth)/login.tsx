import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

import AuthButton from "../components/AuthButton";
import { useAuth } from "../context/AuthContext";
import simulateLogin from "../utils/apis/simulateAuthApi";
import errorMessageUtil from "../utils/errors/errorMessageUtil";

type ErrorMessages = {
  username?: string;
  password?: string;
};

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ErrorMessages>({});

  const { signIn } = useAuth();

  //for populating error fields
  const validateOnSubmit = (): ErrorMessages => {
    const error: ErrorMessages = {};

    if (!username.trim()) {
      error.username = "Username cannot be empty.";
    }
    if (!password.trim()) {
      error.password = "Password cannot be empty.";
    }

    return error;
  };

  const handleLoginButton = async () => {
    if (isLoading) {
      return;
    }

    const currentErrors = validateOnSubmit();
    setErrors(currentErrors);

    if (currentErrors.username || currentErrors.password) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await simulateLogin({ username, password });
      await signIn(response.user, response.accessToken, response.refreshToken);
    } catch (e: unknown) {
      console.log("Login Error:", errorMessageUtil(e));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>Login Screen</Text>
      <>
        <Text style={styles.inputLabel}>Username</Text>
        <TextInput
          style={{
            ...styles.input,
            borderColor: errors.username ? "red" : "gray",
          }}
          placeholder="testemail@email.com"
          autoCapitalize="none"
          autoCorrect={false}
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            setErrors((prev) => ({
              ...prev,
              username: undefined,
            }));
          }}
        />
        {errors.username && (
          <Text style={styles.errorText}>{errors.username}</Text>
        )}

        <Text style={styles.inputLabel}>Password</Text>
        <TextInput
          style={[
            styles.input,
            errors.password ? styles.inputErrorBorder : null,
          ]}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            setErrors((prev) => ({
              ...prev,
              password: undefined,
            }));
          }}
        />
        {errors.password && (
          <Text style={styles.errorText}>{errors.password}</Text>
        )}

        <AuthButton
          title="Login"
          onPress={handleLoginButton}
          isLoading={isLoading}
        />
      </>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 10,
  },
  title: { textAlign: "center", fontSize: 30, marginBottom: "10%" },
  inputLabel: { fontSize: 16, marginTop: "5%", marginBottom: "1%" },
  input: {
    borderWidth: 1,
    borderRadius: 5,
    height: 50,
    paddingHorizontal: 10,
  },
  inputErrorBorder: {
    borderColor: "red",
  },
  errorText: {
    marginTop: "1%",
    color: "red",
    fontSize: 16,
  },
});

export default LoginScreen;
