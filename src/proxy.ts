import { NextRequest, NextResponse } from "next/server";

export default function proxy(req: NextRequest) {
  // For now, just pass through all requests
  // You can add auth checks here later if needed
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
