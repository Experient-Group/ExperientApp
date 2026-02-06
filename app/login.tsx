import { StyleSheet, TextInput, View } from 'react-native';

import { Button } from '@/components/buttons/Button';
import { useAuth } from '@/components/hooks/AuthContext';
import PageWrapper from '@/components/PageWrapper';
import { colors, defaultFormBase } from '@/components/styles/styles';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useRef, useState } from 'react';

export default function LoginScreen() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const usernameInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);

  const handleSetUsername = (value: string) => {
    setUsername(value);
  }

  const handleSetPassword = (value: string) => {
    setPassword(value);
  }

  const handleSubmit = async () => {
    if (!username || !password) {
      alert('Both fields are required.');
      return;
    }

    // Blur on submit
    const currentField = usernameInputRef.current ?? passwordInputRef.current
    currentField && currentField.blur();

    login(username, password);
  };

  return (
    <PageWrapper>
      <ThemedView style={styles.titleContainer}>
        <View>
          <ThemedText type="title">Login</ThemedText>
          <ThemedText type="subtitle">Sign in to view your information</ThemedText>
        </View>
      </ThemedView>
      <ThemedView style={styles.fieldContainer}>
        <TextInput style={styles.input} value={username} onChangeText={handleSetUsername} placeholder='Username' />
        <TextInput style={styles.input} value={password} onChangeText={handleSetPassword} placeholder='Password' />
        <Button label="Login" press={handleSubmit}/>
      </ThemedView>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    ...defaultFormBase,
    borderColor: colors.border,
    borderWidth: 1,
    padding: 5,
    height: 44,
    marginVertical: 16,
    borderRadius: 4,
  },
  fieldContainer: {
    marginTop: 20
  }
});
