# VIDEO24-7 (Next.js)

Лендинг перенесён с HTML/PHP: разметка и ассеты в `legacy/` и `public/`, страницы собираются в `app/`.

## Запуск

```bash
npm install
npm run dev
```

Открыть [http://localhost:3000](http://localhost:3000).

Продакшен: `npm run build` и `npm run start` (нужен Node.js на сервере или хостинг вроде Vercel).

## Почта

Скопируйте `.env.example` в `.env.local` и задайте SMTP. Без `SMTP_HOST` заявки не уходят на почту, но формы в браузере получают успешный ответ (как при старом PHP на хостинге с `mail()`).

## Структура

- `app/page.tsx`, `installation`, `services` — контент из `legacy/*.html` через `LegacyHtml`.
- `app/api/zakaz`, `app/api/calk` — приём форм (раньше `zakaz.php`, `calk.php`).
- `public/images`, `public/storage` — статика.
