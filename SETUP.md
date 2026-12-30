# Adding accounts to Hablamos

1. Copy these files over the same paths in your repo (new folders included).
2. Run `npm install -E @supabase/supabase-js`, then commit `package.json` and the lock file.
3. Create a Supabase project. In **SQL Editor**, run `supabase/schema.sql`.
4. **Authentication > URL Configuration:** set Site URL to your Netlify URL, and add
   that URL and `http://localhost:5173` to Redirect URLs.
5. Keep **Confirm email** on. The invite list depends on it.
6. **Authentication > Emails > SMTP Settings:** add a custom SMTP provider (e.g. Brevo).
   Without it, emails only reach members of your Supabase team.
7. Add these to `.env` and to Netlify's environment variables, then redeploy:

       VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
       VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
       ALLOWED_EMAILS=you@example.com,friend@example.com

   Keep your OpenAI variables. Delete `APP_PASSWORD`.
   Never put a Supabase secret or service_role key in a `VITE_` variable.

## Test
Sign up, confirm, log in, send a message, then log in on another device.
Also try an email that is not in `ALLOWED_EMAILS`: the tutor should refuse it.
