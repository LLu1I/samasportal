// Supabase Configuration
const supabaseUrl = 'https://vqnvhakvtrhtwyqbmudk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwdm5oYWt2dHJodHd5cWJtdWRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzY2ODc0MDAsImV4cCI6MjA1MjI2MzQwMH0.0nO0RqrR1rDqO4gYZ9M0Y5u6sX2vT8hK9jL3pM1qR5s';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
