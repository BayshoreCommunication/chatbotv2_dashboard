"use client";

import {
  cancelLeadNotificationInviteAction,
  getLeadNotificationSettingsAction,
  inviteLeadNotificationEmailAction,
  removeLeadNotificationEmailAction,
  type LeadNotificationEmail,
  type LeadNotificationPending,
  type LeadNotificationSettings,
} from "@/app/actions/lead-notifications";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BiEnvelope, BiLockAlt, BiX } from "react-icons/bi";
import { toast } from "react-toastify";

// ── Small pieces ──────────────────────────────────────────────────────────────

function Badge({ tone, children }: { tone: "green" | "yellow" | "gray"; children: string }) {
  const cls = {
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-700",
    gray: "bg-gray-100 text-gray-600",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {children}
    </span>
  );
}

// ── One saved address (always verified) ──────────────────────────────────────

function EmailRow({
  entry,
  onRemoved,
}: {
  entry: LeadNotificationEmail;
  onRemoved: (id: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  const remove = async () => {
    setBusy(true);
    const res = await removeLeadNotificationEmailAction(entry.id);
    setBusy(false);
    if (!res.ok) {
      toast.error(res.error ?? "Couldn't remove this email.");
      return;
    }
    onRemoved(entry.id);
    toast.success(`${entry.email} successfully removed.`);
  };

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">{entry.email}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Badge tone="green">Verified</Badge>
        <button
          type="button"
          onClick={() => void remove()}
          disabled={busy}
          title="Remove email"
          aria-label={`Remove ${entry.email}`}
          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          <BiX size={14} />
          {busy ? "…" : "Remove"}
        </button>
      </div>
    </div>
  );
}

// ── One invited address, waiting for its link to be opened ──────────────────

function PendingRow({
  entry,
  onCancelled,
}: {
  entry: LeadNotificationPending;
  onCancelled: (id: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  const cancel = async () => {
    setBusy(true);
    const res = await cancelLeadNotificationInviteAction(entry.id);
    setBusy(false);
    if (!res.ok) {
      toast.error(res.error ?? "Couldn't cancel this invite.");
      return;
    }
    onCancelled(entry.id);
    toast.success(`${entry.email} successfully removed.`);
  };

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">{entry.email}</p>
        <p className="truncate text-xs text-gray-400">Waiting for the link in the email to be opened</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Badge tone="yellow">Pending</Badge>
        <button
          type="button"
          onClick={() => void cancel()}
          disabled={busy}
          title="Remove (cancels the invite)"
          aria-label={`Remove ${entry.email}`}
          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          <BiX size={14} />
          {busy ? "…" : "Remove"}
        </button>
      </div>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────
// Same shape as the loaded section (header, intro line, two email rows, the
// add box), so nothing jumps when the real content replaces it. Also used by
// the User Settings page's own skeleton.

function Pulse({ className }: { className: string }) {
  return <div className={`animate-pulse rounded bg-gray-200 ${className}`} />;
}

export function LeadNotificationsSkeleton() {
  return (
    <div
      className="h-full rounded border border-gray-200 bg-white overflow-hidden"
      aria-busy="true"
      aria-label="Loading lead email notifications"
    >
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pulse className="h-4 w-4" />
          <Pulse className="h-4 w-48" />
        </div>
        <Pulse className="h-5 w-24 rounded-full" />
      </div>
      <div className="p-6 space-y-5">
        <Pulse className="h-4 w-3/4" />
        <div className="divide-y divide-gray-100 rounded-lg border border-gray-100 overflow-hidden">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center justify-between gap-3 px-4 py-3.5">
              <Pulse className="h-4 w-44" />
              <div className="flex items-center gap-2">
                <Pulse className="h-5 w-20 rounded-full" />
                <Pulse className="h-5 w-9 rounded-full" />
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 space-y-3">
          <Pulse className="h-3 w-32" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
            <Pulse className="h-9 rounded-lg" />
            <Pulse className="h-9 w-20 rounded-lg" />
          </div>
          <Pulse className="h-3 w-2/3" />
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

/** Anchor the Leads page's "Lead Emails" button links to. */
const SECTION_ID = "lead-notifications";

// Open to the owner and every team member (admin or not) — the backend allows
// all of them (routers/lead_notification_router.py).
export default function LeadNotifications() {
  const [settings, setSettings] = useState<LeadNotificationSettings | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getLeadNotificationSettingsAction().then((res) => {
      if (cancelled) return;
      if (res.ok && res.data) setSettings(res.data);
      else setLoadFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Arriving from the Leads page's "Lead Emails" button
  // (/user-settings#lead-notifications): the browser's own jump-to-#hash runs
  // before this section has loaded, so it lands at the top of the page.
  // Scroll here once the section exists, and flash it so it's easy to spot.
  const [highlight, setHighlight] = useState(false);
  useEffect(() => {
    if (!settings || window.location.hash !== `#${SECTION_ID}`) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(SECTION_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setHighlight(true);
    });
    const done = setTimeout(() => setHighlight(false), 2000);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(done);
    };
  }, [settings]);

  if (loadFailed) return null;
  if (!settings) return <LeadNotificationsSkeleton />;

  const { available, owner_email, emails, max_emails } = settings;
  const pending = settings.pending ?? [];
  // Waiting invites hold a slot too (the backend counts them the same way).
  const usedSlots = emails.length + pending.length;
  const atLimit = usedSlots >= max_emails;

  const removeEntry = (id: string) =>
    setSettings((s) => (s ? { ...s, emails: s.emails.filter((e) => e.id !== id) } : s));

  const removePending = (id: string) =>
    setSettings((s) => (s ? { ...s, pending: (s.pending ?? []).filter((p) => p.id !== id) } : s));

  const handleAdd = async () => {
    setError(null);
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    // This only emails a confirmation link. The address is added — and starts
    // receiving lead emails — once someone opens that link.
    setAdding(true);
    const res = await inviteLeadNotificationEmailAction(value);
    setAdding(false);
    if (!res.ok || !res.data) {
      setError(res.error ?? "Couldn't send a link to this email.");
      return;
    }
    const invite = res.data;
    setSettings((s) =>
      s
        ? { ...s, pending: [...(s.pending ?? []).filter((p) => p.email !== invite.email), invite] }
        : s,
    );
    setEmail("");
    toast.success(`Confirmation link sent to ${invite.email}.`);
  };

  return (
    <div
      id={SECTION_ID}
      className={`h-full scroll-mt-6 rounded border bg-white overflow-hidden transition-shadow duration-500 ${
        highlight ? "border-primary ring-4 ring-primary/20" : "border-gray-200"
      }`}
    >
      {/* Header */}
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BiEnvelope size={16} className="text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
            Lead Email Notifications
          </h2>
        </div>
        {available ? (
          <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
            {usedSlots} / {max_emails} extra emails
          </span>
        ) : (
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
            Professional plan
          </span>
        )}
      </div>

      <div className="p-6 space-y-5">
        <p className="text-sm text-gray-500">
          Every new lead your AI assistant captures is emailed to the addresses below.
        </p>

        {/* Account email */}
        <div className="divide-y divide-gray-100 rounded-lg border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">{owner_email}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Badge tone="gray">Account email</Badge>
            </div>
          </div>

          {available &&
            emails.map((entry) => (
              <EmailRow
                key={entry.id}
                entry={entry}
                onRemoved={removeEntry}
              />
            ))}

          {available &&
            pending.map((entry) => (
              <PendingRow key={entry.id} entry={entry} onCancelled={removePending} />
            ))}
        </div>

        {available && (
          <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Add another email
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && void handleAdd()}
                placeholder="sales@yourcompany.com"
                disabled={adding || atLimit}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => void handleAdd()}
                disabled={adding || atLimit}
                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50 whitespace-nowrap"
              >
                {adding ? "Sending…" : "Add"}
              </button>
            </div>
            {atLimit ? (
              <p className="text-xs text-amber-600">
                You&apos;ve reached the maximum of {max_emails} emails (pending ones included). Remove one to add another.
              </p>
            ) : error ? (
              <p className="text-xs text-red-600">{error}</p>
            ) : (
              <p className="text-xs text-gray-500">
                We&apos;ll email a confirmation link. Once it&apos;s opened, the address is added and starts receiving new leads.
              </p>
            )}
          </div>
        )}

        {!available && (
          <div className="flex flex-col items-start gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BiLockAlt size={18} />
              </span>
              <p className="text-sm text-gray-600">
                Send new leads to up to {max_emails} more emails, such as your sales team.
                Available on the Professional and Advanced plans.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 rounded-lg bg-thunder-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-thunder-black/90"
            >
              Upgrade to Professional
            </Link>
          </div>
        )}
      </div>

    </div>
  );
}
