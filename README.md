# سیناکس | Sinakas

مرجع فیلم و سریال فارسی با رابط کاربری RTL و داده‌های [TheMovieDB](https://www.themoviedb.org/).

**[=> مشاهده سایت](https://web-pi-ten-35.vercel.app/)**

![سیناکس](https://img.shields.io/badge/سیناکس-Movie%20%26%20TV%20Reference-e50914?style=for-the-badge&labelColor=0f1014)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-06b6d4?style=for-the-badge&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)

---

## امکانات

- **۶ صفحه**: خانه، جزییات فیلم/سریال، جستجو، براوز ژانر، نمایه دسته‌بندی، واچ‌لیست
- **RTL کامل** با فونت Vazirmatn فارسی
- **تم تیره** الهام‌گرفته از فیلیمو (#0f1014 پس‌زمینه، #e50914 اکسنت قرمز)
- **ریسپانسیو**: موبایل، تبلت، دسکتاپ
- **مرتب‌سازی**: امتیاز IMDb، بازدید، جدیدترین، الفبا
- **واچ‌لیست + علاقه‌مندی** با localStorage (بدون نیاز به لاگین)
- **SEO**: generateMetadata برای هر صفحه جزییات
- **ترجمه ژانرها**: ۲۸ ژانر فارسی با نقشه محلی

## تصاویر

| صفحه اصلی | جزییات فیلم | جستجو |
|:---:|:---:|:---:|
| ![Home](https://github.com/Salehrs/sinakas/raw/main/screenshots/home.png) | ![Detail](https://github.com/Salehrs/sinakas/raw/main/screenshots/detail.png) | ![Search](https://github.com/Salehrs/sinakas/raw/main/screenshots/search.png) |

## نصب و اجرا (لوکال)

1. **پیش‌نیازها**: Node.js 20+، کلید API از [TMDB](https://www.themoviedb.org/settings/api)

2. **کلون و نصب**:
   ```bash
   git clone https://github.com/Salehrs/sinakas.git
   cd sinakas/web
   npm install
   ```

3. **تنظیم کلید API**:
   ```bash
   cp .env.example .env.local
   ```
   کلیدها رو توی `.env.local` پر کن:
   ```
   TMDB_ACCESS_TOKEN=توکن_تو
   TMDB_API_KEY=کلید_تو
   TMDB_LANGUAGE=fa-IR
   ```

4. **اجرا**:
   ```bash
   npm run dev
   ```
   سایت روی `http://localhost:3000` اجرا میشه.

## استقرار (Deploy)

### Vercel (پیشنهادی)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Salehrs/sinakas&root-directory=web&env=TMDB_ACCESS_TOKEN,TMDB_API_KEY,TMDB_LANGUAGE)

1. روی دکمه بالا بزن یا از داشبورد Vercel استفاده کن
2. **Root Directory**: `web`
3. **Environment Variables**:
   | Variable | Value |
   |---|---|
   | `TMDB_ACCESS_TOKEN` | توکن TMDB |
   | `TMDB_API_KEY` | کلید TMDB |
   | `TMDB_LANGUAGE` | `fa-IR` |
4. **Deploy** بزن

### ساختار پروژه

```
sinakas/
├── data/                    # دیتای اسکرپ‌شده از فیلیمو
├── scraper/                 # اسکریپت‌های Playwright
└── web/                     # اپلیکیشن Next.js
    ├── src/
    │   ├── app/             # صفحات (App Router)
    │   ├── components/      # کامپوننت‌ها
    │   ├── hooks/           # استور واچ‌لیست
    │   └── lib/             # TMDB API کلاینت + ابزارها
    └── .env.local           # کلیدهای API (git نمیشه)
```

## تکنولوژی‌ها

| دسته | ابزار |
|---|---|
| Framework | Next.js 16 (App Router) |
| استایل | Tailwind CSS v4 |
| کامپوننت | shadcn/ui (Radix Nova) |
| زبان | TypeScript 5 |
| API | TheMovieDB |
| فونت | Vazirmatn |
| استقرار | Vercel |

## مجوز

MIT License
