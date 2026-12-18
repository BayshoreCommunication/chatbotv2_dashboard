import { auth } from "@/auth";
import { isRestrictedTeamMember } from "@/lib/teamRole";
import UserDetails from "@/components/userSettings/UserDetails";

export default async function UserSettingsPage() {
  const session = await auth();
  // Admins get the owner's full access; only plain members are restricted.
  const isTeamMember = isRestrictedTeamMember(session?.user);

  return (
    <div>
      <UserDetails
        isTeamMember={isTeamMember}
        currentMemberEmail={session?.user?.team_member_email ?? null}
      />
    </div>
  );
}
