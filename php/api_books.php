<?php
/**
 * Books API
 * 
 * نقطة نهاية API لإدارة الكتب
 * يدعم: GET (جلب الكتب), POST (إضافة كتاب), DELETE (حذف)
 */

require_once 'db.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

try {
    switch ($method) {
        case 'GET':
            handleGetBooks($db);
            break;
        case 'POST':
            handleAddBook($db);
            break;
        case 'DELETE':
            handleDeleteBook($db);
            break;
        default:
            jsonResponse(['error' => 'Method not allowed'], 405);
    }
} catch (Exception $e) {
    jsonResponse(['error' => $e->getMessage()], 500);
}

/**
 * Get all books or filter by category/search
 */
function handleGetBooks($db) {
    $category = $_GET['category'] ?? null;
    $search = $_GET['search'] ?? null;
    $id = $_GET['id'] ?? null;

    if ($db) {
        // استخدام قاعدة البيانات إن وجدت
        $sql = "SELECT * FROM books WHERE 1=1";
        $params = [];

        if ($id) {
            $sql .= " AND id = :id";
            $params[':id'] = $id;
        }

        if ($category && $category !== 'all') {
            $sql .= " AND category = :category";
            $params[':category'] = $category;
        }

        if ($search) {
            $sql .= " AND (title LIKE :search OR author LIKE :search2)";
            $params[':search'] = "%$search%";
            $params[':search2'] = "%$search%";
        }

        $sql .= " ORDER BY created_at DESC";

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $books = $stmt->fetchAll();

        jsonResponse([
            'success' => true,
            'count' => count($books),
            'data' => $books
        ]);
    } else {
        // Fallback: إرجاع بيانات تجريبية
        $books = getSampleBooks();
        
        if ($category && $category !== 'all') {
            $books = array_filter($books, fn($b) => $b['category'] === $category);
        }
        
        if ($search) {
            $search_lower = mb_strtolower($search, 'UTF-8');
            $books = array_filter($books, function($b) use ($search_lower) {
                return mb_strpos(mb_strtolower($b['title'], 'UTF-8'), $search_lower) !== false ||
                       mb_strpos(mb_strtolower($b['author'], 'UTF-8'), $search_lower) !== false;
            });
        }

        jsonResponse([
            'success' => true,
            'count' => count($books),
            'data' => array_values($books),
            'note' => 'Using sample data - MySQL not connected'
        ]);
    }
}

/**
 * Add a new book
 */
function handleAddBook($db) {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validation
    if (empty($input['title']) || empty($input['author'])) {
        jsonResponse(['error' => 'Title and author are required'], 400);
    }

    if ($db) {
        $sql = "INSERT INTO books (title, author, category, description, price, rating, pages, icon) 
                VALUES (:title, :author, :category, :description, :price, :rating, :pages, :icon)";
        
        $stmt = $db->prepare($sql);
        $stmt->execute([
            ':title' => htmlspecialchars($input['title']),
            ':author' => htmlspecialchars($input['author']),
            ':category' => htmlspecialchars($input['category'] ?? 'literature'),
            ':description' => htmlspecialchars($input['description'] ?? ''),
            ':price' => $input['price'] ?? 0,
            ':rating' => $input['rating'] ?? 4.5,
            ':pages' => $input['pages'] ?? 200,
            ':icon' => $input['icon'] ?? '📕'
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'Book added successfully',
            'id' => $db->lastInsertId()
        ], 201);
    } else {
        jsonResponse([
            'success' => false,
            'message' => 'Database not available. Book not saved.',
        ], 503);
    }
}

/**
 * Delete a book
 */
function handleDeleteBook($db) {
    $id = $_GET['id'] ?? null;
    
    if (!$id) {
        jsonResponse(['error' => 'Book ID is required'], 400);
    }

    if ($db) {
        $stmt = $db->prepare("DELETE FROM books WHERE id = :id");
        $stmt->execute([':id' => $id]);
        
        jsonResponse([
            'success' => true,
            'message' => 'Book deleted successfully',
            'deleted_rows' => $stmt->rowCount()
        ]);
    } else {
        jsonResponse(['error' => 'Database not available'], 503);
    }
}

/**
 * Sample data when database is not available
 */
function getSampleBooks() {
    return [
        [
            'id' => 1,
            'title' => 'أولاد حارتنا',
            'author' => 'نجيب محفوظ',
            'category' => 'literature',
            'icon' => '📕',
            'rating' => 4.8,
            'price' => '120 ج.م',
            'description' => 'رواية رمزية للكاتب نجيب محفوظ',
            'pages' => 552
        ],
        [
            'id' => 2,
            'title' => 'تاريخ موجز للزمن',
            'author' => 'ستيفن هوكينج',
            'category' => 'science',
            'icon' => '📗',
            'rating' => 4.9,
            'price' => '180 ج.م',
            'description' => 'كتاب علمي يستكشف أسرار الكون',
            'pages' => 256
        ],
        [
            'id' => 3,
            'title' => 'مقدمة ابن خلدون',
            'author' => 'ابن خلدون',
            'category' => 'history',
            'icon' => '📘',
            'rating' => 4.7,
            'price' => '200 ج.م',
            'description' => 'من أهم كتب التاريخ والاجتماع',
            'pages' => 800
        ],
        [
            'id' => 4,
            'title' => 'رياض الصالحين',
            'author' => 'الإمام النووي',
            'category' => 'religion',
            'icon' => '📙',
            'rating' => 5.0,
            'price' => '150 ج.م',
            'description' => 'مجموعة من الأحاديث النبوية الصحيحة',
            'pages' => 720
        ],
        [
            'id' => 5,
            'title' => 'الأب الغني والأب الفقير',
            'author' => 'روبرت كيوساكي',
            'category' => 'development',
            'icon' => '📕',
            'rating' => 4.6,
            'price' => '160 ج.م',
            'description' => 'كتاب في التنمية المالية',
            'pages' => 336
        ]
    ];
}
?>
