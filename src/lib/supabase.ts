import { createClient } from '@supabase/supabase-js';

// These are placeholders for future Supabase integration
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Mock hooks to be replaced with real Supabase hooks later
export const useAuth = () => {
  return {
    user: { id: 'user-1', email: 'attorney@horizon.legal' },
    isLoading: false,
    signOut: async () => console.log('Sign out clicked'),
  };
};
