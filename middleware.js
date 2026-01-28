import { NextResponse } from "next/server"

export function middleware(request) {
  const { pathname } = request.nextUrl
  const user = request.cookies.get("user")?.value

  // ✅ Allow access to signin page
  if (pathname === "/auth/signin") {
    return NextResponse.next()
  }

  // ❌ Not logged in → redirect to signin
  if (!user) {
    return NextResponse.redirect(
      new URL("/auth/signin", request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}