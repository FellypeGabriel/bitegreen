import { createClient } from '@supabase/supabase-js'

// IMPORTANT:
// 1. Create a new project at https://supabase.com/dashboard.
// 2. Go to the "Project Settings" > "API" section.
// 3. Find your "Project URL" and "Project API Keys" (the public 'anon' key).
// 4. Create a new file named '.env.local' in the root of your project.
// 5. Add your credentials to the '.env.local' file like this:
//    NEXT_PUBLIC_SUPABASE_URL=YOUR_PROJECT_URL
//    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key are not defined. Please check your .env.local file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)