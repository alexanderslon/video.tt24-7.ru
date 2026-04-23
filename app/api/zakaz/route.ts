import { NextRequest, NextResponse } from "next/server";
import { sendHtmlMail } from "@/lib/mail";

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const name = String(formData.get("name") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const email = String(formData.get("email") ?? "");
  const system_info = String(formData.get("system_info") ?? "");
  const action = String(formData.get("_action") ?? "");

  const referer = request.headers.get("referer") ?? "";
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "";

  const html = `
<b>Клиент:</b><br>
Имя: ${escapeHtml(name)}<br>
Телефон: ${escapeHtml(phone)}<br>
E-mail: ${escapeHtml(email)}<br>
<hr>
Форма: ${escapeHtml(system_info)}<br>
_action: ${escapeHtml(action)}<br>
Ссылка: ${escapeHtml(referer)}<br>
IP: ${escapeHtml(ip)}
`;

  try {
    await sendHtmlMail("[Новый заказ] Системы видеонаблюдения", html);
  } catch (e) {
    console.error("[zakaz]", e);
    return new NextResponse("Ошибка отправки", { status: 500 });
  }

  const isAjax =
    request.headers.get("x-requested-with") === "XMLHttpRequest";
  if (isAjax) {
    return new NextResponse("OK", {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return NextResponse.redirect(new URL("/success", request.url), 303);
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
