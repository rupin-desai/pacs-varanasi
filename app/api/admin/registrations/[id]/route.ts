import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth";
import { DELETE_REGISTRATION_CONFIRMATION } from "@/lib/admin-actions";
import {
  ensureDatabaseIndexes,
  getRegistrationsCollection,
} from "@/lib/database";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = (await request.json().catch(() => null)) as
    | { confirmationText?: string }
    | null;
  const confirmationText = body?.confirmationText?.trim() ?? "";

  if (confirmationText !== DELETE_REGISTRATION_CONFIRMATION) {
    return NextResponse.json(
      {
        error: `Type ${DELETE_REGISTRATION_CONFIRMATION} to confirm this action.`,
      },
      { status: 400 }
    );
  }

  if (!ObjectId.isValid(id)) {
    return NextResponse.json(
      { error: "Invalid registration id." },
      { status: 400 }
    );
  }

  await ensureDatabaseIndexes();
  const registrations = await getRegistrationsCollection();
  const result = await registrations.deleteOne({
    _id: new ObjectId(id),
  });

  if (!result.deletedCount) {
    return NextResponse.json(
      { error: "Registration not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    ok: true,
    deletedRegistrationId: id,
  });
}
