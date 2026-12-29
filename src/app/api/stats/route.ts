import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const expectedToken = process.env.MASTER_BRAIN_STATS_TOKEN;
  if (expectedToken) {
    const auth = request.headers.get("authorization") || "";
    if (auth !== `Bearer ${expectedToken}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.json({
    ok: true,
    stack: "nextjs-convex-vercel",
    convexConfigured: Boolean(process.env.NEXT_PUBLIC_CONVEX_URL),
    leadsCount: 0,
    bookingsCount: 0,
    timestamp: new Date().toISOString(),
  });
}
