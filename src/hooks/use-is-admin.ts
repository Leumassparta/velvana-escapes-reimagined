import { supabase } from "@/integrations/supabase/client";

/** UX check only: the database's access rules are what actually protect admin data. */
export async function checkIsAdmin(userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) {
    console.error("Admin check failed:", error.message);
    return false;
  }
  return Boolean(data);
}
