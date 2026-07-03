import Link from "next/link";
import { api } from "@/lib/server-api";
import { card, catBadge } from "@/lib/ui";
import { thDate, type Post, type Settings, type Thread } from "@/lib/types";
import { DonateFab } from "@/components/DonateFab";

export default async function HomePage() {
  const [{ posts }, { threads }, { settings }] = await Promise.all([
    api<{ posts: Post[] }>("/posts"),
    api<{ threads: Thread[] }>("/threads"),
    api<{ settings: Settings }>("/settings"),
  ]);
  const blog = posts.filter((p) => p.kind === "blog").slice(0, 2);
  const news = posts.filter((p) => p.kind === "news").slice(0, 2);
  const hot = threads.slice(0, 3);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "420px 1fr", gap: 26, padding: "34px 28px", maxWidth: 1160, margin: "0 auto", boxSizing: "border-box" }}>
      {/* profile card */}
      <div style={{ ...card, boxShadow: "0 20px 50px rgba(0,0,0,.35)", padding: "30px 26px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, alignSelf: "start" }}>
        <div style={{ font: "700 30px 'Prompt',sans-serif", color: "var(--tx)" }}>{settings.title}</div>
        <div style={{ font: "500 16px 'Prompt',sans-serif", color: "var(--tx2)" }}>{settings.sub}</div>
        <hr style={{ width: "100%", border: "none", borderTop: "2px solid var(--bd)", margin: "4px 0 10px" }} />
        <img src="/DumriStudio.gif" alt="Profile" style={{ width: 160, height: 160, borderRadius: "50%", border: "4px solid var(--bd)", objectFit: "cover", boxShadow: "0 10px 30px rgba(0,0,0,.4)" }} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, justifyContent: "center", marginTop: 10 }}>
          {settings.links.map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noreferrer" style={{ font: "500 12.5px 'Prompt',sans-serif", color: "#fff", background: "#1e40af", padding: "8px 16px", borderRadius: 99, textDecoration: "none" }}>{l.name}</a>
          ))}
        </div>
      </div>

      {/* feed */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
        <SectionHead title="บทความล่าสุด" href="/blog" cta="ดูทั้งหมด →" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {blog.map((p) => (
            <Link key={p.id} href={`/blog/${p.id}`} style={{ ...card, overflow: "hidden", textDecoration: "none" }}>
              <div style={{ height: 104, background: "var(--ph)", display: "grid", placeItems: "center", font: "500 10px ui-monospace,monospace", color: "var(--mut)" }}>cover image</div>
              <div style={{ padding: "13px 16px", display: "flex", flexDirection: "column", gap: 5 }}>
                <span style={{ font: "600 10.5px 'Prompt',sans-serif", color: "var(--tx2)" }}>{p.cat} · {thDate(p.date)}</span>
                <div style={{ font: "500 14px 'Prompt',sans-serif", color: "var(--tx)", lineHeight: 1.45 }}>{p.title}</div>
              </div>
            </Link>
          ))}
        </div>

        <SectionHead title="เว็บบอร์ดกำลังฮอต" href="/board" cta="เข้าบอร์ด →" />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {hot.map((t) => (
            <Link key={t.id} href={`/board/${t.id}`} style={{ display: "flex", alignItems: "center", gap: 12, ...card, borderRadius: 12, padding: "11px 16px", textDecoration: "none" }}>
              <span style={catBadge(t.cat)}>{t.cat}</span>
              <div style={{ font: "400 13.5px 'Prompt',sans-serif", color: "var(--txb)", flex: 1 }}>{t.pinned ? "📌 " : ""}{t.title}</div>
              <span style={{ font: "400 11px 'Prompt',sans-serif", color: "var(--mut)" }}>{t.replies} ตอบ</span>
            </Link>
          ))}
        </div>

        <SectionHead title="ข่าวสาร" href="/news" cta="ทั้งหมด →" />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {news.map((n) => (
            <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 12, ...card, borderRadius: 12, padding: "11px 16px" }}>
              <span style={{ font: "600 10.5px 'Prompt',sans-serif", color: "#fff", background: "#db2777", padding: "3px 10px", borderRadius: 99 }}>ข่าว</span>
              <div style={{ font: "400 13.5px 'Prompt',sans-serif", color: "var(--txb)", flex: 1 }}>{n.title}</div>
              <span style={{ font: "400 11px 'Prompt',sans-serif", color: "var(--mut)" }}>{thDate(n.date)}</span>
            </div>
          ))}
        </div>
      </div>

      <DonateFab />
    </div>
  );
}

function SectionHead({ title, href, cta }: { title: string; href: string; cta: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 4 }}>
      <div style={{ font: "600 17px 'Prompt',sans-serif", color: "var(--tx)" }}>{title}</div>
      <Link href={href} style={{ font: "400 12px 'Prompt',sans-serif", color: "var(--tx2)", textDecoration: "none" }}>{cta}</Link>
    </div>
  );
}
