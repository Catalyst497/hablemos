import { supabase } from './supabase.js';

export async function fetchReply(scenario, messages) {
  // The API expects the conversation to open with a user turn.
  const history = messages.map(({ role, content }) => ({ role, content }));
  if (history[0]?.role !== 'user') history.unshift({ role: 'user', content: '[start]' });

  const { data: auth } = await supabase.auth.getSession();

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${auth.session?.access_token ?? ''}`,
    },
    body: JSON.stringify({ scenario, messages: history }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}
