// Supabase Configuration
const supabaseUrl = 'https://vqnvhakvtrhtwyqbmudk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxbnZoYWt2dHJodHd5cWJtdWRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5NjIyNjksImV4cCI6MjA4OTUzODI2OX0.uzCuezsnn8GPfSY0_DALdUXK-PHk3_A1-er5A_v19No';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
