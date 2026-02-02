import { useContext } from 'react';
import { Button, View } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen() {
  const {logout} = useContext(AuthContext);

  return (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}
