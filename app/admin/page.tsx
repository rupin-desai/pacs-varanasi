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
import { getSurveyDashboardData } from "@/lib/survey";

export default async function AdminPage() {
  await requireAdminSession();
  const data = await getSurveyDashboardData();
  const columnCount = data.questions.length + 2;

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
                  SARD-ILD Post Meeting Survey
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-[color:var(--color-muted-ink)] md:text-base">
                  Survey responses captured from the public form.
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
            <CardTitle>Total Responses</CardTitle>
            <CardDescription>
              Current count of submitted survey responses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-semibold text-[color:var(--color-primary)]">
              {data.totalResponses}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-[color:var(--color-border-strong)] bg-white/95 shadow-lg shadow-blue-950/5">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1.5">
              <CardTitle>Responses</CardTitle>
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
                    {data.questions.map((question) => (
                      <TableHead key={question.key} className="min-w-[12rem]">
                        {question.title}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.responses.length ? (
                    data.responses.map((response) => (
                      <TableRow key={response.id}>
                        <TableCell className="whitespace-nowrap">
                          {format(response.createdAt, "dd MMM yyyy, hh:mm a")}
                        </TableCell>
                        <TableCell className="font-medium">
                          {response.fullName}
                        </TableCell>
                        {data.questions.map((question) => (
                          <TableCell key={question.key} className="align-top text-sm">
                            {response.answers[question.key] || "-"}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell className="text-muted-foreground" colSpan={columnCount}>
                        No survey responses have been submitted yet.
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
