"use client";

import {
  getLeadNotificationSettingsAction,
  removeLeadNotificationEmailAction,
  sendLeadNotificationOtpAction,
  setLeadNotificationEmailEnabledAction,
  setOwnerLeadEmailEnabledAction,
  verifyLeadNotificationOtpAction,
  type LeadNotificationEmail,
  type LeadNotificationSettings,
} from "@/app/actions/lead-notifications";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { BiEnvelope, BiEnvelopeOpen, BiLockAlt, BiTrash, BiX } from "react-icons/bi";
import { toast } from "react-toastify";

// ── Small pieces ──────────────────────────────────────────────────────────────

function Switch({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={checked ? "Receiving lead emails" : "Not receiving lead emails"}
      onClick={onChange}
      disabled={disabled}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors disabled:opacity-50 ${
        checked ? "bg-primary" : "bg-gray-300"
      }`}
    >
      <span
        className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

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
  onChange,
  onRemoved,
}: {
  entry: LeadNotificationEmail;
  onChange: (next: LeadNotificationEmail) => void;
  onRemoved: (id: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    setBusy(true);
    const res = await setLeadNotificationEmailEnabledAction(entry.id, !entry.enabled);
    setBusy(false);
    if (!res.ok || !res.data) {
      toast.error(res.error ?? "Couldn't update this email.");
      return;
    }
    onChange(res.data);
  };

  const remove = async () => {
    setBusy(true);
    const res = await removeLeadNotificationEmailAction(entry.id);
    setBusy(false);
    if (!res.ok) {
      toast.error(res.error ?? "Couldn't remove this email.");
      return;
    }
    onRemoved(entry.id);
  };

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900">{entry.email}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Badge tone="green">Verified</Badge>
        <Switch
          checked={entry.enabled}
          onChange={() => void toggle()}
          disabled={busy}
          label={`Send lead emails to ${entry.email}`}
        />
        <button
          type="button"
          onClick={() => void remove()}
          disabled={busy}
          title="Remove email"
          aria-label={`Remove ${entry.email}`}
          className="rounded p-1 text-gray-400 transition-colors hover:text-red-600 disabled:opacity-30"
        >
          <BiTrash size={16} />
        </button>
      </div>
    </div>
  );
}

// ── Verification popup ────────────────────────────────────────────────────────

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60; // matches the backend's resend cooldown

/** Six digit boxes driven by one invisible input, so typing, backspace,
 *  paste and the phone's "from Messages/Mail" autofill all just work. */
function OtpBoxes({
  value,
  onChange,
  disabled,
  invalid,
}: {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  invalid?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(true);
  const activeIndex = Math.min(value.length, OTP_LENGTH - 1);

  return (
    <div className="relative" onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoFocus
        maxLength={OTP_LENGTH}
        value={value}
        disabled={disabled}
        aria-label="Verification code"
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 h-full w-full cursor-text text-transparent caret-transparent opacity-0"
      />
      <div className="grid grid-cols-6 gap-2 sm:gap-2.5" aria-hidden="true">
        {Array.from({ length: OTP_LENGTH }, (_, i) => {
          const digit = value[i] ?? "";
          const isActive = focused && !disabled && i === activeIndex;
          return (
            <div
              key={i}
              className={`flex h-12 items-center justify-center rounded-xl border-2 text-xl font-bold text-gray-900 transition-all sm:h-14 ${
                invalid
                  ? "border-red-300 bg-red-50"
                  : isActive
                    ? "border-primary bg-white ring-4 ring-primary/10"
                    : digit
                      ? "border-gray-300 bg-white"
                      : "border-gray-200 bg-gray-50"
              } ${disabled ? "opacity-60" : ""}`}
            >
              {digit ||
                (isActive && <span className="h-6 w-0.5 animate-pulse rounded bg-gray-900" />)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VerifyEmailModal({
  email,
  onVerified,
  onClose,
}: {
  email: string;
  onVerified: (entry: LeadNotificationEmail) => void;
  onClose: () => void;
}) {
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  // Resend countdown — the code was just sent when the popup opened.
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const close = useCallback(() => {
    if (!busy) onClose();
  }, [busy, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const verify = async (code: string) => {
    if (code.length !== OTP_LENGTH || busy) return;
    setBusy(true);
    setError(null);
    const res = await verifyLeadNotificationOtpAction(email, code);
    setBusy(false);
    if (!res.ok || !res.data) {
      setError(res.error ?? "Couldn't verify the code.");
      setOtp("");
      return;
    }
    onVerified(res.data);
  };

  const handleChange = (next: string) => {
    setOtp(next);
    if (error) setError(null);
    // Submit on its own once all six digits are in.
    if (next.length === OTP_LENGTH) void verify(next);
  };

  const resend = async () => {
    setResending(true);
    setError(null);
    const res = await sendLeadNotificationOtpAction(email);
    setResending(false);
    if (!res.ok) {
      setError(res.error ?? "Couldn't send a new code.");
      return;
    }
    setOtp("");
    setCooldown(RESEND_COOLDOWN_SECONDS);
    toast.success(`New code sent to ${email}.`);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={close}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-lead-email-title"
          className="pointer-events-auto relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={close}
            disabled={busy}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            <BiX className="h-5 w-5" />
          </button>

          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <BiEnvelopeOpen className="h-8 w-8 text-primary-dark" />
            </div>
            <h2 id="verify-lead-email-title" className="text-xl font-bold text-gray-900">
              Verify email address
            </h2>
            <p className="mt-2 text-sm text-gray-500">Enter the 6-digit code we sent to</p>
            <p className="mx-auto mt-2 inline-block max-w-full break-all rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800">
              {email}
            </p>
          </div>

          <div className="space-y-4">
            <OtpBoxes value={otp} onChange={handleChange} disabled={busy} invalid={!!error} />

            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-2.5 text-center text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={() => void verify(otp)}
              disabled={busy || otp.length !== OTP_LENGTH}
              className="w-full rounded-xl bg-thunder-black px-4 py-3 text-sm font-bold text-white shadow-lg shadow-thunder-black/20 transition-all hover:-translate-y-0.5 hover:bg-thunder-black/90 active:scale-[0.98] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
            >
              {busy ? "Verifying…" : "Verify & Add"}
            </button>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Code expires in 10 minutes</span>
              {cooldown > 0 ? (
                <span className="font-mono text-gray-400">
                  Resend in 0:{String(cooldown).padStart(2, "0")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => void resend()}
                  disabled={resending || busy}
                  className="font-semibold text-primary-dark hover:text-primary disabled:opacity-50"
                >
                  {resending ? "Sending…" : "Resend code"}
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </>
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

export default function LeadNotifications({ isTeamMember = false }: { isTeamMember?: boolean }) {
  const [settings, setSettings] = useState<LeadNotificationSettings | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);
  /** The address waiting for its code — the popup is open while this is set. */
  const [verifying, setVerifying] = useState<string | null>(null);
  const [ownerBusy, setOwnerBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isTeamMember) return;
    let cancelled = false;
    getLeadNotificationSettingsAction().then((res) => {
      if (cancelled) return;
      if (res.ok && res.data) setSettings(res.data);
      else setLoadFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, [isTeamMember]);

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

  if (isTeamMember || loadFailed) return null;
  if (!settings) return <LeadNotificationsSkeleton />;

  const { available, owner_email, owner_enabled, emails, max_emails } = settings;
  const atLimit = emails.length >= max_emails;
  const nobodyReceives =
    available && !owner_enabled && !emails.some((e) => e.verified && e.enabled);

  const updateEntry = (next: LeadNotificationEmail) =>
    setSettings((s) =>
      s ? { ...s, emails: s.emails.map((e) => (e.id === next.id ? next : e)) } : s,
    );

  const removeEntry = (id: string) =>
    setSettings((s) => (s ? { ...s, emails: s.emails.filter((e) => e.id !== id) } : s));

  const toggleOwner = async () => {
    setOwnerBusy(true);
    const res = await setOwnerLeadEmailEnabledAction(!owner_enabled);
    setOwnerBusy(false);
    if (!res.ok || !res.data) {
      toast.error(res.error ?? "Couldn't update your account email.");
      return;
    }
    const enabled = res.data.owner_enabled;
    setSettings((s) => (s ? { ...s, owner_enabled: enabled } : s));
  };

  const handleAdd = async () => {
    setError(null);
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address.");
      return;
    }
    // Nothing is saved yet — this only emails the code. The popup's
    // "Verify & Add" is what adds the address.
    setAdding(true);
    const res = await sendLeadNotificationOtpAction(value);
    setAdding(false);
    if (!res.ok || !res.data) {
      setError(res.error ?? "Couldn't send a code to this email.");
      return;
    }
    setVerifying(res.data.email);
  };

  const handleVerified = (added: LeadNotificationEmail) => {
    setSettings((s) => (s ? { ...s, emails: [...s.emails, added] } : s));
    setEmail("");
    setVerifying(null);
    toast.success(`${added.email} added. New leads will be emailed there too.`);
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
            {emails.length} / {max_emails} extra emails
          </span>
        ) : (
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
            Advanced plan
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
              {available && (
                <Switch
                  checked={owner_enabled}
                  onChange={() => void toggleOwner()}
                  disabled={ownerBusy}
                  label={`Send lead emails to ${owner_email}`}
                />
              )}
            </div>
          </div>

          {available &&
            emails.map((entry) => (
              <EmailRow
                key={entry.id}
                entry={entry}
                onChange={updateEntry}
                onRemoved={removeEntry}
              />
            ))}
        </div>

        {nobodyReceives && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-700">
            Every address is switched off, so nobody will be emailed about new leads. They
            still appear on your Leads page.
          </p>
        )}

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
                {adding ? "Adding…" : "Add"}
              </button>
            </div>
            {atLimit ? (
              <p className="text-xs text-amber-600">
                You&apos;ve added the maximum of {max_emails} emails. Remove one to add another.
              </p>
            ) : error ? (
              <p className="text-xs text-red-600">{error}</p>
            ) : (
              <p className="text-xs text-gray-500">
                We&apos;ll email a code to verify the address before it&apos;s added.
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
                Send new leads to up to {max_emails} more emails, such as your sales team, and
                choose which addresses receive them. Available on the Advanced plan.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 rounded-lg bg-thunder-black px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-thunder-black/90"
            >
              Upgrade to Advanced
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {verifying && (
          <VerifyEmailModal
            key={verifying}
            email={verifying}
            onVerified={handleVerified}
            onClose={() => setVerifying(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
