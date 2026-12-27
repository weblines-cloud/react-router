# React Router starter

[![Deploy on Weblines](https://img.shields.io/badge/Deploy%20on-Weblines-25e07a?style=for-the-badge)](https://console.weblines.ir/deploy?repo=https://github.com/weblines-cloud/react-router)

A React Router 8 app in framework mode (server rendering, loaders and actions; the successor of Remix), served by Express, ready to deploy on [Weblines Cloud](https://weblines.ir).

- Listens on `0.0.0.0` and the `PORT` env var (default `3000`).
- Health check path: `/health` (a resource route, `app/routes/health.ts`).
- `server.mjs` replaces `react-router-serve`: it trusts the platform's HTTPS proxy (`trust proxy`), so `request.url` starts with `https://`; compresses responses; caches hashed assets for a year; and closes cleanly on SIGTERM.
- No Google Fonts link: it is slow or blocked for many visitors in Iran and holds the whole page.
- Builds from the `Dockerfile` in this repo; runs as the `node` user.

## Notes

- A form in an index route posts to `/?index`. `<Form method="post">` adds it for you; a hand-written `fetch("/")` gets `405 Method Not Allowed`.
- The notes on the home page live in memory: they reset on restart and aren't shared between instances. Use a database for real data.

## Run locally

```bash
npm install
npm run dev
```

---

<div dir="rtl">

## قالب React Router

قالب آماده‌ی React Router 8 در حالت framework (رندر سمت سرور، loader و action؛ ادامه‌ی Remix) با سرور Express، برای دیپلوی روی [ابر وب‌لاینز](https://weblines.ir).

- روی `0.0.0.0` و پورت متغیر `PORT` گوش می‌دهد (پیش‌فرض `3000`).
- مسیر بررسی سلامت `/health` است.
- `server.mjs` به پروکسی HTTPS ِ پلتفرم اعتماد می‌کند، پس آدرس درخواست در سرور با `https://` شروع می‌شود.
- فونت گوگل حذف شده، چون برای خیلی از بازدیدکننده‌های ایرانی کند یا مسدود است و کل صفحه را نگه می‌دارد.

### دیپلوی

روی دکمه‌ی **Deploy on Weblines** بزنید، یا در کنسول: **سرویس جدید ← اپلیکیشن ← گیت**، آدرس `https://github.com/weblines-cloud/react-router` را بدهید و پورت را `3000` بگذارید.

</div>
