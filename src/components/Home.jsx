import { MODES } from '../lib/modes.js';
import Button from './Button.jsx';
import ChatHistory from './ChatHistory.jsx';

export default function Home({ chats, busy, onStart, onOpen, onDelete }) {
  return (
    <div className="flex-1 space-y-6 overflow-y-auto">
      {MODES.map(({ heading, color, options }) => (
        <section key={heading}>
          <h2 className="mb-2 text-lg font-black">{heading}</h2>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <Button key={option.title} color={color} disabled={busy} onClick={() => onStart(option)}>
                {option.title}
              </Button>
            ))}
          </div>
        </section>
      ))}
      <ChatHistory chats={chats} onOpen={onOpen} onDelete={onDelete} />
    </div>
  );
}
