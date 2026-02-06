import { StyleSheet } from 'react-native';

import PageWrapper from '@/components/PageWrapper';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Button } from '@/components/buttons/Button';
import { useAuth } from '@/components/hooks/AuthContext';

const dailyAffirmations = [
  "You are a thoughtful and well liked individual.",
  "You look fantastic today!",
  "Everyone is so proud of you!"
];

const getAffirmation = () => {
  const randomInt = Math.floor(Math.random() * dailyAffirmations.length );
  return dailyAffirmations[randomInt];
}

export default function HomeScreen() {
  const {logout} = useAuth();

    const handleLogout = async () => {
    logout();
  };


  return (
    <PageWrapper>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Home</ThemedText>
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText>{getAffirmation()}</ThemedText>
      </ThemedView>
      <Button label="Logout" press={handleLogout} style={styles.logoutButton}/>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoutButton: {
    marginTop: 10
  }
});
