import { NextResponse } from "next/server";
import { connect } from "../../../../lib/db";
import Task from "../../../../models/task";
import { sendMail } from "../../../../lib/mailer";

export async function POST(req) {
  try {
    const body = await req.json();
    // basic validation
    if (!body.title || !body.client?.email || !body.client?.fullName) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    await connect();
    const t = await Task.create({
      title: body.title,
      subject: body.subject,
      price: body.price || 0,
      helperId: body.helperId,
      proofUrl: body.proofUrl,
      client: body.client,
    });

    // send a confirmation email to client (best-effort)
    try {
      await sendMail({
        to: body.client.email,
        subject: `Xác nhận yêu cầu: ${body.title}`,
        text: `Chúng tôi đã nhận yêu cầu của bạn (${body.title}). Mã: ${t._id}`,
      });
    } catch (e) {
      console.warn("sendMail failed", e);
    }

    return NextResponse.json(t);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
