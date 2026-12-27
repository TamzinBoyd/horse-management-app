
import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  isFirebaseConfigured,
  auth,
  googleProvider,
} from './firebase';
import { HomePage } from './pages/HomePage';
import { ActivityPage } from './pages/ActivityPage';

function AuthGate() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  async function handleSignIn() {
    if (!auth) return;

    setError('');

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    }
  }

  async function handleSignOut() {
    if (!auth) return;

    try {
      await signOut(auth);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-out failed.');
    }
  }

  if (loading) {
    return <div className="card">Checking sign-in...</div>;
  }

  if (!user) {
    return (
      <div className="card">
        <h2>Horse Management</h2>
        <p>Please sign in with your Google account to continue.</p>

        <button onClick={handleSignIn}>
          Sign in with Google
        </button>

        {error && <p role="alert">{error}</p>}
      </div>
    );
  }

  return (
    <>
      <div className="card">
        <p>
          Signed in as: <strong>{user.email}</strong>
  console.log({user.uid})

        </p>
        <button onClick={handleSignOut}>
          Sign out
        </button>
      </div>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/activity/:id" element={<ActivityPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <main className="container">
        {isFirebaseConfigured ? (
          <AuthGate />
        ) : (
          <div className="card">
            <h2>Firebase is not configured</h2>
            <p>
              Copy .env.example to .env, fill in your Firebase
              web app settings, then restart the dev server.
            </p>
          </div>
        )}
      </main>
    </HashRouter>
  );
}
