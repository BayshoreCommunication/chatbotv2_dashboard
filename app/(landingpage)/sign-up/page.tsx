import type { Metadata } from "next";
import SignupPage from "@/components/auth/SignupPage";

// Overrides the (landingpage) layout's index: true — auth pages have no
// indexing value. Page-level metadata wins over the group layout's robots.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

const page = () => {
  return (
    <div>
      <SignupPage />
    </div>
  );
};

export default page;
