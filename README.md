# STYLE SHOP — internet-do‘kon

Erkaklar, ayollar va bolalar kiyimlari uchun zamonaviy internet-do‘kon.
**Next.js + TypeScript + Tailwind CSS + Supabase + Lucide Icons**, Vercel’da bepul joylashtirishga mos.

## Imkoniyatlar

- Bosh sahifa: hero banner, kategoriyalar, yangi va mashhur mahsulotlar, chegirma banneri
- Do‘kon: qidiruv (nom bo‘yicha), kategoriya / o‘lcham / rang / narx filtrlari, saralash (narx, mashhurlik, yangilik)
- Mahsulot sahifasi: o‘lcham va rang tanlash, soni, chegirma %, o‘xshash mahsulotlar
- Savatcha: sonni o‘zgartirish, o‘chirish, jami narx, bepul yetkazib berish hisoblagichi (500 000 so‘mdan)
- Buyurtma: ism, telefon, manzil, tarkib va jami summa — **barcha tugmalar ishlaydi**
- Admin panel (`/admin`): mahsulot qo‘shish / tahrirlash / o‘chirish, rasm URL yoki fayldan yuklash,
  narx va chegirma, buyurtmalarni ko‘rish va holatini o‘zgartirish (Yangi → Tasdiqlangan → Yuborilgan → Yetkazildi)
- To‘liq responsive (telefon / planshet / kompyuter), demo mahsulotlar tayyor

## Tezkor ishga tushirish (Supabase siz ham ishlaydi)

```bash
npm install
npm run dev        # http://localhost:3000
```

Kalitsiz rejimda do‘kon demo mahsulotlar bilan ishlaydi, ma’lumotlar brauzer
`localStorage`ida saqlanadi — admin paneldagi o‘zgarishlar ham saqlab qolaveradi.
Admin paroli: **`admin123`** (demo).

## Supabase ulash (real baza)

1. [supabase.com](https://supabase.com)da yangi loyiha yarating (bepul).
2. **SQL Editor** → `supabase/schema.sql` mazmunini yapishtiring → **Run**.
   (jadvallar, RLS siyosatlari va 3 ta demo mahsulot yaratiladi)
3. **Project Settings → API**dan `Project URL` va `anon public` kalitni oling.
4. `.env.local` yarating (`.env.example`ga qarang):

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ.....
NEXT_PUBLIC_ADMIN_PASSWORD=kuchli-parolingiz
```

5. Serverni qayta ishga tushiring: `npm run dev`

> ⚠️ `SUPABASE_SERVICE_ROLE_KEY`ni **hech qachon** frontendga yozmang — loyiha faqat
> `anon` kalit ishlatadi, yozish huquqlari RLS bilan cheklangan.

## Vercelga joylashtirish (bepul)

1. Loyihani GitHubga yuklang (quyida).
2. [vercel.com](https://vercel.com) → **Add New → Project** → shu repozitoriyni tanlang.
3. **Environment Variables** bo‘limiga `.env.local`dagi uchala o‘zgaruvchini kiriting.
4. **Deploy** — tayyor! Har bir `git push`dan keyin avtomatik yangilanadi.

## GitHubga yuklash

```bash
git init
git add .
git commit -m "STYLE SHOP internet-do'koni"
git branch -M main
git remote add origin https://github.com/<username>/style-shop.git
git push -u origin main
```

(Bu papkada `git init` va birinchi commit allaqachon qilingan bo‘lishi mumkin —
`git status` bilan tekshirib, remote qo‘shib push qiling.)

## Loyiha tuzilishi

```
app/                  Sahifalar (bosh, do‘kon, mahsulot, savatcha, checkout, admin)
components/           Header, Footer, ProductCard, AdminNav
lib/
  types.ts            Tiplar + narx formatlash
  demo-products.ts    12 ta demo mahsulot
  data.ts             Ma'lumotlar qatlami: Supabase <-> localStorage fallback
  supabase.ts         Supabase klient (faqat anon key)
  store.tsx           Savatcha konteksti (localStorage)
middleware.ts         /admin/* himoyasi (cookie tekshiruvi)
supabase/schema.sql   Jadvallar + RLS + seed
```

## Xavfsizlik eslatmalari

- `/admin/*` sahifalari middleware orqali cookie tekshiruvidan o‘tadi.
- Supabase’da RLS yoqilgan: mahsulotlarni hamma o‘qiydi, yozish faqat `authenticated`ga;
  buyurtmalarni anonim faqat yaratadi, o‘qish faqat adminga.
- **Production uchun:** `NEXT_PUBLIC_ADMIN_PASSWORD`ni kuchli parolga o‘zgartiring
  va so‘ngra Supabase Auth (email+parol)ga o‘ting — schema.sql dagi
  `authenticated` siyosatlari shunga tayyor.
- Maxfiy `service_role` kaliti frontend kodida umuman ishlatilmaydi.

## Buyruqlar

```bash
npm run dev     # ishlab chiqish
npm run build   # production build
npm run start   # production server
```
