import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "skyglass-iptv.uk";

function isLocalOrPreviewHost(host: string): boolean {
  const hostname = host.split(":")[0].toLowerCase();
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.endsWith(".workers.dev") ||
    hostname.endsWith(".pages.dev") ||
    hostname.startsWith("staging.") ||
    hostname.startsWith("preview.")
  );
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostHeader =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    url.host;
  const hostname = hostHeader.split(":")[0].toLowerCase();
  const proto =
    request.headers.get("x-forwarded-proto") ||
    url.protocol.replace(":", "");

  const isLocalOrPreview = isLocalOrPreviewHost(hostHeader);

  let needsRedirect = false;
  let targetProtocol = proto;
  let targetHost = hostHeader;
  let targetPathname = url.pathname;

  if (!isLocalOrPreview) {
    // 1. http -> https
    if (proto === "http") {
      targetProtocol = "https";
      needsRedirect = true;
    }

    // 2. www -> non-www
    if (hostname.startsWith("www.")) {
      targetHost = hostname.slice(4);
      needsRedirect = true;
    } else if (hostname !== CANONICAL_HOST && hostname.endsWith(`.${CANONICAL_HOST}`)) {
      // Keep other subdomains untouched unless www
    }
  }

  // 3. Index paths -> /
  if (
    targetPathname === "/index" ||
    targetPathname === "/index/" ||
    targetPathname === "/index.html" ||
    targetPathname === "/index.htm"
  ) {
    targetPathname = "/";
    needsRedirect = true;
  }

  // 4. Uppercase -> lowercase
  if (targetPathname !== targetPathname.toLowerCase()) {
    targetPathname = targetPathname.toLowerCase();
    needsRedirect = true;
  }

  // 5. Enforce trailing slash on non-root paths without file extensions
  const hasFileExtension = /\.[a-z0-9]+$/i.test(targetPathname);
  if (
    targetPathname !== "/" &&
    !hasFileExtension &&
    !targetPathname.endsWith("/")
  ) {
    targetPathname = `${targetPathname}/`;
    needsRedirect = true;
  }

  if (needsRedirect) {
    const redirectUrl = new URL(
      `${targetPathname}${url.search}`,
      `${targetProtocol}://${targetHost}`
    );
    return NextResponse.redirect(redirectUrl, 308);
  }

  const response = NextResponse.next();

  // Ensure staging/preview environments are never indexed
  if (
    isLocalOrPreview &&
    hostname !== "localhost" &&
    hostname !== "127.0.0.1"
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|sitemap\\.xml|robots\\.txt|.*\\.(?:png|jpg|jpeg|webp|svg|ico|ttf|woff2|css|js|txt|json|xml)$).*)",
  ],
};
