import { useState } from 'react';
import { supabase } from '../lib/supabase.js';
import Button from './Button.jsx';

const VIEWS = {
  login: { title: '¡Hola! Welcome back', action: 'Log in' },
  signup: { title: 'Start speaking Spanish', action: 'Create account' },
  forgot: { title: 'Reset your password', action: 'Send reset link' },
  reset: { title: 'Choose a new password', action: 'Save password' },
};

const INPUT = 'w-full rounded-2xl border-2 border-gray-300 bg-gray-50 px-4 py-3 focus:border-sky-500 focus:outline-none';

export default function AuthPage({ recovering, onRecovered }) {
  const [chosen, setView] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const view = recovering ? 'reset' : chosen;

  function show(next) {
    setView(next);
    setPassword('');
    setNotice('');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setNotice('');
    setError('');
    const redirect = window.location.origin;
    const requests = {
      login: () => supabase.auth.signInWithPassword({ email, password }),
      signup: () => supabase.auth.signUp({ email, password, options: { emailRedirectTo: redirect } }),
      forgot: () => supabase.auth.resetPasswordForEmail(email, { redirectTo: redirect }),
      reset: () => supabase.auth.updateUser({ password }),
    };
    const { error: failure } = await requests[view]();
    setBusy(false);
    if (failure) return setError(failure.message);
    if (view === 'signup') setNotice('Check your email to confirm your account.');
    if (view === 'forgot') setNotice('If that account exists, a reset link is on its way.');
    if (view === 'reset') onRecovered();
  }

  return (
    <div className="flex flex-1 flex-col justify-center gap-4">
      <h2 className="text-center text-2xl font-black">{VIEWS[view].title}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {view !== 'reset' && (
          <input type="email" required autoComplete="email" aria-label="Email" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT} />
        )}
        {view !== 'forgot' && (
          <input type="password" required aria-label="Password"
            minLength={view === 'login' ? undefined : 8}
            autoComplete={view === 'login' ? 'current-password' : 'new-password'}
            placeholder={view === 'login' ? 'Password' : 'Password (8+ characters)'}
            value={password} onChange={(e) => setPassword(e.target.value)} className={INPUT} />
        )}
        {error && <p role="alert" className="text-red-600">{error}</p>}
        {notice && <p role="status" className="font-bold text-green-600">{notice}</p>}
        <Button type="submit" color="green" className="w-full py-3" disabled={busy}>
          {busy ? 'One moment...' : VIEWS[view].action}
        </Button>
      </form>
      {view === 'login' && (
        <>
          <Button color="gray" onClick={() => show('signup')}>Create an account</Button>
          <button type="button" className="font-bold text-sky-600" onClick={() => show('forgot')}>Forgot password?</button>
        </>
      )}
      {(view === 'signup' || view === 'forgot') && (
        <Button color="gray" onClick={() => show('login')}>Back to log in</Button>
      )}
    </div>
  );
}
