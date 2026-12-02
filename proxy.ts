import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { auth } from "./auth";
import { fetchUserProfile, fetchUserProfileWithStatus } from "./lib/fetchUserProfile";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. PUBLIC PATHS: Accessible to everyone (Guests + Users)
  const publicPaths = [
    "/",
    "/sign-in",
    "/sign-up",
    "/start-free-trial",
    "/landing",
    "/payment-success",
    "/google",
    "/create-assistent",
    "/chatbot",
    "/pricing",
    "/about",
    "/industries",
    "/how-it-works",
    "/faq",
    "/blog",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
    "/accept-invite",
    "/verify-team-access",
    "/user-guide",
    "/ai-chatbot-law-firm-website",
    "/ai-assistant-for-real-estate-professionals",
    "/ai-conversational-agents-customer-service",
  ];

  // 2. STATIC ASSETS + NEXTAUTH INTERNALS: Always allow.
  // /api/auth/* is NextAuth's own session/csrf/callback plumbing — it must
  // never be gated behind "is logged in", or sign-in itself breaks (the
  // credentials callback fires *before* a session exists).
  const excludedPaths = [
    "/_next/",
    "/favicon.ico",
    // Next's file-based metadata routes (app/opengraph-image.png etc.) are
    // served at a generated URL that drops the original file extension —
    // "/opengraph-image", not "/opengraph-image.png". Without this, social
    // media crawlers (which never carry an auth cookie) get redirected to
    // /sign-in instead of the actual preview image.
    "/opengraph-image",
    "/twitter-image",
    "/icon",
    "/apple-icon",
    "/assets/",
    "/api/auth/",
    // Crawlers/bots never carry a session cookie — gating these behind
    // sign-in silently breaks robots.txt/sitemap discovery entirely (Google
    // just sees a redirect to a login page and gives up).
    "/robots.txt",
    "/sitemap.xml",
    // The User Guide's "Download as PDF" button — same public page as
    // /user-guide above, must work for signed-out visitors too.
    "/api/user-guide/",
  ];

  // Check for static assets
  if (excludedPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // --- OAUTH CALLBACK HANDLING ---
  if (pathname === "/auth/callback") {
    try {
      const session = await auth();

      if (!session || !session.user) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
      }

      const token = (session.user as { accessToken?: string }).accessToken;
      const user = token ? await fetchUserProfile(token) : null;

      if (user?.is_subscribed) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      } else {
        return NextResponse.redirect(new URL("/start-free-trial", request.url));
      }
    } catch (error) {
      console.error("💥 [Middleware] Callback Error:", error);
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  }

  try {
    const session = await auth();

    // --- AUTH PAGE REDIRECT (UX Improvement) ---
    // If user is already logged in, don't let them see Sign-In/Up pages
    // (Skipped when we just bounced them here with a ?notice= — otherwise a
    // session the backend rejects would loop /sign-in <-> /dashboard.)
    if (
      session?.user &&
      (pathname === "/sign-in" || pathname === "/sign-up") &&
      !request.nextUrl.searchParams.has("notice")
    ) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // --- HOMEPAGE REDIRECT for already-subscribed signed-in users ---
    // Signed in + active subscription hitting "/" → straight to the
    // dashboard, no need to see the marketing homepage again. Signed in but
    // NOT subscribed stays on "/" (this is deliberately the opposite of the
    // is_subscribed check further down, which redirects an unsubscribed user
    // AWAY from protected pages to /pricing — so this must never redirect
    // that same user right back to /dashboard, or the two would loop).
    if (session?.user && pathname === "/") {
      const token = (session.user as { accessToken?: string }).accessToken;
      const user = token ? await fetchUserProfile(token) : null;
      if (user?.is_subscribed) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
      }
    }

    // Allow other public paths (including SEO service landing pages)
    if (
      publicPaths.some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      ) ||
      pathname.startsWith("/ai-chatbot-")
    ) {
      return NextResponse.next();
    }

    // --- PROTECTED ROUTES ---

    // 1. Require Authentication
    if (!session || !session.user) {
      const url = new URL("/sign-in", request.url);
      url.searchParams.set("callbackUrl", pathname + request.nextUrl.search);
      return NextResponse.redirect(url);
    }

    // Billing belongs to the account owner. A team member's session carries
    // the owner's id, so keep them off the billing/checkout pages entirely
    // (the API refuses them too — this just gives a clear message).
    const isTeamMember =
      (session.user as { is_team_member?: boolean }).is_team_member === true;
    if (
      isTeamMember &&
      ["/billing", "/checkout"].some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      )
    ) {
      const url = new URL("/dashboard", request.url);
      url.searchParams.set("notice", "owner_only");
      return NextResponse.redirect(url);
    }

    // 2. Subscription Check logic
    // These paths require auth but are allowed WITHOUT an active subscription
    const subscriptionExemptPaths = [
      "/start-free-trial",
      "/confirm-subscription",
      "/paymenttest",
      "/checkout",
      // WidgetSettingView already gates itself on subscription_status (its own
      // "paywall" view state) and has a dedicated "activating" polling state
      // for the exact post-checkout webhook race this middleware check can't
      // safely wait out — double-gating it here only fights that logic and
      // bounces users mid-poll.
      "/widget-settings",
      // A company must always be able to reach /billing to fix a failed
      // payment (past_due / overdue) — never bounce it away to "/" before
      // it gets a chance to see the Payment Due / Overdue banner and pay.
      "/billing",
    ];

    if (subscriptionExemptPaths.some((path) => pathname.startsWith(path))) {
      return NextResponse.next();
    }

    // For all other protected paths, require active subscription (checked fresh from API)
    const token = (session.user as { accessToken?: string }).accessToken;

    const signInWithNotice = (notice: string, dropSession: boolean) => {
      const url = new URL("/sign-in", request.url);
      url.searchParams.set("notice", notice);
      url.searchParams.set("callbackUrl", pathname + request.nextUrl.search);
      const response = NextResponse.redirect(url);
      if (dropSession) {
        // The cookie is still well-formed but the backend no longer accepts
        // it — clear it so the sign-in page doesn't think they're logged in.
        for (const cookie of request.cookies.getAll()) {
          if (cookie.name.includes("session-token")) response.cookies.delete(cookie.name);
        }
      }
      return response;
    };

    if (!token) {
      return signInWithNotice("session_expired", true);
    }

    const { user, status } = await fetchUserProfileWithStatus(token);

    if (!user) {
      return status === 401 || status === 403
        ? signInWithNotice("session_expired", true)
        : signInWithNotice("server_unavailable", false);
    }

    // No active plan → straight to pricing to pick one. /pricing is a public
    // path, so this can't loop back here.
    if (!user.is_subscribed) {
      const url = new URL("/pricing", request.url);
      url.searchParams.set("notice", "subscription_required");
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  } catch (error) {
    // A thrown error here (e.g. a corrupted/expired session cookie) would
    // otherwise crash every single page request with "Internal Server
    // Error" — fall back to treating the visitor as unauthenticated
    // instead of taking the whole site down.
    console.error("💥 [Middleware] Unexpected error:", error);
    if (
      publicPaths.some(
        (path) => pathname === path || pathname.startsWith(path + "/"),
      ) ||
      pathname.startsWith("/ai-chatbot-")
    ) {
      return NextResponse.next();
    }
    const url = new URL("/sign-in", request.url);
    url.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(url);
  }
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|assets/).*)"],
};

export default proxy;
