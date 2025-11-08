import { NextResponse } from "next/server";
import cloudinary from "cloudinary";

cloudinary = cloudinary.v2 || cloudinary;

export const config = {
  api: { bodyParser: false },
};

export async function POST(req) {
  // We expect a multipart/form-data body. Next.js route handlers don't parse it.
  // Cloudinary is the recommended path; if not configured, return 400 with instructions.
  const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
  const API_KEY = process.env.CLOUDINARY_API_KEY;
  const API_SECRET = process.env.CLOUDINARY_API_SECRET;

  if (!CLOUD_NAME || !API_KEY || !API_SECRET) {
    return NextResponse.json(
      {
        error:
          "CLOUDINARY_* env vars not set. Configure Cloudinary to enable uploads.",
      },
      { status: 400 }
    );
  }

  cloudinary.config({
    cloud_name: CLOUD_NAME,
    api_key: API_KEY,
    api_secret: API_SECRET,
  });

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    // Convert File to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // upload with upload_stream
    const uploadStream = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "ueh_connect" },
          (err, result) => {
            if (err) return reject(err);
            resolve(result);
          }
        );
        stream.end(buffer);
      });

    const result = await uploadStream();
    return NextResponse.json({ url: result.secure_url });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
