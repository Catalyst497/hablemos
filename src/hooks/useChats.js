import { useEffect, useRef, useState } from 'react';
import { fetchReply } from '../lib/api.js';
import { supabase } from '../lib/supabase.js';

const LEGACY_KEY = 'charla';
const table = () => supabase.from('chats');
const toRow = ({ id, title, scenario, messages }) => ({ id, title, scenario, messages });

/** Moves chats saved in this browser before accounts existed into the account. */
async function importLegacyChats() {
  let old = [];
  try {
    old = JSON.parse(localStorage.getItem(LEGACY_KEY)) ?? [];
  } catch {
    return;
  }
  if (!old.length) return;
  const { error } = await table().upsert(old.map(toRow), { onConflict: 'user_id,id', ignoreDuplicates: true });
  if (!error) localStorage.removeItem(LEGACY_KEY);
}

/** Owns all chat data: loading, saving, sending and deleting. */
export function useChats() {
  const [chats, setChats] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const deleted = useRef(new Set());

  useEffect(() => {
    async function load() {
      await importLegacyChats();
      const { data, error: failure } = await table().select('id, title, scenario, messages').order('id', { ascending: false });
      if (failure) setError('Could not load your chats. Refresh to try again.');
      else setChats(data);
      setLoading(false);
    }
    load();
  }, []);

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
      const next = [...messages, { role: 'assistant', content: reply, translation, corrections, checked }];
      setMessages(chat.id, next);
      if (!deleted.current.has(chat.id)) {
        const { error: failure } = await table().upsert(toRow({ ...chat, messages: next }), { onConflict: 'user_id,id' });
        if (failure) setError('Reply received, but it could not be saved.');
      }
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
    loading,
    busy,
    error,
    start({ title, scenario }) {
      if (busy || loading) return;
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
    async remove(id) {
      deleted.current.add(id);
      const { error: failure } = await table().delete().eq('id', id);
      if (failure) {
        deleted.current.delete(id);
        setError('Could not delete that chat.');
      } else setChats((all) => all.filter((chat) => chat.id !== id));
    },
  };
}
