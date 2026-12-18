"use server";

import { auth } from "@/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.bayshorecommunication.com";

// ── Types ─────────────────────────────────────────────────────────────────────

export type LeadNotificationEmail = {
  id: string;
  email: string;
  verified: boolean;
  enabled: boolean;
  created_at: string;
};

/** Invited by link, not confirmed yet — no lead emails go here until it is. */
export type LeadNotificationPending = {
  id: string;
  email: string;
  expires_at: string;
  sent_at: string;
};

export type LeadNotificationSettings = {
  /** False when the company isn't on the Advanced plan — show an upgrade prompt. */
  available: boolean;
  owner_email: string;
  owner_enabled: boolean;
  emails: LeadNotificationEmail[];
  pending: LeadNotificationPending[];
  max_emails: number;
};

type ActionResponse<T = unknown> = {
  ok: boolean;
  data?: T;
  error?: string;
};

// ── Helpers ───────────────────────────────────────────────────────────────────

async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<ActionResponse<T>> {
  const session = await auth();
  const user = session?.user as { accessToken?: string; id?: string } | undefined;
  const token = user?.accessToken;
  const companyId = user?.id;
  if (!token || !companyId) return { ok: false, error: "You must be logged in." };

  try {
    const res = await fetch(
      `${API_URL}/api/v1/lead-notifications/${companyId}${path}`,
      {
        ...init,
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const text = await res.text();
    let payload: { detail?: unknown; message?: string } = {};
    try {
      payload = text ? JSON.parse(text) : {};
    } catch {
      payload = { message: text };
    }
    if (!res.ok) {
      const detail =
        typeof payload.detail === "string"
          ? payload.detail
          : Array.isArray(payload.detail)
            ? "Please check the value you entered."
            : payload.message;
      return { ok: false, error: detail || "Request failed." };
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

export async function getLeadNotificationSettingsAction() {
  return apiFetch<LeadNotificationSettings>("", { method: "GET" });
}

export async function setOwnerLeadEmailEnabledAction(enabled: boolean) {
  return apiFetch<{ ok: boolean; owner_enabled: boolean }>("/owner", {
    method: "PATCH",
    body: JSON.stringify({ enabled }),
  });
}

/** "Add": emails the address a confirmation link. It's pending until opened. */
export async function inviteLeadNotificationEmailAction(email: string) {
  return apiFetch<LeadNotificationPending>("/emails/invite", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

/** Withdraw an invite before it's confirmed — its link stops working. */
export async function cancelLeadNotificationInviteAction(id: string) {
  return apiFetch<null>(`/pending/${id}`, { method: "DELETE" });
}

/** Public: the recipient opened the link from their email (no sign-in). */
export async function verifyLeadEmailLinkAction(
  token: string,
): Promise<ActionResponse<{ email: string; company_name: string; already_verified: boolean }>> {
  try {
    const res = await fetch(`${API_URL}/api/v1/lead-notifications/verify-link`, {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error: typeof body?.detail === "string" ? body.detail : "This link is invalid or has expired.",
      };
    }
    return { ok: true, data: body };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}

export async function removeLeadNotificationEmailAction(id: string) {
  return apiFetch<null>(`/emails/${id}`, { method: "DELETE" });
}

export async function setLeadNotificationEmailEnabledAction(id: string, enabled: boolean) {
  return apiFetch<LeadNotificationEmail>(`/emails/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ enabled }),
  });
}
