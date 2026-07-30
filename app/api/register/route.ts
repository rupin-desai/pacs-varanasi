import { NextResponse } from "next/server";
import { ZodError } from "zod";

import { createRegistration } from "@/lib/registrations";
import { formatZodError } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await createRegistration(body);

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: formatZodError(error) },
        { status: 400 }
      );
    }

    // Anything else is a server/database problem: log it, but never leak the
    // internal message (connection strings, hostnames) to the browser.
    console.error("Registration failed", error);

    return NextResponse.json(
      { error: "We could not save your registration right now. Please try again." },
      { status: 500 }
    );
  }
}
