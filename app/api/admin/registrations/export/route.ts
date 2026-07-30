import { NextResponse } from "next/server";
import * as XLSX from "xlsx";

import { getAdminSession } from "@/lib/auth";
import { buildExternalUrl } from "@/lib/request-url";
import { getRegistrationDashboardData } from "@/lib/registrations";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.redirect(buildExternalUrl(request, "/admin/login"), {
      status: 303,
    });
  }

  const data = await getRegistrationDashboardData();
  const exportRows = data.registrations.map((registration) => ({
    "Submitted At": registration.createdAt,
    Name: registration.fullName,
    "Email Id": registration.email,
    Mobile: registration.mobile,
    Speciality: registration.speciality,
    State: registration.state,
    City: registration.city,
  }));

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.json_to_sheet(exportRows);

  XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

  const buffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "buffer",
  });

  return new NextResponse(buffer, {
    headers: {
      "Cache-Control": "no-store",
      "Content-Disposition": 'attachment; filename="registrations.xlsx"',
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
  });
}
