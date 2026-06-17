-- =====================================================
-- Books Library Database Schema
-- إنشاء قاعدة البيانات للمكتبة
-- =====================================================

CREATE DATABASE IF NOT EXISTS books_library 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE books_library;

-- جدول الكتب
CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    category ENUM('literature', 'science', 'history', 'religion', 'development', 'children') NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) DEFAULT 0.00,
    rating DECIMAL(2, 1) DEFAULT 4.5,
    pages INT DEFAULT 200,
    icon VARCHAR(10) DEFAULT '📕',
    cover_image VARCHAR(255) DEFAULT NULL,
    isbn VARCHAR(20) DEFAULT NULL,
    publish_date DATE DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_category (category),
    INDEX idx_rating (rating),
    INDEX idx_author (author),
    FULLTEXT idx_search (title, author, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- جدول الرسائل
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- جدول المستخدمين (للتطوير المستقبلي)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- جدول المفضلة
CREATE TABLE IF NOT EXISTS favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    book_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (user_id, book_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- إدراج بيانات تجريبية
-- =====================================================

INSERT INTO books (title, author, category, description, price, rating, pages, icon) VALUES
('أولاد حارتنا', 'نجيب محفوظ', 'literature', 'رواية رمزية للكاتب نجيب محفوظ، تحكي قصة عائلة في حارة مصرية عبر الأجيال.', 120.00, 4.8, 552, '📕'),
('تاريخ موجز للزمن', 'ستيفن هوكينج', 'science', 'كتاب علمي يستكشف أسرار الكون والوقت والفضاء بطريقة مبسطة.', 180.00, 4.9, 256, '📗'),
('مقدمة ابن خلدون', 'ابن خلدون', 'history', 'من أهم كتب التاريخ والاجتماع، يقدم فيه ابن خلدون نظرياته في علم العمران.', 200.00, 4.7, 800, '📘'),
('رياض الصالحين', 'الإمام النووي', 'religion', 'مجموعة من الأحاديث النبوية الصحيحة مرتبة على الأبواب.', 150.00, 5.0, 720, '📙'),
('الأب الغني والأب الفقير', 'روبرت كيوساكي', 'development', 'كتاب في التنمية المالية يغير طريقة تفكيرك في المال والاستثمار.', 160.00, 4.6, 336, '📕'),
('فن اللامبالاة', 'مارك مانسون', 'development', 'كتاب يساعدك على التركيز على ما يهم فعلاً في الحياة.', 140.00, 4.5, 224, '📗'),
('موسم الهجرة إلى الشمال', 'الطيب صالح', 'literature', 'رواية من أهم الأعمال الأدبية العربية الحديثة.', 130.00, 4.8, 248, '📘'),
('الكون من لا شيء', 'لورنس كراوس', 'science', 'رحلة علمية مثيرة لكشف أسرار نشأة الكون.', 170.00, 4.4, 264, '📙'),
('سيرة ابن هشام', 'ابن هشام', 'history', 'السيرة النبوية الشريفة بأسلوب أدبي راقٍ.', 190.00, 4.9, 950, '📕'),
('العادات الذرية', 'جيمس كلير', 'development', 'تعلم كيف تبني عادات صغيرة تحقق تغييرات كبيرة.', 155.00, 4.8, 320, '📘'),
('تربية الأبناء في الإسلام', 'عبد الله ناصح علوان', 'religion', 'دليل شامل لتربية الأطفال وفق المنهج الإسلامي.', 110.00, 4.7, 480, '📗'),
('مغامرات في عالم الفضاء', 'أحمد خالد توفيق', 'children', 'قصة مشوقة للأطفال تأخذهم في رحلة إلى الفضاء.', 85.00, 4.6, 128, '📙');

-- رسالة ترحيب
SELECT '✅ تم إنشاء قاعدة البيانات بنجاح!' AS message;
SELECT CONCAT('📚 عدد الكتب: ', COUNT(*)) AS stats FROM books;
