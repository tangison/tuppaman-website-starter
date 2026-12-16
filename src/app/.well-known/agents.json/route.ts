import { NextResponse } from "next/server";
import { buildAgentsManifest, getCanonicalBaseUrl } from "@/lib/machineReadable";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  return NextResponse.json(buildAgentsManifest(baseUrl), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
