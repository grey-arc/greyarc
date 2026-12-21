import { createUploadthing } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

const f = createUploadthing();

export const ourFileRouter = {
  imageUploader: f({ image: { maxFileSize: "1MB" } })
    // Only a signed-in admin may upload images.
    .middleware(async () => {
      const session = await getServerSession(authOptions);
      if (!session?.user?.email) throw new UploadThingError("Unauthorized");
      return { by: session.user.email };
    })
    .onUploadComplete(async ({ file }) => {
      return { fileUrl: file.url };
    }),
};
