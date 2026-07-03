import { api } from "@/lib/server-api";
import { card, page, pfBadge } from "@/lib/ui";
import type { Work } from "@/lib/types";

export default async function PortfolioPage() {
  const { works } = await api<{ works: Work[] }>("/portfolio");
  return (
    <div style={{ ...page, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ font: "700 26px 'Prompt',sans-serif", color: "var(--tx)" }}>ผลงาน</div>
      <div style={{ font: "400 13px 'Prompt',sans-serif", color: "var(--mut)" }}>รวมโปรเจกต์และงานสร้างสรรค์ของ DumriStudio</div>
      {works.length === 0 ? (
        <div style={{ ...card, border: "1px dashed var(--bd)", padding: 40, textAlign: "center", font: "400 13.5px 'Prompt',sans-serif", color: "var(--mut)" }}>ยังไม่มีผลงาน — เพิ่มได้จาก Backend</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {works.map((w) => (
            <div key={w.id} style={{ ...card, borderRadius: 16, overflow: "hidden" }}>
              <div style={{ height: 170, background: "var(--ph)", display: "grid", placeItems: "center", font: "500 10px ui-monospace,monospace", color: "var(--mut)" }}>{w.tag.toLowerCase()} screenshot</div>
              <div style={{ padding: "15px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={pfBadge(w.tag)}>{w.tag}</span>
                  <span style={{ font: "400 11px 'Prompt',sans-serif", color: "var(--mut)" }}>{w.year}</span>
                </div>
                <div style={{ font: "500 15px 'Prompt',sans-serif", color: "var(--tx)", lineHeight: 1.45 }}>{w.title}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
