"use client";
import { useState } from "react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { createThreadAction } from "@/app/board/actions";

const CATS = ["ประกาศ", "Q&A", "พูดคุย", "ซื้อขาย"];

export function NewThreadButton() {
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState("พูดคุย");

  const trigger = (
    <span onClick={() => setOpen(true)} style={{ font: "500 13px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "8px 20px", borderRadius: 99, cursor: "pointer" }}>+ ตั้งกระทู้</span>
  );

  return (
    <>
      <SignedIn>{trigger}</SignedIn>
      <SignedOut>
        <SignInButton mode="modal">{trigger}</SignInButton>
      </SignedOut>

      {open && (
        <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.65)", zIndex: 50, display: "grid", placeItems: "center" }}>
          <form action={async (fd) => { fd.set("cat", cat); await createThreadAction(fd); setOpen(false); }} onClick={(e) => e.stopPropagation()} style={{ background: "var(--card)", border: "1px solid var(--bd)", borderRadius: 18, padding: "30px 34px", display: "flex", flexDirection: "column", gap: 14, width: 440 }}>
            <div style={{ font: "700 19px 'Prompt',sans-serif", color: "var(--tx)" }}>ตั้งกระทู้ใหม่</div>
            <input name="title" placeholder="พิมพ์หัวข้อ…" style={{ background: "var(--inp)", border: "1px solid var(--bd)", borderRadius: 10, color: "var(--tx)", font: "400 13.5px 'Prompt',sans-serif", padding: "10px 14px", outline: "none" }} />
            <textarea name="body" placeholder="รายละเอียด (ไม่บังคับ)…" style={{ background: "var(--inp)", border: "1px solid var(--bd)", borderRadius: 10, color: "var(--tx)", font: "400 13.5px 'Prompt',sans-serif", padding: "10px 14px", minHeight: 70, outline: "none", resize: "vertical" }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CATS.map((c) => (
                <span key={c} onClick={() => setCat(c)} style={cat === c
                  ? { font: "500 12.5px 'Prompt',sans-serif", color: "#fff", background: "#1e40af", padding: "6px 16px", borderRadius: 99, cursor: "pointer" }
                  : { font: "500 12.5px 'Prompt',sans-serif", color: "var(--tx2)", border: "1px solid var(--bd2)", padding: "6px 16px", borderRadius: 99, cursor: "pointer" }}>
                  {c}
                </span>
              ))}
            </div>
            <button type="submit" style={{ font: "500 13px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "10px 26px", borderRadius: 99, cursor: "pointer", alignSelf: "flex-end", border: "none" }}>โพสต์กระทู้</button>
          </form>
        </div>
      )}
    </>
  );
}
