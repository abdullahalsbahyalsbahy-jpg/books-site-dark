<?php
/**
 * Database Configuration & Connection
 * 
 * ملف الاتصال بقاعدة البيانات
 * يستخدم PDO للاتصال الآمن
 */

class Database {
    private $host = 'localhost';
    private $db_name = 'books_library';
    private $username = 'root';
    private $password = '';
    private $conn = null;

    /**
     * Get database connection
     */
    public function getConnection() {
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8mb4",
                $this->username,
                $this->password,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false
                ]
            );
            return $this->conn;
        } catch(PDOException $e) {
            // في حالة عدم وجود قاعدة بيانات، استخدم JSON
            error_log("Connection Error: " . $e->getMessage());
            return null;
        }
    }
}

/**
 * Helper function to get DB connection
 */
function getDB() {
    $database = new Database();
    return $database->getConnection();
}

/**
 * Send JSON response
 */
function jsonResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
?>
