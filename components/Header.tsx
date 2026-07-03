"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignInButton, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { label: "หน้าแรก", href: "/" },
  { label: "บทความ", href: "/blog" },
  { label: "เว็บบอร์ด", href: "/board" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ผลงาน", href: "/portfolio" },
  { label: "เกี่ยวกับ", href: "/about" },
];

const pill = (active: boolean): React.CSSProperties => ({
  font: "500 13px 'Prompt',sans-serif",
  color: active ? "#fff" : "var(--tx2)",
  background: active ? "#1e40af" : "transparent",
  padding: "7px 16px",
  borderRadius: 99,
  textDecoration: "none",
  whiteSpace: "nowrap",
});

export function Header() {
  const pathname = usePathname();
  const { isSignedIn } = useUser();

  // On first sign-in, exchange the Clerk identity for a Dumri RSA session cookie.
  useEffect(() => {
    if (isSignedIn && !document.cookie.includes("dumri_session")) {
      fetch("/api/session", { method: "POST" }).catch(() => {});
    }
  }, [isSignedIn]);

  return (
    <header style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", padding: "14px 20px", borderBottom: "1px solid var(--bd)", position: "sticky", top: 0, background: "var(--card)", backdropFilter: "blur(10px)", zIndex: 20 }}>
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <img src="/DumriStudio.gif" alt="DumriStudio" style={{ width: 34, height: 34, borderRadius: "50%", border: "2px solid var(--bd)", objectFit: "cover" }} />
        <div style={{ font: "700 17px 'Prompt',sans-serif", color: "var(--tx)" }}>DumriStudio</div>
      </Link>
      <nav style={{ display: "flex", gap: 2, marginLeft: 4 }}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} style={pill(pathname === n.href)}>{n.label}</Link>
        ))}
      </nav>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
        <ThemeToggle />
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <span style={{ font: "500 13px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "8px 20px", borderRadius: 99, cursor: "pointer", boxShadow: "0 2px 10px rgba(37,99,235,.35)" }}>เข้าสู่ระบบ</span>
          </SignInButton>
        </SignedOut>
      </div>
    </header>
  );
}
