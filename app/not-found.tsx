import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
      <div style={{ font: "800 64px 'Prompt',sans-serif", color: "var(--tx2)" }}>404</div>
      <div style={{ font: "500 16px 'Prompt',sans-serif", color: "var(--txb)" }}>ไม่พบหน้าที่คุณต้องการ</div>
      <Link href="/" style={{ font: "500 13px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "9px 22px", borderRadius: 99, textDecoration: "none" }}>กลับหน้าแรก</Link>
    </div>
  );
}
