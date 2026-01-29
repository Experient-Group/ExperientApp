import { StyleSheet, Text, View } from "react-native";
import AuthButton from "../components/AuthButton";
import { useAuth } from "../context/AuthContext";
const HomeScreen: React.FC = () => {
  const { user, signOut } = useAuth();
  //   console.log(user?.displayName);
  return (
    <View style={{ ...styles.container, alignItems: "center" }}>
      <Text style={styles.title}>Home Screen</Text>

      {user && <Text>User: {user?.displayName}</Text>}
      <AuthButton
        title="Logout"
        onPress={signOut}
        textStyle={{ color: "blue" }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: { textAlign: "center", fontSize: 30, marginBottom: "10%" },
});

export default HomeScreen;
