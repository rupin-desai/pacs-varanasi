import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/auth";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const sessionCookie = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;

  if (verifyAdminSessionToken(sessionCookie)) {
    redirect("/admin");
  }

  const params = (await searchParams) ?? {};
  const error = firstValue(params.error);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(17,79,187,0.16),transparent_34%),linear-gradient(180deg,#f4f9ff_0%,#eef4ff_55%,#ffffff_100%)] px-4 py-16">
      <Card className="w-full max-w-md border border-[color:var(--color-border-strong)] bg-white/95 shadow-2xl shadow-blue-950/10">
        <CardHeader className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-[color:var(--color-accent-red)]">
            Admin Access
          </p>
          <CardTitle className="text-3xl text-[color:var(--color-primary)]">
            Dashboard Login
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Sign in with the admin password to view registration data.
          </p>

          {error === "invalid-password" ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
              The admin password was incorrect.
            </div>
          ) : null}

          <form action="/api/admin/login" className="space-y-4" method="post">
            <div className="space-y-2">
              <label className="text-sm font-medium" htmlFor="password">
                Admin Password
              </label>
              <Input id="password" name="password" type="password" />
            </div>
            <Button className="h-11 w-full" type="submit">
              Open Dashboard
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
