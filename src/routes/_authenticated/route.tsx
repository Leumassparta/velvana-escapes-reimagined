import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

// Signed-in area. The session lives in the browser, so this gate runs client-side only.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      throw redirect({ to: "/account", search: { redirect: location.href } });
    }
    return { user: data.user };
  },
  pendingComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-velvana-ivory">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-velvana-green border-t-transparent" />
    </div>
  ),
  component: () => <Outlet />,
});
