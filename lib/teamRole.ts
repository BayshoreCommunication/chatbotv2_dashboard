/**
 * Team roles: a team member signs in to the owner's account and is either
 *  - "admin"  — same access as the owner, billing and team management included
 *  - "member" — dashboard only (no billing, no team management)
 *
 * Every place that used to hide owner-only things from "team members" now
 * hides them only from plain members. The backend re-checks the role live on
 * every request, so this is only for what the UI shows.
 */
export type TeamRole = "admin" | "member";

export function isRestrictedTeamMember(
  user: { is_team_member?: boolean; team_role?: string | null } | null | undefined,
): boolean {
  return user?.is_team_member === true && user?.team_role !== "admin";
}
