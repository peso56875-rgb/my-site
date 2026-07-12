# PESO — Crafting Digital Universes

بورتفوليو إبداعي متعدد الصفحات لـ **Mohamed Abdo (PESO / بيسو)**، مطور Full Stack. يجمع المشروع بين اتجاه فني سينمائي، هوية عربية/إنجليزية، هندسة واجهات نظيفة، ووضعين لونيين متكاملين.

## الهدف

تقديم PESO كصانع منتجات رقمية متكاملة، وليس مجرد منفذ كود، من خلال تجربة مستقلة لكل محور: البداية، القصة والمهارات، المشروعات، والتواصل.

## الميزات المكتملة

- أربع صفحات مستقلة ومترابطة بنفس نظام التصميم.
- Home سينمائية مع صورة PESO، Hero متحرك، وبوابات لباقي الصفحات.
- About مخصصة للقصة، الإحصائيات، Skill Orbit، الخبرة، والشهادات.
- Projects تحتوي على خمس تجارب مصممة بالكامل داخل الواجهة.
- إضافة مشروع **TRIDOMX.com** كبطاقة تجارة إلكترونية رئيسية ورابط مباشر للموقع الحي.
- Contact مخصصة مع قنوات البريد وWhatsApp والهاتف وFacebook.
- Dark mode ولايت مود أبيض منقط بالأسود، مع حفظ الاختيار في `localStorage` بين الصفحات.
- زر تغيير الثيم في الهيدر على جميع الصفحات.
- Intro جديد لكلمة PESO بخط Bungee Shade، وكل حرف بلون مستقل.
- Font Awesome Free 6.7.2 من jsDelivr للأيقونات الصحيحة.
- أيقونات مخصصة للبريد والهاتف وWhatsApp وFacebook وAWS وReact وقواعد البيانات.
- Preloader مستقل لكل صفحة، custom cursor، magnetic interactions، Canvas particles، reveal animations.
- تنقل Desktop وموبايل متكامل مع حالة Active واضحة.
- دعم `prefers-reduced-motion`، لوحة المفاتيح، skip links، ARIA، وHTML دلالي.
- تصميم responsive للموبايل والتابلت والشاشات الكبيرة.
- SEO metadata وعناوين وأوصاف مستقلة لكل صفحة.

## صفحات ومسارات الدخول

| المسار | الصفحة | المعاملات |
|---|---|---|
| `/` أو `index.html` | Home — الهوية والانطباع الأول وأحدث مشروع | لا يوجد |
| `about.html` | About — القصة والمهارات والخبرة والشهادات | لا يوجد |
| `projects.html` | Projects — خمسة مشروعات وتجارب mockup | لا يوجد |
| `contact.html` | Contact — قنوات التواصل وخطوات بدء المشروع | لا يوجد |

## الروابط الخارجية

- TRIDOMX: `https://tridomx.com`
- WhatsApp: `https://wa.me/201205201537`
- Facebook: `https://www.facebook.com/mohamed.abdo.854579`
- Email: `mailto:ma9751252@gmail.com`
- Phone: `tel:+201205201537`

## هيكل المشروع

```text
index.html
about.html
projects.html
contact.html
css/
  style.css
js/
  main.js
images/
  peso-portrait.jpg
README.md
```

## التقنيات والمكتبات

- HTML5 دلالي
- CSS3 مخصص بالكامل بدون Templates أو UI frameworks
- Vanilla JavaScript
- Canvas API
- Intersection Observer
- Web Animations API
- Font Awesome Free 6.7.2 عبر jsDelivr
- Google Fonts: Bungee Shade، Manrope، DM Mono، Noto Kufi Arabic

## نظام الثيم

- الوضع الافتراضي: Dark.
- الوضع البديل: Light بخلفية بيضاء ونمط نقاط سوداء.
- الثيم المختار يُحفظ في `localStorage` تحت المفتاح `peso-theme`.
- يتم تحديث لون المتصفح `theme-color` وأيقونة الزر تلقائيًا.

## البيانات والتخزين

- لا توجد قاعدة بيانات أو Table API في النسخة الحالية.
- لا توجد نماذج Backend أو بيانات حساسة.
- `localStorage` مستخدم فقط لحفظ تفضيل الوضع اللوني.
- محتوى الخبرات والمشروعات ثابت داخل صفحات HTML.
- الصورة الشخصية محفوظة محليًا في `images/peso-portrait.jpg`.

## حالة المشروعات

- TRIDOMX يفتح الرابط الحي في تبويب جديد.
- المشروعات الأربعة الأخرى تعرض تنبيهًا بأن دراسة الحالة التفصيلية ستتوفر قريبًا.

## ميزات غير منفذة بعد

- صفحات Case Study مستقلة لكل مشروع.
- نموذج Contact محفوظ في Table API؛ التواصل الحالي مباشر عبر الروابط.
- صور أو لقطات أصلية من لوحات تحكم المشروعات الأخرى.
- تكامل GitHub أو نشاط برمجي حي.
- رابط Production للبورتفوليو؛ غير متاح حتى النشر.
- API endpoints: لا توجد في المشروع الحالي.

## خطوات تطوير مقترحة

1. إنشاء Case Study مستقلة لمشروع TRIDOMX وباقي المنتجات.
2. استبدال mockups التخيلية بلقطات حقيقية عند توفرها.
3. إضافة نموذج Project Brief مع Table API لتجميع طلبات العملاء.
4. إضافة رابط الإنتاج إلى Open Graph وREADME بعد النشر.
5. تشغيل Lighthouse على بيئة الإنتاج ومراجعة Core Web Vitals.

## الاختبار

تم فتح واختبار الصفحات الأربع في متصفح آلي بعد التحديث. لا توجد أخطاء Console ظاهرة في Home أو About أو Projects أو Contact.

## التشغيل محليًا

افتح `index.html` مباشرة أو استخدم أي static file server. لا توجد dependencies محلية أو build step مطلوبة.
