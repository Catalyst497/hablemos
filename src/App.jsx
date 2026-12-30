import Button from './components/Button.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import Home from './components/Home.jsx';
import { useChats } from './hooks/useChats.js';

export default function App() {
  const { chats, activeChat, busy, error, start, send, retry, open, close, remove } = useChats();

  return (
    <main className="mx-auto flex h-dvh max-w-2xl flex-col p-3 text-gray-700">
      <header className="mb-3 flex items-center justify-between">
        <h1 className="text-3xl font-black text-green-500">Hablamos</h1>
        {activeChat && <Button onClick={close}>Menu</Button>}
      </header>
      {activeChat ? (
        <ChatWindow chat={activeChat} busy={busy} error={error} onSend={send} onRetry={retry} />
      ) : (
        <Home chats={chats} busy={busy} onStart={start} onOpen={open} onDelete={remove} />
      )}
    </main>
  );
}
