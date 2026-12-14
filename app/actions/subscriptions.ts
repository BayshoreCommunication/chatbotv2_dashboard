"use server";

import { auth } from "@/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.bayshorecommunication.com";

// ── Types ─────────────────────────────────────────────────────────────────────

type SubscriptionTier = "free" | "professional" | "advanced" | "enterprise";
type SubscriptionStatus =
  | "active"
  | "trialing"
  | "past_due"
  | "unpaid"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "paused";
type BillingCycle = "monthly" | "annual";

export type SubscriptionData = {
  company_id: string;
  subscription_tier: SubscriptionTier;
  subscription_status: SubscriptionStatus;
  billing_cycle: BillingCycle;
  payment_amount: number;
  currency: string;
  cancel_at_period_end: boolean;
  /** "charge_automatically" = Automatic Payments on; "send_invoice" = pay each invoice manually. */
  collection_method: "charge_automatically" | "send_invoice";
  current_period_start: string | null;
  current_period_end: string | null;
  trial_end: string | null;
  is_active: boolean;
  is_in_trial: boolean;
  conversation_limit: number | null;
  conversations_used: number;
  free_trial_used: boolean;
  /** Set the moment a charge fails (post-trial or any renewal). */
  past_due_since: string | null;
  /** past_due_since + the grace period — when the chatbot will/did turn off. */
  grace_period_end: string | null;
  /** True once the grace period has lapsed with no successful payment — the
   *  chatbot has stopped answering visitors (dashboard access is unaffected). */
  is_overdue: boolean;
  /** Set when a downgrade is scheduled — the tier it'll switch to at renewal. */
  pending_downgrade_tier: SubscriptionTier | null;
  /** When the scheduled downgrade above takes effect. */
  pending_downgrade_effective_at: string | null;
  created_at: string;
  updated_at: string;
};

type ActionResponse<T = unknown> = {
  ok: boolean;
  data?: T;
  error?: string;
};

// ── Helpers ───────────────────────────────────────────────────────────────────

async function getSession() {
  const session = await auth();
  const token = (session?.user as any)?.accessToken as string | undefined;
  const companyId = (session?.user as any)?.id as string | undefined;
  return { session, token, companyId };
}

async function apiFetch<T>(
  path: string,
  options: RequestInit
): Promise<ActionResponse<T>> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      cache: "no-store",
    });
    const text = await res.text();
    let payload: unknown;
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { message: text };
    }
    if (!res.ok) {
      const p = payload as Record<string, unknown>;
      const error =
        (typeof p.detail === "string" ? p.detail : "") ||
        (typeof p.message === "string" ? p.message : "") ||
        "Request failed.";
      return { ok: false, error };
    }
    return { ok: true, data: payload as T };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error.",
    };
  }
}

// ── Actions ───────────────────────────────────────────────────────────────────

/**
 * POST /api/v1/subscription/checkout/{companyId}
 * Returns a Stripe Checkout URL for the chosen plan.
 */
export async function createCheckoutSessionAction(
  tier: SubscriptionTier,
  billingCycle: BillingCycle,
  successUrl: string,
  cancelUrl: string
): Promise<ActionResponse<{ checkout_url: string }>> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in to subscribe." };

  return apiFetch<{ checkout_url: string }>(
    `/api/v1/subscription/checkout/${companyId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        tier,
        billing_cycle: billingCycle,
        success_url: successUrl,
        cancel_url: cancelUrl,
      }),
    }
  );
}

/**
 * POST /api/v1/subscription/create/{companyId}
 * Fully custom signup — creates the Stripe customer/subscription and
 * returns a PaymentIntent client_secret for Stripe Elements to confirm
 * directly in our UI. No redirect to Stripe Checkout. Use this instead of
 * createCheckoutSessionAction for the custom signup flow.
 */
export async function createSubscriptionIntentAction(
  tier: SubscriptionTier,
  billingCycle: BillingCycle
): Promise<
  ActionResponse<{
    subscription_id: string;
    client_secret: string | null;
    requires_payment: boolean;
    /** "setup" during a free trial (no charge due yet, just saving the
     *  card) — "payment" otherwise. Determines which Stripe.js confirm
     *  method the frontend must call. */
    intent_kind: "payment" | "setup";
  }>
> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in to subscribe." };

  return apiFetch(`/api/v1/subscription/create/${companyId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ tier, billing_cycle: billingCycle }),
  });
}

