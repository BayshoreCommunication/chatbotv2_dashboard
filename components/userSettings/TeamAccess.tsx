"use client";

import { signoutAction } from "@/app/actions/auth";
import {
  addTeamMemberAction,
  changeTeamMemberRoleAction,
  getTeamMembersAction,
  getTeamOwnerAction,
  removeOwnerAction,
  revokeTeamMemberAction,
  type TeamMember,
  type TeamMemberRole,
  type TeamMemberStatus,
} from "@/app/actions/team-access";
import { useCallback, useEffect, useState } from "react";
import { BiCrown, BiUserPlus, BiX } from "react-icons/bi";
import { toast } from "react-toastify";

const MAX_MEMBERS = 5;

function StatusBadge({ status }: { status: TeamMemberStatus }) {
  const map: Record<TeamMemberStatus, { label: string; dot: string; cls: string }> = {
    active:   { label: "Active",   dot: "bg-green-500",  cls: "bg-green-100 text-green-700" },
    pending:  { label: "Pending",  dot: "bg-yellow-400", cls: "bg-yellow-100 text-yellow-700" },
    inactive: { label: "Blocked",  dot: "bg-orange-400", cls: "bg-orange-100 text-orange-700" },
    revoked:  { label: "Revoked",  dot: "bg-gray-400",   cls: "bg-gray-100 text-gray-500" },
  };
  const s = map[status] ?? map.revoked;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

const ROLE_INFO: Record<TeamMemberRole, { label: string; hint: string; cls: string }> = {
  admin:  {
    label: "Admin",
    hint:  "Same access as the owner, including billing. Can add, remove and change the role of anyone — the owner too. If the owner is removed, the first admin in the list becomes the owner.",
    cls:   "bg-indigo-100 text-indigo-700",
  },
  member: {
    label: "Team member",
    hint:  "Dashboard and lead email settings. No billing or team management.",
    cls:   "bg-gray-100 text-gray-600",
  },
};

function RoleBadge({ role }: { role: TeamMemberRole }) {
  const r = ROLE_INFO[role] ?? ROLE_INFO.member;
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.cls}`}>
      {r.label}
    </span>
  );
}

export default function TeamAccess({
  isTeamMember = false,
  currentMemberEmail = null,
}: {
  isTeamMember?: boolean;
  /** The signed-in admin's own email — their row can't be changed by themselves. */
  currentMemberEmail?: string | null;
}) {
  const [members, setMembers]       = useState<TeamMember[]>([]);
  const [email, setEmail]           = useState("");
  const [role, setRole]             = useState<TeamMemberRole>("member");
  const [owner, setOwner]           = useState<{ email: string; company_name: string } | null>(null);
  const [removeOwnerOpen, setRemoveOwnerOpen] = useState(false);
  const [removingOwner, setRemovingOwner]     = useState(false);

  // Signed in as an admin team member (the owner's session has no member email).
  const isAdminSession = !!currentMemberEmail;
  const [adding, setAdding]         = useState(false);
  const [actionId, setActionId]     = useState<string | null>(null);
  const [error, setError]           = useState<string | null>(null);

  const load = useCallback(async () => {
    const [res, ownerRes] = await Promise.all([getTeamMembersAction(), getTeamOwnerAction()]);
    // Removed people don't show at all — there's no un-remove; just add them again.
    if (res.ok && res.data) setMembers(res.data.filter((m) => m.status !== "revoked"));
    if (ownerRes.ok && ownerRes.data) setOwner(ownerRes.data);
  }, []);

  useEffect(() => { void load(); }, [load]);

  if (isTeamMember) return null;

  const activeCount = members.filter((m) => m.status !== "revoked").length;
  const atLimit     = activeCount >= MAX_MEMBERS;

  const handleAdd = async () => {
    setError(null);
    const e = email.trim();
    if (!e) { setError("Email is required."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { setError("Enter a valid email address."); return; }
    if (atLimit) { setError(`Maximum of ${MAX_MEMBERS} members reached.`); return; }

    setAdding(true);
    try {
      const res = await addTeamMemberAction(e, role);
      if (!res.ok) { toast.error(res.error ?? "Failed to add member."); return; }
      // Re-adding someone whose invite link expired resends it to the same
      // record, so replace that row instead of adding a duplicate.
      if (res.data) {
        const added = res.data;
        setMembers((prev) =>
          prev.some((m) => m.id === added.id)
            ? prev.map((m) => (m.id === added.id ? added : m))
            : [...prev, added]
        );
      }
      setEmail("");
      setRole("member");
      toast.success(`Verification email sent to ${e}.`);
    } finally {
      setAdding(false);
    }
  };

  const handleRemove = async (id: string) => {
    setActionId(id);
    try {
      const res = await revokeTeamMemberAction(id);
      if (!res.ok) { toast.error(res.error ?? "Failed to remove member."); return; }
      const removed = members.find((m) => m.id === id);
      setMembers((prev) => prev.filter((m) => m.id !== id));
      toast.success(`${removed?.email ?? "Member"} successfully removed.`);
    } finally {
      setActionId(null);
    }
  };

  const handleRoleChange = async (member: TeamMember, next: TeamMemberRole) => {
    if (next === member.role) return;
    setActionId(member.id);
    try {
      const res = await changeTeamMemberRoleAction(member.id, next);
      if (!res.ok) { toast.error(res.error ?? "Failed to change role."); return; }
      setMembers((prev) =>
        prev.map((m) => (m.id === member.id ? { ...m, role: next } : m))
      );
      toast.success(`${member.email} is now ${next === "admin" ? "an Admin" : "a Team member"}.`);
    } finally {
      setActionId(null);
    }
  };

  const handleRemoveOwner = async () => {
    setRemovingOwner(true);
    try {
      const res = await removeOwnerAction();
      if (!res.ok || !res.data) { toast.error(res.error ?? "Failed to remove the owner."); return; }
      setRemoveOwnerOpen(false);
      if (res.data.you_are_new_owner) {
        toast.success("You're now the owner. Sign in again with your email to continue.");
        // This admin session ended with the transfer — sign in again as the owner.
        setTimeout(() => void signoutAction(), 1500);
      } else {
        toast.success(`Owner removed. ${res.data.new_owner_email} is now the owner.`);
        await load();
      }
    } finally {
      setRemovingOwner(false);
    }
  };

  const isSelf = (m: TeamMember) =>
    !!currentMemberEmail && m.email.toLowerCase() === currentMemberEmail.toLowerCase();

  // Who takes over if the owner is removed: the first active admin in the list
  // (the list is oldest-first). The backend makes the real decision.
  const successor = members.find((m) => m.role === "admin" && m.status === "active");

  return (
    <div className="h-full rounded border border-gray-200 bg-white overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BiUserPlus size={16} className="text-gray-500" />
          <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wider">
            Team Access
          </h2>
        </div>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
          {activeCount} / {MAX_MEMBERS} members
        </span>
      </div>

      <div className="p-6 space-y-5">
        <p className="text-sm text-gray-500">
          People below can sign in to this dashboard with their email.
        </p>

        {/* Owner + team — one list, same rows as Lead Email Notifications */}
        <div className="divide-y divide-gray-100 rounded-lg border border-gray-100 overflow-hidden">
          {/* Owner — counts as an admin; any admin can remove them */}
          {owner && (
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
              <div className="min-w-0 flex-1">
                {/* Email only — no name (the company name doesn't change with the owner). */}
                <p className="truncate text-sm font-medium text-gray-900">
                  {owner.email}
                  {!isAdminSession && <span className="ml-1.5 text-xs font-normal text-gray-400">(you)</span>}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <RoleBadge role="admin" />
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  <BiCrown size={13} /> Owner
                </span>
                {isAdminSession && (
                  <button
                    type="button"
                    onClick={() => setRemoveOwnerOpen(true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <BiX size={14} /> Remove
                  </button>
                )}
              </div>
            </div>
          )}

          {members.map((m) => (
            <div key={m.id} className="flex items-center justify-between gap-3 px-4 py-3.5 bg-white">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">
                  {m.email}
                  {isSelf(m) && <span className="ml-1.5 text-xs font-normal text-gray-400">(you)</span>}
                </p>
              </div>

              {/* Status + role + remove */}
              <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
                <StatusBadge status={m.status} />

                {/* Role — a picker for anyone you can manage, a badge otherwise */}
                {m.status !== "revoked" && !isSelf(m) ? (
                  <select
                    value={m.role ?? "member"}
                    onChange={(e) => void handleRoleChange(m, e.target.value as TeamMemberRole)}
                    disabled={actionId === m.id}
                    aria-label={`Role for ${m.email}`}
                    title="Change role"
                    className={`rounded-full border-0 px-2.5 py-0.5 text-xs font-semibold outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 ${ROLE_INFO[m.role ?? "member"].cls}`}
                  >
                    <option value="member">Team member</option>
                    <option value="admin">Admin</option>
                  </select>
                ) : (
                  <RoleBadge role={m.role ?? "member"} />
                )}

                {/* Remove — takes away their access right away */}
                {m.status !== "revoked" && !isSelf(m) && (
                  <button
                    type="button"
                    onClick={() => void handleRemove(m.id)}
                    disabled={actionId === m.id}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <BiX size={14} />
                    {actionId === m.id ? "…" : "Remove"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add form — at the bottom, same as Lead Email Notifications */}
        <div className="rounded-lg border border-gray-100 bg-gray-50 p-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Add a team member
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_auto]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              disabled={adding || atLimit}
              onKeyDown={(e) => e.key === "Enter" && void handleAdd()}
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-50"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as TeamMemberRole)}
              disabled={adding || atLimit}
              aria-label="Role"
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:opacity-50"
            >
              <option value="member">Team member</option>
              <option value="admin">Admin</option>
            </select>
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
              Member limit reached. Remove a member to add someone new.
            </p>
          ) : error ? (
            <p className="text-xs text-red-600">{error}</p>
          ) : (
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">{ROLE_INFO[role].label}:</span>{" "}
              {ROLE_INFO[role].hint}
            </p>
          )}
        </div>

        {/* Remove-owner confirmation */}
        {removeOwnerOpen && owner && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="remove-owner-title"
          >
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl space-y-4">
              <h3 id="remove-owner-title" className="text-base font-semibold text-gray-900">
                Remove the owner?
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-gray-600">
                <li><span className="font-medium text-gray-800">{owner.email}</span> will lose all access and be signed out everywhere.</li>
                <li>
                  <span className="font-medium text-gray-800">
                    {successor ? (isSelf(successor) ? "You" : successor.email) : "The first admin in the list"}
                  </span>{" "}
                  {successor && isSelf(successor) ? "become" : "becomes"} the new owner (first admin in the list).
                </li>
                <li>All chats, leads, settings and billing stay as they are. Invoices go to the new owner.</li>
                <li>The current owner gets an email about this.</li>
                {successor && isSelf(successor) && (
                  <li>You&apos;ll be signed out, then sign in again with your email using a sign-in code.</li>
                )}
              </ul>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRemoveOwnerOpen(false)}
                  disabled={removingOwner}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => void handleRemoveOwner()}
                  disabled={removingOwner}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {removingOwner ? "Removing…" : "Remove owner"}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
