import connectDB from "@/lib/mongoose";
import Contact from "@/app/models/Contactdata";
import { requireAdmin } from "@/lib/requireAdmin";

export const dynamic = "force-dynamic";

// GET: the enquiry list. Signed-in admins only.
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    await connectDB();
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return Response.json(contacts, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Error fetching contacts");
    return Response.json(
      { error: "Failed to fetch contacts" },
      { status: 500 }
    );
  }
}

const LIMITS = { name: 200, email: 254, company: 300, phone: 40, message: 8000 };

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// POST: public Contact and Careers forms. Saves the enquiry and answers only
// { ok: true }, so a visitor can never read back what is stored.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const data = {
    name: clean(body?.name, LIMITS.name),
    email: clean(body?.email, LIMITS.email).toLowerCase(),
    company: clean(body?.company, LIMITS.company),
    phone: clean(body?.phone, LIMITS.phone),
    message: clean(body?.message, LIMITS.message),
  };

  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email) || !data.phone || !data.message) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    await connectDB();
    const existing = await Contact.findOne({ email: data.email });

    if (existing) {
      // Same email wrote before: keep the earlier message and add the new
      // one under it, instead of replacing it.
      const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
      const merged = `${existing.message || ""}\n\n--- New message ${stamp} UTC ---\n${data.message}`;
      await Contact.updateOne(
        { _id: existing._id },
        {
          $set: {
            name: data.name,
            company: data.company || existing.company,
            phone: data.phone,
            message: merged.slice(-50000),
          },
        }
      );
    } else {
      await Contact.create(data);
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Error saving contact");
    return Response.json({ error: "Could not save" }, { status: 500 });
  }
}
