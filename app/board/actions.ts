"use server";
import { revalidatePath } from "next/cache";
import { api } from "@/lib/server-api";

export async function createThreadAction(formData: FormData) {
  const cat = String(formData.get("cat") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return;
  await api("/threads", { method: "POST", body: { cat, title, body: String(formData.get("body") ?? "") } });
  revalidatePath("/board");
}

export async function addCommentAction(threadId: string, formData: FormData) {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return;
  await api(`/threads/${threadId}/comments`, { method: "POST", body: { text } });
  revalidatePath(`/board/${threadId}`);
}
