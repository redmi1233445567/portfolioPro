import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, projectType, details } = await req.json();

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      return NextResponse.json(
        { error: "إعدادات تليجرام غير مكتملة في متغيرات البيئة" },
        { status: 500 }
      );
    }

    const messageText = [
      "📩 رسالة جديدة من البورتفوليو:",
      "",
      `👤 الاسم: ${name}`,
      `📧 البريد: ${email}`,
      `💼 نوع المشروع: ${projectType}`,
      `📝 التفاصيل:\n${details}`,
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: messageText,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.ok) {
      return NextResponse.json(
        { error: data?.description || "فشل إرسال الرسالة إلى تليجرام" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ غير متوقع أثناء الإرسال" },
      { status: 500 }
    );
  }
}