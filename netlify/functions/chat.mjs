import { checkUser } from '../../server/auth.js';
import { askTutor } from '../../server/tutor.js';

export default async (request) => {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const denied = await checkUser(request.headers.get('authorization'));
    if (denied) return Response.json({ error: denied.error }, { status: denied.status });

    const { scenario, messages } = await request.json();
    return Response.json(await askTutor(scenario, messages));
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'The tutor could not reply. Try again.' }, { status: 502 });
  }
};

export const config = { path: '/api/chat' };
