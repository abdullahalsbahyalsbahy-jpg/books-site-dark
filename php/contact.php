<?php
/**
 * Contact Form Handler
 * 
 * معالجة نموذج التواصل وحفظ الرسائل
 */

require_once 'db.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Only POST method allowed'], 405);
}

try {
    // Get form data
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        $input = $_POST; // Fallback to form data
    }

    $name = trim($input['name'] ?? '');
    $email = trim($input['email'] ?? '');
    $message = trim($input['message'] ?? '');

    // Validation
    $errors = [];
    if (empty($name) || mb_strlen($name) < 3) {
        $errors[] = 'الاسم يجب أن يكون 3 أحرف على الأقل';
    }
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'البريد الإلكتروني غير صالح';
    }
    if (empty($message) || mb_strlen($message) < 10) {
        $errors[] = 'الرسالة يجب أن تكون 10 أحرف على الأقل';
    }

    if (!empty($errors)) {
        jsonResponse([
            'success' => false,
            'errors' => $errors
        ], 400);
    }

    $db = getDB();
    
    if ($db) {
        // حفظ في قاعدة البيانات
        $stmt = $db->prepare("INSERT INTO contact_messages (name, email, message, ip_address) VALUES (?, ?, ?, ?)");
        $stmt->execute([
            htmlspecialchars($name),
            htmlspecialchars($email),
            htmlspecialchars($message),
            $_SERVER['REMOTE_ADDR'] ?? ''
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'تم استلام رسالتك بنجاح! سنتواصل معك قريباً.',
            'id' => $db->lastInsertId()
        ]);
    } else {
        // Fallback: حفظ في ملف JSON
        $logFile = __DIR__ . '/../data/messages.json';
        $messages = [];
        
        if (file_exists($logFile)) {
            $messages = json_decode(file_get_contents($logFile), true) ?? [];
        }
        
        $messages[] = [
            'id' => count($messages) + 1,
            'name' => htmlspecialchars($name),
            'email' => htmlspecialchars($email),
            'message' => htmlspecialchars($message),
            'date' => date('Y-m-d H:i:s'),
            'ip' => $_SERVER['REMOTE_ADDR'] ?? ''
        ];
        
        // إنشاء المجلد إن لم يكن موجوداً
        if (!is_dir(dirname($logFile))) {
            mkdir(dirname($logFile), 0755, true);
        }
        
        file_put_contents($logFile, json_encode($messages, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
        
        jsonResponse([
            'success' => true,
            'message' => 'تم استلام رسالتك بنجاح! (محفوظة في ملف مؤقت)',
            'note' => 'MySQL not connected - using JSON file'
        ]);
    }
} catch (Exception $e) {
    jsonResponse([
        'success' => false,
        'error' => 'حدث خطأ في معالجة الطلب'
    ], 500);
}
?>
