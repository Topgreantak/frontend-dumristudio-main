import Link from "next/link";
import { api } from "@/lib/server-api";
import { card, catBadge, page, CAT_BG } from "@/lib/ui";
import type { Thread } from "@/lib/types";
import { NewThreadButton } from "@/components/NewThreadButton";

const CATS = ["ทั้งหมด", "ประกาศ", "Q&A", "พูดคุย", "ซื้อขาย"];

export default async function BoardPage({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat = "ทั้งหมด" } = await searchParams;
  const { threads } = await api<{ threads: Thread[] }>(`/threads?cat=${encodeURIComponent(cat)}`);

  return (
    <div style={{ ...page, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ font: "700 26px 'Prompt',sans-serif", color: "var(--tx)" }}>เว็บบอร์ด</div>
        <div style={{ marginLeft: "auto" }}><NewThreadButton /></div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CATS.map((c) => {
          const active = c === cat;
          return (
            <Link key={c} href={`/board?cat=${encodeURIComponent(c)}`} style={active
              ? { font: "500 12.5px 'Prompt',sans-serif", color: "#fff", background: c === "ทั้งหมด" ? "#1e40af" : CAT_BG[c], padding: "6px 16px", borderRadius: 99, textDecoration: "none" }
              : { font: "500 12.5px 'Prompt',sans-serif", color: "var(--tx2)", border: "1px solid var(--bd)", padding: "6px 16px", borderRadius: 99, textDecoration: "none" }}>
              {c}
            </Link>
          );
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {threads.map((t) => (
          <Link key={t.id} href={`/board/${t.id}`} style={{ display: "flex", alignItems: "center", gap: 12, ...card, borderRadius: 12, padding: "13px 18px", textDecoration: "none" }}>
            <span style={catBadge(t.cat)}>{t.cat}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1, minWidth: 0 }}>
              <div style={{ font: "500 14px 'Prompt',sans-serif", color: "var(--tx)" }}>{t.pinned ? "📌 " : ""}{t.locked ? "🔒 " : ""}{t.title}</div>
              <span style={{ font: "400 11px 'Prompt',sans-serif", color: "var(--mut)" }}>โดย {t.author}</span>
            </div>
            <span style={{ font: "400 11.5px 'Prompt',sans-serif", color: "var(--mut)" }}>{t.replies} ตอบ</span>
          </Link>
        ))}
      </div>
      <div style={{ font: "400 12px 'Prompt',sans-serif", color: "var(--mut)" }}>สิทธิ์การโพสต์เป็นไปตาม Rank ของสมาชิก (RBAC) — หมวดที่มี 🔒 ต้องการ Rank สูงกว่าของคุณ</div>
    </div>
  );
}
