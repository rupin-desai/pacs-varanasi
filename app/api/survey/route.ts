import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createSurveyResponse } from "@/lib/survey";
import { formatZodError } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await createSurveyResponse(body);

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: formatZodError(error) },
        { status: 400 }
      );
    }

    const message =
      error instanceof Error
        ? error.message
        : "We could not save your response right now.";

    return NextResponse.json({ error: message }, { status: 400 });
  }
}
