import { NextResponse } from "next/server";
import { getStaticQrUrl } from "../../../../lib/vnpay";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const receiverId = searchParams.get("receiverId") || "default";
    const qrImageUrl = getStaticQrUrl(receiverId);
    return NextResponse.json({ qrImageUrl });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
