<?php
/**
 * Search Books API
 * 
 * بحث متقدم في الكتب
 */

require_once 'db.php';

header('Content-Type: application/json; charset=utf-8');

$query = trim($_GET['q'] ?? '');
$category = $_GET['category'] ?? '';
$min_rating = floatval($_GET['min_rating'] ?? 0);
$max_price = floatval($_GET['max_price'] ?? 99999);

if (empty($query) && empty($category) && $min_rating == 0) {
    jsonResponse([
        'success' => false,
        'error' => 'No search parameters provided'
    ], 400);
}

$db = getDB();
$results = [];

if ($db) {
    try {
        $sql = "SELECT * FROM books WHERE 1=1";
        $params = [];

        if (!empty($query)) {
            $sql .= " AND (title LIKE :q OR author LIKE :q2 OR description LIKE :q3)";
            $params[':q'] = "%$query%";
            $params[':q2'] = "%$query%";
            $params[':q3'] = "%$query%";
        }

        if (!empty($category) && $category !== 'all') {
            $sql .= " AND category = :cat";
            $params[':cat'] = $category;
        }

        if ($min_rating > 0) {
            $sql .= " AND rating >= :rating";
            $params[':rating'] = $min_rating;
        }

        $sql .= " ORDER BY rating DESC, title ASC LIMIT 50";

        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $results = $stmt->fetchAll();

        jsonResponse([
            'success' => true,
            'query' => $query,
            'category' => $category,
            'count' => count($results),
            'data' => $results
        ]);
    } catch (Exception $e) {
        jsonResponse(['error' => $e->getMessage()], 500);
    }
} else {
    jsonResponse([
        'success' => false,
        'error' => 'Database not available'
    ], 503);
}
?>
