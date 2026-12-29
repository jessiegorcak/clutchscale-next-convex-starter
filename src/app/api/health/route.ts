import { NextResponse } from "next/server";

export async function GET() {
  const convexConfigured = Boolean(process.env.NEXT_PUBLIC_CONVEX_URL);
  const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return NextResponse.json({
    ok: true,
    status: "healthy",
    stack: "nextjs-convex-vercel",
    database: convexConfigured ? "ready" : "unconfigured",
    auth: clerkConfigured ? "clerk" : "unconfigured",
    timestamp: new Date().toISOString(),
  });
}
