import Link from "next/link";
import { notFound } from "next/navigation";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { api } from "@/lib/server-api";
import { ApiError } from "@/lib/api-client";
import { card, catBadge, rankBadge } from "@/lib/ui";
import type { Thread } from "@/lib/types";
import { ReplyForm } from "@/components/ReplyForm";

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let thread: Thread;
  try {
    thread = await api<Thread>(`/threads/${id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "34px 28px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
      <Link href="/board" style={{ font: "500 13px 'Prompt',sans-serif", color: "var(--tx2)", textDecoration: "none" }}>← กลับไปเว็บบอร์ด</Link>
      <div style={{ ...card, borderRadius: 16, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={catBadge(thread.cat)}>{thread.cat}</span>
          <span style={{ font: "400 11.5px 'Prompt',sans-serif", color: "var(--mut)" }}>โดย {thread.author}</span>
        </div>
        <div style={{ font: "600 22px/1.4 'Prompt',sans-serif", color: "var(--tx)" }}>{thread.title}</div>
        <p style={{ font: "400 14.5px/1.8 'Prompt',sans-serif", color: "var(--txb)", margin: 0 }}>{thread.body}</p>
      </div>

      <div style={{ font: "600 15px 'Prompt',sans-serif", color: "var(--tx)" }}>ความคิดเห็น ({thread.replies})</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {thread.comments.map((c, i) => (
          <div key={i} style={{ ...card, border: "1px solid var(--bd2)", borderRadius: 12, padding: "14px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ font: "500 12.5px 'Prompt',sans-serif", color: "var(--tx2)" }}>{c.author}</span>
              <span style={rankBadge(c.rank)}>{c.rank}</span>
            </div>
            <div style={{ font: "400 13.5px/1.7 'Prompt',sans-serif", color: "var(--txb)" }}>{c.text}</div>
          </div>
        ))}
      </div>

      {!thread.locked && (
        <>
          <SignedIn><ReplyForm threadId={thread.id} /></SignedIn>
          <SignedOut>
            <div style={{ ...card, border: "1px dashed var(--bd)", borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ font: "400 13px 'Prompt',sans-serif", color: "var(--mut)", flex: 1 }}>เข้าสู่ระบบเพื่อร่วมแสดงความคิดเห็น</span>
              <SignInButton mode="modal">
                <span style={{ font: "500 12.5px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "7px 18px", borderRadius: 99, cursor: "pointer" }}>เข้าสู่ระบบ</span>
              </SignInButton>
            </div>
          </SignedOut>
        </>
      )}
    </div>
  );
}
