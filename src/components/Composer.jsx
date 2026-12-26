import { useState } from 'react';
import Button from './Button.jsx';

export default function Composer({ busy, onSend }) {
  const [text, setText] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const message = text.trim();
    if (!message || busy) return;
    setText('');
    if (!(await onSend(message))) setText(message); // give it back on failure
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 pt-2">
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={1000}
        aria-label="Your message"
        placeholder="Escribe en español..."
        className="min-w-0 flex-1 rounded-2xl border-2 border-gray-300 px-3 py-2"
      />
      <Button type="submit" color="green" disabled={busy}>Send</Button>
    </form>
  );
}
