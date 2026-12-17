import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name:  process.env.CLOUDINARY_CLOUD_NAME,
  api_key:     process.env.CLOUDINARY_API_KEY,
  api_secret:  process.env.CLOUDINARY_API_SECRET,
  secure:      true,
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return new NextResponse(null, { status: 404 });

  const { folder, public_id, tags, context } = await req.json() as {
    folder:     string;
    public_id?: string;
    tags?:      string[];
    context?:   string;
  };

  if (!folder) {
    return NextResponse.json({ error: "folder is required" }, { status: 400 });
  }

  const timestamp = Math.round(Date.now() / 1000);

  // All params sent in the upload must be included in the signature —
  // Cloudinary rejects (401) any upload param that isn't signed.
  const params: Record<string, string | number> = {
    folder,
    timestamp,
    ...(public_id          ? { public_id }          : {}),
    ...(tags?.length       ? { tags: tags.join(",") } : {}),
    ...(context            ? { context }             : {}),
  };

  const signature = cloudinary.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET!
  );

  return NextResponse.json({
    signature,
    timestamp,
    api_key:    process.env.CLOUDINARY_API_KEY,
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  });
}
