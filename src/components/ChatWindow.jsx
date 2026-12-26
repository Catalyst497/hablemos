import { useEffect, useRef } from 'react';
import Button from './Button.jsx';
import Composer from './Composer.jsx';
import Message from './Message.jsx';

export default function ChatWindow({ chat, busy, error, onSend, onRetry }) {
  const bottom = useRef(null);
  useEffect(() => {
    bottom.current?.scrollIntoView();
  }, [chat.messages, busy, error]);

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        {chat.messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}
        {busy && <p className="text-gray-500">Escribiendo...</p>}
        {error && <p role="alert" className="text-red-600">{error}</p>}
        {!busy && chat.messages.length === 0 && <Button onClick={onRetry}>Start again</Button>}
        <div ref={bottom} />
      </div>
      <Composer key={chat.id} busy={busy} onSend={onSend} />
    </>
  );
}
