import Button from './Button.jsx';

export default function ChatHistory({ chats, onOpen, onDelete }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-black">Saved chats</h2>
      {chats.length === 0 && <p className="text-gray-500">No chats yet. Pick one above.</p>}
      <ul className="space-y-2">
        {chats.map((chat) => (
          <li key={chat.id} className="flex gap-2">
            <Button color="gray" className="flex-1 text-left" onClick={() => onOpen(chat.id)}>
              {chat.title}, {new Date(chat.id).toLocaleDateString()}
            </Button>
            <Button color="red" onClick={() => onDelete(chat.id)}>Delete</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
