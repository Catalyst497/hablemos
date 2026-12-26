const PASSWORD_KEY = 'charla-password';

export async function fetchReply(scenario, messages) {
  // The API expects the conversation to open with a user turn.
  const history = messages.map(({ role, content }) => ({ role, content }));
  if (history[0]?.role !== 'user') history.unshift({ role: 'user', content: '[start]' });

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-app-password': localStorage.getItem(PASSWORD_KEY) ?? '',
    },
    body: JSON.stringify({ scenario, messages: history }),
  });

  if (response.status === 401) {
    const password = window.prompt('App password');
    if (password) localStorage.setItem(PASSWORD_KEY, password);
    throw new Error('Password saved. Try again.');
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}
