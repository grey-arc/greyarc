import { requireAdmin } from "@/lib/requireAdmin";
import connectDB from "@/lib/mongoose";
import PageSection from "@/app/models/PageSection";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { orderedIds } = await req.json();
  await connectDB();

  // Force add the new field explicitly (even if it doesn’t exist)
  const bulkOps = orderedIds.map(({ id, order }) => ({
    updateOne: {
      filter: { _id: id },
      update: { $set: { section_sequence: order + 1 } },
      upsert: false, // never create sections from this endpoint
    },
  }));

  const result = await PageSection.bulkWrite(bulkOps);

  return Response.json({ success: true });
}
