import Link from "next/link";
import { api } from "@/lib/server-api";
import { card, page } from "@/lib/ui";
import { thDate, type Post } from "@/lib/types";

export default async function BlogPage() {
  const { posts } = await api<{ posts: Post[] }>("/posts?kind=blog");
  return (
    <div style={{ ...page, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ font: "700 26px 'Prompt',sans-serif", color: "var(--tx)" }}>บทความ</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {posts.map((p) => (
          <Link key={p.id} href={`/blog/${p.id}`} style={{ ...card, overflow: "hidden", textDecoration: "none" }}>
            <div style={{ height: 130, background: "var(--ph)", display: "grid", placeItems: "center", font: "500 10px ui-monospace,monospace", color: "var(--mut)" }}>cover image</div>
            <div style={{ padding: "15px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
              <span style={{ font: "600 10.5px 'Prompt',sans-serif", color: "var(--tx2)" }}>{p.cat} · {thDate(p.date)}</span>
              <div style={{ font: "500 15px 'Prompt',sans-serif", color: "var(--tx)", lineHeight: 1.45 }}>{p.title}</div>
              <span style={{ font: "400 11.5px 'Prompt',sans-serif", color: "var(--mut)" }}>อ่าน {p.mins} นาที · {p.views} views</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
