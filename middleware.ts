import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // skip Next internals and static files, run on everything else
    "/((?!_next|.*\\..*).*)",
    "/(api|trpc)(.*)",
  ],
};
