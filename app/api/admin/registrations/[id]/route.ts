import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth";
import { DELETE_REGISTRATION_CONFIRMATION } from "@/lib/admin-actions";
import {
  ensureDatabaseIndexes,
  getSurveyResponsesCollection,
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
      { error: "Invalid response id." },
      { status: 400 }
    );
  }

  await ensureDatabaseIndexes();
  const responses = await getSurveyResponsesCollection();
  const result = await responses.deleteOne({
    _id: new ObjectId(id),
  });

  if (!result.deletedCount) {
    return NextResponse.json(
      { error: "Response not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    ok: true,
    deletedResponseId: id,
  });
}
