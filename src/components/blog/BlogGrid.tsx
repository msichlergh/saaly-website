import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { BLOG_POSTS } from "@/content/blog";

/**
 * The "Explore all blogs" collection: 3-up at xl, 2-up at md, 1-up on mobile,
 * with a 24px gutter throughout.
 */
export function BlogGrid() {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {BLOG_POSTS.map((post) => (
        <BlogPostCard key={post.title} post={post} />
      ))}
    </ul>
  );
}
