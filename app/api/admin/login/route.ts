import { NextResponse } from "next/server";

import { ADMIN_SESSION_COOKIE, createAdminSessionToken } from "@/lib/auth";
import { getAdminPassword } from "@/lib/config";
import { buildExternalUrl, isSecureRequest } from "@/lib/request-url";
import { adminLoginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = adminLoginSchema.safeParse({
    password: String(formData.get("password") ?? ""),
  });
  const loginUrl = buildExternalUrl(request, "/admin/login");

  if (!parsed.success || parsed.data.password !== getAdminPassword()) {
    loginUrl.searchParams.set("error", "invalid-password");
    return NextResponse.redirect(loginUrl, { status: 303 });
  }

  const response = NextResponse.redirect(buildExternalUrl(request, "/admin"), {
    status: 303,
  });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: createAdminSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });

  return response;
}
