# Supabase Setup

1. Create a Supabase project.
2. Run SQL from `supabase/schema.sql` in SQL Editor.
3. Open `js/config.js` and set:

```js
window.SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
window.SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

4. In Supabase Auth settings:
- Disable email confirmation if you want automatic login right after registration.
- Keep password auth enabled.
- If email confirmation remains enabled, users must confirm the email before first login.

5. Start locally:

```bash
npm start
```

6. Open `http://localhost:8000`.

## Security Notes
- Passwords are never stored in this project code.
- Authentication is delegated to Supabase Auth.
- RLS policies in `supabase/schema.sql` restrict profile/game result writes to the owner.
