import { NextResponse } from "next/server";

const SESSION_TIMEOUT = 30_000;
const sessions = new Map<string, number>();

function pruneSessions() {
  const now = Date.now();
  for (const [id, lastSeen] of sessions.entries()) {
    if (now - lastSeen > SESSION_TIMEOUT) {
      sessions.delete(id);
    }
  }
}

export const runtime = "nodejs";

export async function GET() {
  pruneSessions();
  return NextResponse.json({ count: sessions.size });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { id } = body as { id?: string };

  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Missing session id" }, { status: 400 });
  }

  sessions.set(id, Date.now());
  pruneSessions();

  return NextResponse.json({ count: sessions.size, id });
}
