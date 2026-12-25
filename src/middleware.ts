import { NextResponse, type NextRequest } from "next/server";

const DEFAULT_CLIENT_HOSTS = ["siraju.axevour.com"];
const DEFAULT_RECRUITER_HOSTS = [
  "sirajudeen.axevour.com",
  "sirajudeen.exevour.com",
];

function parseHosts(value: string | undefined, fallback: string[]): string[] {
  if (!value) return fallback;
  return value
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function getHostname(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-host");
  const raw = forwarded ?? request.headers.get("host") ?? "";
  return raw.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function middleware(request: NextRequest) {
  const hostname = getHostname(request);
  const { pathname } = request.nextUrl;

  const clientHosts = parseHosts(
    process.env.CLIENT_HOSTS ?? process.env.NEXT_PUBLIC_CLIENT_HOSTS,
    DEFAULT_CLIENT_HOSTS
  );
  const recruiterHosts = parseHosts(
    process.env.RECRUITER_HOSTS ?? process.env.NEXT_PUBLIC_RECRUITER_HOSTS,
    DEFAULT_RECRUITER_HOSTS
  );

  const isClientHost = clientHosts.includes(hostname);
  const isRecruiterHost = recruiterHosts.includes(hostname);
  const isRecruiterPath =
    pathname === "/recruiter" || pathname.startsWith("/recruiter/");

  // Recruiter domain: always serve the ditto recruiter variant at "/"
  if (isRecruiterHost) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/recruiter";
      const response = NextResponse.rewrite(url);
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return response;
    }

    if (isRecruiterPath) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }

    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  // Client domain: hide /recruiter completely with 404
  if (isClientHost && isRecruiterPath) {
    return new NextResponse("Not Found", { status: 404 });
  }

  // On any non-recruiter host (e.g. local preview), prevent search indexing of /recruiter
  if (isRecruiterPath) {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Run on page routes, skip static assets and internal Next.js routes
     */
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|opengraph-image|robots.txt|sitemap.xml).*)",
  ],
};
