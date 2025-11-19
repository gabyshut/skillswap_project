import { AuthProvider } from './app/providers/auth/authProvider';
import { AppRouter } from './app/providers/router/AppRouter';

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
