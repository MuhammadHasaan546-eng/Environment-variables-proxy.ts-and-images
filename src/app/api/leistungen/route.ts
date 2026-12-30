import { LEISTUNGEN } from "@/lib/leistungen";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ items: LEISTUNGEN });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Request body must be an object" },
      { status: 400 }
    );
  }

  const { title, summary, priceEur } = body as Record<string, unknown>;
  const errors: string[] = [];
 
  if (typeof title !== "string" || title.trim().length < 2) {
    errors.push("title must be a string with at least 2 characters");
  }
  if (typeof summary !== "string" || summary.trim().length < 5) {
    errors.push("summary must be a string with at least 5 characters");
  }
  if (typeof priceEur !== "number" || !Number.isFinite(priceEur) || priceEur <= 0) {
    errors.push("priceEur must be a positive number");
  }

  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  return NextResponse.json(
    {
      valid: true,
      received: {
        title: (title as string).trim(),
        summary: (summary as string).trim(),
        priceEur,
      },
    },
    { status: 201 }
  );
}