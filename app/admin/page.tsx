import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireAdminSession } from "@/lib/auth";
import { EVENT_TITLE } from "@/lib/registration-data";
import { getRegistrationDashboardData } from "@/lib/registrations";

export default async function AdminPage() {
  await requireAdminSession();
  const data = await getRegistrationDashboardData();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(17,79,187,0.14),transparent_32%),linear-gradient(180deg,#f3f8ff_0%,#ffffff_100%)] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-[95rem] space-y-6">
        <div className="rounded-[2rem] border border-[color:var(--color-border-strong)] bg-[radial-gradient(circle_at_top_left,rgba(17,79,187,0.12),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.98),rgba(241,247,255,0.92))] p-6 shadow-xl shadow-blue-950/5 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[color:var(--color-accent-red)]">
                Admin Dashboard
              </p>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--color-primary)] md:text-4xl">
                  {EVENT_TITLE} — Varanasi
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-[color:var(--color-muted-ink)] md:text-base">
                  Registrations captured from the public form.
                </p>
              </div>
            </div>

            <form action="/api/admin/logout" method="post">
              <Button className="h-11 w-full sm:w-auto" type="submit" variant="outline">
                Log Out
              </Button>
            </form>
          </div>
        </div>

        <Card className="border border-[color:var(--color-border-strong)] bg-white/95 shadow-lg shadow-blue-950/5">
          <CardHeader>
            <CardTitle>Total Registrations</CardTitle>
            <CardDescription>
              Current count of submitted registrations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-semibold text-[color:var(--color-primary)]">
              {data.totalRegistrations}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-[color:var(--color-border-strong)] bg-white/95 shadow-lg shadow-blue-950/5">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1.5">
              <CardTitle>Registrations</CardTitle>
              <CardDescription>Newest submissions appear first.</CardDescription>
            </div>
            <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
              <form action="/api/admin/registrations/export" method="get">
                <Button className="h-10 w-full md:w-auto" type="submit" variant="outline">
                  Download Excel
                </Button>
              </form>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Submitted At</TableHead>
                    <TableHead className="whitespace-nowrap">Name</TableHead>
                    <TableHead className="whitespace-nowrap">Email Id</TableHead>
                    <TableHead className="whitespace-nowrap">Mobile</TableHead>
                    <TableHead className="whitespace-nowrap">Speciality</TableHead>
                    <TableHead className="whitespace-nowrap">State</TableHead>
                    <TableHead className="whitespace-nowrap">City</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.registrations.length ? (
                    data.registrations.map((registration) => (
                      <TableRow key={registration.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(registration.createdAt, "dd MMM yyyy, hh:mm a")}
                        </TableCell>
                        <TableCell className="font-medium">
                          {registration.fullName}
                        </TableCell>
                        <TableCell>{registration.email}</TableCell>
                        <TableCell className="whitespace-nowrap">
                          {registration.mobile}
                        </TableCell>
                        <TableCell>{registration.speciality}</TableCell>
                        <TableCell>{registration.state}</TableCell>
                        <TableCell>{registration.city || "-"}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell className="text-muted-foreground" colSpan={7}>
                        No registrations have been submitted yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
