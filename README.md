# 📚 مكتبة القراءة - Books Library

موقع متكامل لإدارة وعرض الكتب باستخدام **HTML, CSS, JavaScript, PHP**

## 🎨 المميزات

- ✅ تصميم عصري وبسيط بألوان هادئة
- ✅ **Responsive 100% لكل الشاشات** (موبايل، تابلت، لابتوب، ديسكتوب، شاشات كبيرة)
- ✅ **🌙 الوضع الليلي (Dark Mode)** مع حفظ تلقائي للإعداد
- ✅ **12 صورة حقيقية لأغلفة الكتب**
- ✅ تأثيرات حركية ناعمة (Animations)
- ✅ بحث فوري في الكتب
- ✅ تصفية حسب التصنيف
- ✅ Modal لعرض تفاصيل الكتاب
- ✅ Backend بـ PHP مع REST API
- ✅ قاعدة بيانات MySQL (اختيارية)
- ✅ Fallback للبيانات التجريبية عند عدم وجود DB
- ✅ يحترم إعدادات النظام (prefers-color-scheme)

## 📱 أحجام الشاشات المدعومة

| الحجم | المقاس | الوصف |
|------|--------|--------|
| XS | < 480px | موبايل صغير جداً |
| SM | 480-767px | موبايل كبير |
| MD | 768-1023px | تابلت |
| LG | 1024-1439px | لابتوب |
| XL | 1440-1919px | ديسكتوب |
| XXL | 1920px+ | شاشات كبيرة جداً |

**افتح `test-responsive.html` لمشاهدة الموقع على حجم شاشتك الحالي**

## 📂 هيكل الملفات

```
books-site/
├── index.html          # الصفحة الرئيسية
├── css/
│   └── style.css      # التنسيقات
├── js/
│   └── script.js      # JavaScript التفاعلي
├── php/
│   ├── db.php         # اتصال قاعدة البيانات
│   ├── api_books.php  # API الكتب
│   ├── search.php     # بحث متقدم
│   ├── contact.php    # معالجة نموذج التواصل
│   └── init_db.sql    # إنشاء قاعدة البيانات
└── data/
    └── messages.json  # حفظ الرسائل (fallback)
```

## 🚀 طريقة التشغيل

### الطريقة 1: تشغيل بـ PHP Built-in Server (الأسهل)

```bash
cd books-site
php -S localhost:8000
```

ثم افتح المتصفح على: `http://localhost:8000`

### الطريقة 2: مع XAMPP / WAMP / MAMP

1. انسخ مجلد `books-site` إلى مجلد `htdocs` (في XAMPP) أو `www` (في WAMP)
2. شغّل Apache
3. افتح: `http://localhost/books-site`

### الطريقة 3: مع قاعدة بيانات MySQL

1. أنشئ قاعدة البيانات:
```bash
mysql -u root -p < php/init_db.sql
```

2. عدّل بيانات الاتصال في `php/db.php`:
```php
private $host = 'localhost';
private $db_name = 'books_library';
private $username = 'root';
private $password = 'كلمة_المرور';
```

## 🎨 الألوان المستخدمة

| اللون | الكود | الاستخدام |
|-------|-------|-----------|
| أزرق | `#4A90E2` | اللون الأساسي |
| برتقالي | `#F5A623` | التمييز |
| بنفسجي | `#7B68EE` | اللون المساعد |
| رمادي فاتح | `#FAFAFA` | الخلفية |

## 📡 API Endpoints

### جلب كل الكتب
```
GET /php/api_books.php
GET /php/api_books.php?category=literature
GET /php/api_books.php?search=الرواية
```

### إضافة كتاب
```
POST /php/api_books.php
Content-Type: application/json
{
  "title": "عنوان الكتاب",
  "author": "اسم المؤلف",
  "category": "literature",
  "description": "الوصف"
}
```

### البحث المتقدم
```
GET /php/search.php?q=كلمة&category=science&min_rating=4.5
```

### إرسال رسالة تواصل
```
POST /php/contact.php
Content-Type: application/json
{
  "name": "الاسم",
  "email": "email@example.com",
  "message": "الرسالة"
}
```

## 📱 الصفحات والأقسام

1. **Header** - شريط التنقل العلوي
2. **Hero** - قسم البطل مع كتب متحركة
3. **Categories** - 6 تصنيفات
4. **Books Grid** - عرض الكتب مع الفلترة
5. **About** - إحصائيات المكتبة
6. **Contact** - نموذج التواصل
7. **Footer** - تذييل الصفحة

## ✨ المؤثرات

- Fade-in animations عند التحميل
- Hover effects على البطاقات
- Floating books في الـ Hero
- Smooth scroll
- Modal animations
- Counter animations للإحصائيات
- Search highlighting

## 📝 ملاحظات

- الموقع يعمل بدون قاعدة بيانات (يستخدم بيانات تجريبية)
- البيانات محفوظة في `data/messages.json` كـ fallback
- استخدم MySQL للحصول على أداء أفضل

## 👨‍💻 التطوير

يمكنك إضافة:
- نظام تسجيل دخول
- سلة مشتريات
- نظام تقييمات
- PDF reader
- Dark mode

---

صنع بـ ❤️ للقراءة والمعرفة
