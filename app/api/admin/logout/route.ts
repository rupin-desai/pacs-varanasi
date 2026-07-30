import { NextResponse } from "next/server";

import { ADMIN_SESSION_COOKIE } from "@/lib/auth";
import { buildExternalUrl, isSecureRequest } from "@/lib/request-url";

export async function POST(request: Request) {
  const response = NextResponse.redirect(buildExternalUrl(request, "/admin/login"), {
    status: 303,
  });

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    expires: new Date(0),
  });

  return response;
}
