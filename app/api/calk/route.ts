import { NextRequest, NextResponse } from "next/server";
import { sendHtmlMail } from "@/lib/mail";

export async function POST(request: NextRequest) {
  const formData = await request.formData();

  const name = String(formData.get("name") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const hid_cam = String(formData.get("hid_cam") ?? "");
  const out_cam = String(formData.get("out_cam") ?? "");
  const inn_cam = String(formData.get("inn_cam") ?? "");
  const rot_cam = String(formData.get("rot_cam") ?? "");
  const sys_type = String(formData.get("sys_type") ?? "");
  const vid_type = String(formData.get("vid_type") ?? "");
  const rec_archive = String(formData.get("rec_archive") ?? "");
  const sys_montag = String(formData.get("sys_montag") ?? "");

  const referer = request.headers.get("referer") ?? "";
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "";

  const html = `
<b>1. Сколько камер вы планируете установить?</b><br>
скрытые: ${escapeHtml(hid_cam)}<br>
уличные: ${escapeHtml(out_cam)}<br>
внутренние: ${escapeHtml(inn_cam)}<br>
поворотные: ${escapeHtml(rot_cam)}<br>
<b>2. Какую систему видеонаблюдения вы хотите использовать?</b><br>
${escapeHtml(sys_type)}<br>
<b>3. Тип видео</b><br>
${escapeHtml(vid_type)}<br>
<b>4. Архив записи</b><br>
${escapeHtml(rec_archive)}<br>
<b>5. Как вы планируете осуществлять монтаж системы?</b><br>
${escapeHtml(sys_montag)}<br>
<hr>
Имя: ${escapeHtml(name)}<br>
Телефон: ${escapeHtml(phone)}<br>
Форма: Быстрый расчет стоимости<br>
Ссылка: ${escapeHtml(referer)}<br>
IP: ${escapeHtml(ip)}
`;

  try {
    await sendHtmlMail("[Новый заказ] Системы видеонаблюдения", html);
  } catch (e) {
    console.error("[calk]", e);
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
