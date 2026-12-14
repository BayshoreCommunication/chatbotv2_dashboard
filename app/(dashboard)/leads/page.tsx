import { Suspense } from "react";
import { auth } from "@/auth";
import LeadsDetailsView from "@/components/leads/LeadsDetailsView";

const page = async () => {
  const session = await auth();
  const isTeamMember = session?.user?.is_team_member ?? false;

  return (
    <div>
      <Suspense fallback={null}>
        <LeadsDetailsView isTeamMember={isTeamMember} />
      </Suspense>
    </div>
  );
};

export default page;
