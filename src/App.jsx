import AuthPage from './components/AuthPage.jsx';
import Button from './components/Button.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import Home from './components/Home.jsx';
import { useAuth } from './hooks/useAuth.js';
import { useChats } from './hooks/useChats.js';
import { supabase } from './lib/supabase.js';

const logOut = () => supabase.auth.signOut({ scope: 'local' });

function Header({ children }) {
  return (
    <header className="mb-3 flex items-center justify-between">
      <h1 className="text-3xl font-black text-green-500">Hablamos</h1>
      <div className="flex gap-2">{children}</div>
    </header>
  );
}

function Chats() {
  const { chats, activeChat, loading, busy, error, start, send, retry, open, close, remove } = useChats();

  return (
    <>
      <Header>
        {activeChat && <Button onClick={close}>Menu</Button>}
        <Button color="gray" onClick={logOut}>Log out</Button>
      </Header>
      {activeChat ? (
        <ChatWindow chat={activeChat} busy={busy} error={error} onSend={send} onRetry={retry} />
      ) : (
        <>
          {loading && <p className="text-gray-500">Loading your chats...</p>}
          {error && <p role="alert" className="text-red-600">{error}</p>}
          <Home chats={chats} busy={busy || loading} onStart={start} onOpen={open} onDelete={remove} />
        </>
      )}
    </>
  );
}

export default function App() {
  const { user, loading, recovering, finishRecovery } = useAuth();

  return (
    <main className="mx-auto flex h-dvh max-w-2xl flex-col p-3 text-gray-700">
      {user && !recovering ? (
        <Chats key={user.id} />
      ) : (
        <>
          <Header />
          {loading ? <p>Loading...</p> : <AuthPage recovering={recovering} onRecovered={finishRecovery} />}
        </>
      )}
    </main>
  );
}
