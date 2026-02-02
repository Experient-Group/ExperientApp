import { AuthProvider } from './app/src/context/AuthContext';
import AppNavigator from './app/src/navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
