import { api } from "@/lib/server-api";
import { card } from "@/lib/ui";
import { thDate, type Post } from "@/lib/types";

export default async function NewsPage() {
  const { posts } = await api<{ posts: Post[] }>("/posts?kind=news");
  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "34px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ font: "700 26px 'Prompt',sans-serif", color: "var(--tx)" }}>ข่าวสาร</div>
      {posts.map((n) => (
        <div key={n.id} style={{ ...card, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ font: "600 10.5px 'Prompt',sans-serif", color: "#fff", background: "#db2777", padding: "3px 10px", borderRadius: 99 }}>{n.cat}</span>
            <span style={{ font: "400 11.5px 'Prompt',sans-serif", color: "var(--mut)" }}>{thDate(n.date)}</span>
          </div>
          <div style={{ font: "600 17px 'Prompt',sans-serif", color: "var(--tx)" }}>{n.title}</div>
          <div style={{ font: "400 13.5px/1.7 'Prompt',sans-serif", color: "var(--txb)" }}>{n.body}</div>
        </div>
      ))}
    </div>
  );
}
