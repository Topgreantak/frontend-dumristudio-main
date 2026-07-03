import { card } from "@/lib/ui";

const STATS = [
  { n: "6+", l: "ปีประสบการณ์ dev" },
  { n: "3", l: "เกมบน Roblox" },
  { n: "1.8k", l: "สมาชิกชุมชน" },
];

export default function AboutPage() {
  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 18, alignItems: "center", textAlign: "center" }}>
      <img src="/DumriStudio.gif" alt="Profile" style={{ width: 140, height: 140, borderRadius: "50%", border: "4px solid var(--bd)", objectFit: "cover" }} />
      <div style={{ font: "700 28px 'Prompt',sans-serif", color: "var(--tx)" }}>นันทภพ ดำริห์ (K0NG)</div>
      <div style={{ font: "400 15px/1.8 'Prompt',sans-serif", color: "var(--txb)", maxWidth: 560 }}>
        Dev &amp; Creator ผู้ก่อตั้ง DumriStudio — พัฒนาเกมบน Roblox, เว็บแอปด้วย Next.js และแบ่งปันความรู้ผ่านบทความและเว็บบอร์ดแห่งนี้
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, width: "100%", marginTop: 10 }}>
        {STATS.map((s) => (
          <div key={s.l} style={{ ...card, padding: 18 }}>
            <div style={{ font: "700 24px 'Prompt',sans-serif", color: "var(--tx)" }}>{s.n}</div>
            <div style={{ font: "400 12px 'Prompt',sans-serif", color: "var(--mut)" }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
