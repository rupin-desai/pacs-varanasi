import { NextResponse } from "next/server";
import * as XLSX from "xlsx";

import { getAdminSession } from "@/lib/auth";
import { buildExternalUrl } from "@/lib/request-url";
import { getSurveyDashboardData } from "@/lib/survey";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.redirect(buildExternalUrl(request, "/admin/login"), {
      status: 303,
    });
  }

  const data = await getSurveyDashboardData();
  const exportRows = data.responses.map((response) => {
    const row: Record<string, string | Date> = {
      "Submitted At": response.createdAt,
      Name: response.fullName,
    };

    for (const question of data.questions) {
      row[question.title] = response.answers[question.key] ?? "";
    }

    return row;
  });

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(exportRows);

  XLSX.utils.book_append_sheet(workbook, worksheet, "Survey Responses");

  const buffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "buffer",
  });

  return new NextResponse(buffer, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition": 'attachment; filename="survey-responses.xlsx"',
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
  });
}
