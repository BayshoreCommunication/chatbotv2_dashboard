import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blogPosts";

interface RecentBlogsSidebarProps {
  posts: BlogPost[];
}

export default function RecentBlogsSidebar({ posts }: RecentBlogsSidebarProps) {
  if (posts.length === 0) return null;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-base font-extrabold tracking-tight text-thunder-black">
        Recent Blogs
      </h2>
      <ul className="divide-y divide-gray-100">
        {posts.map((post) => (
          <li key={post.slug} className="py-3 first:pt-0 last:pb-0">
            <Link href={`/blog/${post.slug}`} className="group flex gap-3">
              <div
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br ${post.gradient}`}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-thunder-black transition-colors group-hover:text-primary-dark">
                  {post.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {post.date} · {post.readTime}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/blog"
        className="mt-4 inline-block text-sm font-bold text-primary-dark hover:underline"
      >
        View all blogs →
      </Link>
    </div>
  );
}
