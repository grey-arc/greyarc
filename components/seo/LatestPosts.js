import Link from "next/link";

// Server-rendered list of the latest published blog posts, so individual
// posts are linked from the home page and field guides, not only from
// /blogs. Posts live in the CMS (MongoDB). If the database can't be
// reached, the section is simply left out and the page still renders.
async function getPosts(limit) {
  try {
    const { default: connectDB } = await import("@/lib/mongoose");
    const { default: Blog } = await import("@/app/models/Blog");
    await connectDB();
    const posts = await Blog.find(
      { active: true, published: true, author: { $ne: "services" } },
      "title slug excerpt"
    )
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return posts.map((p) => ({ title: p.title, slug: p.slug, excerpt: p.excerpt || "" }));
  } catch (err) {
    console.error("LatestPosts: could not load posts", err?.message);
    return [];
  }
}

export default async function LatestPosts({ limit = 5, heading = "Reading from the field", tint = false }) {
  const posts = await getPosts(limit);
  if (!posts.length) return null;
  return (
    <section className={tint ? "band-tint" : undefined} aria-label="Latest articles">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">From the blog</p>
          <h2>{heading}</h2>
        </div>
        <ul className="rel-links post-links">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blogs/${p.slug}`}>{p.title}</Link>
              {p.excerpt && <span>{p.excerpt}</span>}
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 18 }}>
          <Link className="btn btn-line" href="/blogs">All articles →</Link>
        </p>
      </div>
    </section>
  );
}
