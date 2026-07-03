import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { apiWithCookie } from "@/lib/server-api";

// POST /api/session — exchange the signed-in Clerk user for a Dumri RSA session.
export async function POST() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "not signed in" }, { status: 401 });

  const { data, setCookie } = await apiWithCookie<{ user: unknown }>("/auth/sync", {
    method: "POST",
    body: {
      clerkId: user.id,
      name: user.fullName ?? user.username ?? user.firstName ?? "Member",
      email: user.primaryEmailAddress?.emailAddress ?? "",
    },
  });

  const res = NextResponse.json(data);
  if (setCookie) res.headers.set("set-cookie", setCookie);
  return res;
}
