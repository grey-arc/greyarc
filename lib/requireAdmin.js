import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

// Returns null when the caller is a signed-in admin, or a 401 response to
// return straight away when they are not. Use at the top of every API
// handler that reads private data or changes site content.
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (session?.user?.email) return null;
  return Response.json(
    { error: "Sign in required" },
    { status: 401, headers: { "Cache-Control": "no-store" } }
  );
}
