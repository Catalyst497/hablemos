import { useEffect, useState } from 'react';
import { fetchReply } from '../lib/api.js';

const STORAGE_KEY = 'charla';

function loadChats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

/** Owns all chat data: saving, sending and deleting. */
export function useChats() {
  const [chats, setChats] = useState(loadChats);
  const [activeId, setActiveId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(chats)), [chats]);

  const setMessages = (id, messages) =>
    setChats((all) => all.map((chat) => (chat.id === id ? { ...chat, messages } : chat)));

  /** Sends `messages` to the tutor. Returns false if it failed. */
  async function requestReply(chat, messages) {
    setBusy(true);
    setError('');
    setMessages(chat.id, messages);
    try {
      const { reply, translation, corrections } = await fetchReply(chat.scenario, messages);
      const checked = messages.at(-1)?.role === 'user';
      setMessages(chat.id, [...messages, { role: 'assistant', content: reply, translation, corrections, checked }]);
      return true;
    } catch (err) {
      setMessages(chat.id, chat.messages); // roll back the unsent message
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  const activeChat = chats.find((chat) => chat.id === activeId);

  return {
    chats,
    activeChat,
    busy,
    error,
    start({ title, scenario }) {
      if (busy) return;
      const chat = { id: Date.now(), title, scenario, messages: [] };
      setChats((all) => [chat, ...all]);
      setActiveId(chat.id);
      requestReply(chat, []);
    },
    send: (text) => requestReply(activeChat, [...activeChat.messages, { role: 'user', content: text }]),
    retry: () => requestReply(activeChat, activeChat.messages),
    open(id) {
      setError('');
      setActiveId(id);
    },
    close: () => setActiveId(null),
    remove: (id) => setChats((all) => all.filter((chat) => chat.id !== id)),
  };
}
