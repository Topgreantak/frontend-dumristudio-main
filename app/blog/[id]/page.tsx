import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "@/lib/server-api";
import { ApiError } from "@/lib/api-client";
import { thDate, type Post } from "@/lib/types";

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let post: Post;
  try {
    post = await api<Post>(`/posts/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "34px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
      <Link href="/blog" style={{ font: "500 13px 'Prompt',sans-serif", color: "var(--tx2)", textDecoration: "none" }}>← กลับไปหน้าบทความ</Link>
      <span style={{ font: "600 11px 'Prompt',sans-serif", color: "var(--tx2)" }}>{post.cat} · {thDate(post.date)} · อ่าน {post.mins} นาที</span>
      <div style={{ font: "700 30px/1.3 'Prompt',sans-serif", color: "var(--tx)" }}>{post.title}</div>
      <div style={{ height: 220, background: "var(--ph)", borderRadius: 14, border: "1px solid var(--bd)", display: "grid", placeItems: "center", font: "500 10px ui-monospace,monospace", color: "var(--mut)" }}>cover image</div>
      {post.paras.map((para, i) => (
        <p key={i} style={{ font: "400 15px/1.85 'Prompt',sans-serif", color: "var(--txb)", margin: 0 }}>{para}</p>
      ))}
    </div>
  );
}
