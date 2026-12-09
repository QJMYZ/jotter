// Jotter settings. Fill in the two Supabase values from SETUP.md, step 1.
// These are safe to publish: the publishable key only allows what the database rules allow.
// Leave them empty to use Jotter without an account (everything stays on the device).
window.JOTTER_CONFIG = {
  supabaseUrl: '',      // e.g. 'https://abcdefghijklm.supabase.co'
  supabaseKey: '',      // your project's publishable (anon) key
  vapidPublicKey: 'BAGE7yk-vUFlosQVc9k1lI7aeNK7L5PNbiRBKyo9i2MTFAXhLJCLBYT9RAnGBs45t5QGywvLcXmkSH0w6ITbSzs'
};
