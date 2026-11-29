import type { ReactNode } from "react";
import { getOtherPosts } from "@/lib/blogPosts";
import RecentBlogsSidebar from "./RecentBlogsSidebar";

interface BlogPostShellProps {
  slug: string;
  children: ReactNode;
}

export default function BlogPostShell({ slug, children }: BlogPostShellProps) {
  const recentPosts = getOtherPosts(slug, 10);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">{children}</div>
      <aside className="self-start lg:sticky lg:top-28">
        <RecentBlogsSidebar posts={recentPosts} />
      </aside>
    </div>
  );
}
