# الكومبيس - موقع الأخبار العربي

موقع إخباري عربي حديث مبني باستخدام Next.js و Tailwind CSS مع تصميم تفاعلي وأنيق.

## المميزات

- 🌙 **وضع الظلام/النهار**: تفعيل سلس بين الوضعين
- 📱 **تصميم متجاوب**: يعمل بشكل مثالي على جميع الأجهزة
- ⚡ **أداء محسّن**: استخدام Next.js Image و SSR
- 🎨 **رسوم متحركة سلسة**: استخدام Framer Motion
- 🔤 **خطوط عربية جميلة**: استخدام خط Tajawal
- 📰 **محتوى عربي كامل**: تصميم RTL كامل

## التقنيات المستخدمة

- **Next.js 14** - إطار عمل React مع App Router
- **TypeScript** - للبرمجة الآمنة
- **Tailwind CSS** - لتصميم الواجهة
- **Framer Motion** - للرسوم المتحركة
- **next-themes** - لإدارة الوضع الداكن/الفاتح

## التثبيت والتشغيل

1. تثبيت المتطلبات:
```bash
npm install
```

2. تشغيل المشروع في وضع التطوير:
```bash
npm run dev
```

3. فتح المتصفح على:
```
http://localhost:3000
```

## بناء المشروع للإنتاج

```bash
npm run build
npm start
```

## هيكل المشروع

```
├── app/                    # صفحات Next.js (App Router)
│   ├── layout.tsx         # التخطيط الرئيسي
│   ├── page.tsx           # الصفحة الرئيسية
│   ├── category/[name]/   # صفحات الفئات
│   ├── article/[slug]/    # صفحات المقالات
│   └── not-found.tsx      # صفحة 404
├── components/            # المكونات القابلة لإعادة الاستخدام
│   ├── Navbar.tsx        # شريط التنقل
│   ├── Ticker.tsx        # شريط الأخبار العاجلة
│   ├── NewsCard.tsx      # بطاقة الأخبار
│   ├── VideoCard.tsx     # بطاقة الفيديو
│   ├── CategoryList.tsx  # قائمة الفئات
│   ├── Footer.tsx        # التذييل
│   ├── AdCard.tsx        # بطاقة الإعلان
│   ├── ShareButtons.tsx  # أزرار المشاركة
│   └── ThemeProvider.tsx # موفر الوضع الداكن/الفاتح
├── data/                 # البيانات
│   └── articles.json     # بيانات المقالات
└── styles/               # الأنماط
    └── globals.css       # الأنماط العامة
```

## الصفحات المتاحة

- `/` - الصفحة الرئيسية
- `/category/[name]` - صفحة الفئة
- `/article/[slug]` - صفحة المقال

## التخصيص

### تغيير الخط

يمكنك تغيير الخط العربي في `styles/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;700;900&display=swap');
```

### إضافة مقالات جديدة

أضف مقالات جديدة في `data/articles.json` باتباع نفس البنية.

## الأداء

المشروع محسّن للأداء مع:
- تحسين الصور باستخدام `next/image`
- Server-Side Rendering (SSR)
- Lazy loading للصور
- تحسين الخطوط

## الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

