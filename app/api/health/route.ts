import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "remoka-web",
    timestamp: new Date().toISOString(),
    integrations: {
      firebase: Boolean(process.env.FIREBASE_PROJECT_ID),
      robloxOAuth: Boolean(process.env.ROBLOX_CLIENT_ID && process.env.ROBLOX_CLIENT_SECRET),
      presenceTracking: "not-configured",
    },
  });
}