/**
 * POST /api/v1/subscription/change-plan/{companyId}
 * Switches plan on an existing Stripe subscription (including a free-tier
 * one) — no Checkout redirect. If a usable card is already on file, Stripe
 * charges it immediately and requires_payment comes back false. If not
 * (e.g. upgrading straight from a card-less free trial), requires_payment
 * comes back true with a client_secret — show the same Stripe Elements
 * form used for brand-new signups to collect/confirm payment.
 */
export async function changeSubscriptionPlanAction(
  tier: SubscriptionTier,
  billingCycle: BillingCycle
): Promise<
  ActionResponse<{
    ok: boolean;
    requires_payment: boolean;
    client_secret: string | null;
    intent_kind?: "payment" | "setup";
  }>
> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch(
    `/api/v1/subscription/change-plan/${companyId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ tier, billing_cycle: billingCycle }),
    }
  );
}

/**
 * POST /api/v1/subscription/retry-payment/{companyId}
 * For a past_due/overdue subscription's "Pay Now" button — returns a
 * client_secret for the same Stripe Elements confirm flow used everywhere
 * else (SignupPaymentForm), letting the customer reuse their saved card or
 * enter a new one to clear the open invoice.
 */
export async function retryPaymentAction(): Promise<
  ActionResponse<{
    ok: boolean;
    requires_payment: boolean;
    client_secret: string | null;
    intent_kind?: "payment" | "setup" | null;
  }>
> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch(`/api/v1/subscription/retry-payment/${companyId}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * POST /api/v1/subscription/auto-payment/{companyId}
 * Turns Automatic Payments on (charge the default card each cycle) or off
 * (Stripe emails an invoice to pay manually).
 */
export async function setAutoPaymentAction(
  enabled: boolean
): Promise<
  ActionResponse<{
    ok: boolean;
    collection_method: "charge_automatically" | "send_invoice";
  }>
> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch(`/api/v1/subscription/auto-payment/${companyId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ enabled }),
  });
}

/**
 * POST /api/v1/subscription/portal/{companyId}
 * Returns a Stripe Billing Portal URL so the user can manage their plan.
 */
export async function createPortalSessionAction(
  returnUrl: string
): Promise<ActionResponse<{ portal_url: string }>> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch<{ portal_url: string }>(
    `/api/v1/subscription/portal/${companyId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ return_url: returnUrl }),
    }
  );
}

/**
 * POST /api/v1/subscription/cancel/{companyId}
 * Cancels the subscription. Default: at period end (user keeps access).
 */
export async function cancelSubscriptionAction(
  immediately = false
): Promise<ActionResponse<{ ok: boolean; message: string }>> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch<{ ok: boolean; message: string }>(
    `/api/v1/subscription/cancel/${companyId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ immediately }),
    }
  );
}

/**
 * Returns the current session's email and name — used by the checkout page
 * to show the billing email without requiring a separate API call.
 */
export async function getSessionInfoAction(): Promise<{ email: string; name: string }> {
  const { session } = await getSession();
  return {
    email: session?.user?.email ?? "",
    name: session?.user?.name ?? "",
  };
}

/**
 * GET /api/v1/subscription/{companyId}
 * Returns the current subscription status for the logged-in company.
 */
export async function getSubscriptionAction(): Promise<
  ActionResponse<SubscriptionData>
> {
  const { token, companyId } = await getSession();
  if (!token || !companyId)
    return { ok: false, error: "You must be logged in." };

  return apiFetch<SubscriptionData>(`/api/v1/subscription/${companyId}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

/**
 * GET /api/user — the exact same endpoint + field middleware.ts checks
 * (via lib/fetchUserProfile.ts) to gate every non-exempt page on
 * `is_subscribed`. Poll THIS, not getSubscriptionAction, before navigating
 * to a gated page post-checkout: is_subscribed lives on the `users`
 * collection, written by a separate Mongo update than the `subscriptions`
 * collection's `is_active` — if that second write ever lags or fails to
 * match, checking is_active alone would report "ready" while middleware
 * still bounces.
 */
export async function getIsSubscribedAction(): Promise<ActionResponse<boolean>> {
  const { token } = await getSession();
  if (!token) return { ok: false, error: "You must be logged in." };

  const result = await apiFetch<{ payload?: { user?: { is_subscribed?: boolean } } }>(
    "/api/user",
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (!result.ok) return { ok: false, error: result.error };
  return { ok: true, data: !!result.data?.payload?.user?.is_subscribed };
}
