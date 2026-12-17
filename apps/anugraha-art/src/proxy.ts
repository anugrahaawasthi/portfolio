import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  // Return 404 — not a redirect — so the route doesn't advertise it exists
  if (!req.auth) {
    return new NextResponse(null, { status: 404 });
  }
});

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
