import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth";
import { CLEAR_ALL_REGISTRATIONS_CONFIRMATION } from "@/lib/admin-actions";
import {
  ensureDatabaseIndexes,
  getRegistrationsCollection,
} from "@/lib/database";
import { buildExternalUrl } from "@/lib/request-url";

// Secret slug required in the URL to clear the data. Set via the
// ADMIN_CLEAR_SLUG environment variable (kept out of the codebase).
// When unset, the browser-triggered GET clear is disabled entirely.
const CLEAR_CONFIRM_SLUG = process.env.ADMIN_CLEAR_SLUG?.trim() ?? "";

async function clearAllRegistrations() {
  await ensureDatabaseIndexes();
  const registrations = await getRegistrationsCollection();
  const result = await registrations.deleteMany({});
  return result.deletedCount;
}

// Fast browser-triggered clear, gated by admin session + secret slug.
export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.redirect(buildExternalUrl(request, "/admin/login"), {
      status: 303,
    });
  }

  // Disabled unless a secret slug is configured in the environment.
  if (!CLEAR_CONFIRM_SLUG) {
    return NextResponse.json(
      { error: "Browser clear is disabled. Set ADMIN_CLEAR_SLUG to enable it." },
      { status: 403 }
    );
  }

  const confirm = new URL(request.url).searchParams.get("confirm")?.trim() ?? "";

  if (confirm !== CLEAR_CONFIRM_SLUG) {
    return NextResponse.json(
      { error: "Invalid or missing confirmation slug." },
      { status: 400 }
    );
  }

  const deletedRegistrations = await clearAllRegistrations();

  return NextResponse.json({
    ok: true,
    deletedRegistrations,
    message: `Cleared ${deletedRegistrations} registration(s).`,
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as
    | { confirmationText?: string }
    | null;
  const confirmationText = body?.confirmationText?.trim() ?? "";

  if (confirmationText !== CLEAR_ALL_REGISTRATIONS_CONFIRMATION) {
    return NextResponse.json(
      {
        error: `Type ${CLEAR_ALL_REGISTRATIONS_CONFIRMATION} to confirm this action.`,
      },
      { status: 400 }
    );
  }

  const deletedRegistrations = await clearAllRegistrations();

  return NextResponse.json({
    ok: true,
    deletedRegistrations,
  });
}
