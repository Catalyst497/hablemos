/** Returns null if the request may use the tutor, otherwise { status, error }. */
export async function checkUser(authorization) {
  const { VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, ALLOWED_EMAILS = '' } = process.env;

  const response = await fetch(`${VITE_SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: VITE_SUPABASE_PUBLISHABLE_KEY, Authorization: authorization ?? '' },
  });
  if (!response.ok) return { status: 401, error: 'Please log in again.' };

  const { email } = await response.json();
  const allowed = ALLOWED_EMAILS.toLowerCase().split(',').map((item) => item.trim());
  if (!allowed.includes(email?.toLowerCase())) {
    return { status: 403, error: 'This account has not been invited yet.' };
  }
  return null;
}
