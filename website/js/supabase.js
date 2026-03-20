// Supabase Configuration
// Replace these values with your Supabase project credentials
const supabaseUrl = 'https://vqnvhakvtrhtwyqbmudk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwdm5oYWt2dHJodHd5cWJtdWRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzY2ODc0MDAsImV4cCI6MjA1MjI2MzQwMH0.dummY0N8IZLwpZ5OG6ZQw7ZqqXywzqVqK4z7lYpMJGQ';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
