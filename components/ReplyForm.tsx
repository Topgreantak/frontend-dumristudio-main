"use client";
import { addCommentAction } from "@/app/board/actions";

export function ReplyForm({ threadId }: { threadId: string }) {
  return (
    <form action={addCommentAction.bind(null, threadId)} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <textarea name="text" placeholder="พิมพ์ความคิดเห็นของคุณ…" style={{ flex: 1, background: "var(--inp)", border: "1px solid var(--bd)", borderRadius: 12, color: "var(--tx)", font: "400 13.5px 'Prompt',sans-serif", padding: "12px 14px", minHeight: 64, resize: "vertical", outline: "none" }} />
      <button type="submit" style={{ font: "500 13px 'Prompt',sans-serif", color: "#fff", background: "linear-gradient(90deg,#2563eb,#60a5fa)", padding: "10px 22px", borderRadius: 99, cursor: "pointer", flex: "none", border: "none" }}>ส่งคำตอบ</button>
    </form>
  );
}
