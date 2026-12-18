import { createClient } from "@supabase/supabase-js";

/** Service-role client. SERVER ONLY: bypasses row-level security. Never import it from a client component. */
export function serviceClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
