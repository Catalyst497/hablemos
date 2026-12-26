import { askTutor } from '../../server/tutor.js';

export default async (request) => {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const { APP_PASSWORD } = process.env;
  if (APP_PASSWORD && request.headers.get('x-app-password') !== APP_PASSWORD) {
    return Response.json({ error: 'Wrong password' }, { status: 401 });
  }

  try {
    const { scenario, messages } = await request.json();
    return Response.json(await askTutor(scenario, messages));
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'The tutor could not reply. Try again.' }, { status: 502 });
  }
};

export const config = { path: '/api/chat' };