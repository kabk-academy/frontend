import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server"

export async function proxy(request: NextRequest) {
  const cookieStore = await cookies();

  if (!cookieStore.get("access_token")) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

}
 
export const config = {
  matcher: '/dashboard/:path*',
}