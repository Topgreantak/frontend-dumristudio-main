"use client";
import { useState } from "react";

export function DonateFab() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div onClick={() => setOpen(true)} style={{ position: "fixed", bottom: 24, right: 24, zIndex: 30, font: "500 14px 'Prompt',sans-serif", color: "#fff", background: "#06C755", padding: "11px 26px", borderRadius: 99, cursor: "pointer", boxShadow: "0 6px 20px rgba(6,199,85,.45)" }}>
        Donate
      </div>
      {open && (
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", zIndex: 50, display: "grid", placeItems: "center" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "var(--card)", border: "1px solid var(--bd)", borderRadius: 18, padding: "30px 34px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: 320 }}>
            <div style={{ font: "700 19px 'Prompt',sans-serif", color: "var(--tx)" }}>♥ Donate</div>
            <div style={{ font: "400 12.5px 'Prompt',sans-serif", color: "var(--mut)" }}>สแกน QR เพื่อสนับสนุน DumriStudio</div>
            <img src="/donate-qr.png" alt="Donate QR" style={{ width: 220, borderRadius: 12, background: "#fff", padding: 8, boxSizing: "border-box" }} />
            <span onClick={() => setOpen(false)} style={{ font: "500 12.5px 'Prompt',sans-serif", color: "var(--tx2)", cursor: "pointer" }}>ปิด</span>
          </div>
        </div>
      )}
    </>
  );
}
