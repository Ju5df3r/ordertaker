<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Authorization, Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../config/database.php';
require_once '../middleware/auth.php';

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();

try {
    $auth->checkRole(['admin', 'super_admin']);
} catch (Exception $e) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if (!isset($_FILES['resume']) || !is_uploaded_file($_FILES['resume']['tmp_name'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Resume file is required']);
    exit;
}

$file = $_FILES['resume'];
$allowedExtensions = ['pdf', 'doc', 'docx'];
$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

if (!in_array($extension, $allowedExtensions, true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Only PDF, DOC, and DOCX files are allowed']);
    exit;
}

$userId = isset($_POST['user_id']) ? (int)$_POST['user_id'] : 0;
$role = isset($_POST['role']) ? trim((string)$_POST['role']) : '';
if ($userId <= 0 || !in_array($role, ['admin', 'cashier', 'rider'], true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'User and role are required']);
    exit;
}

$uploadDir = dirname(__DIR__) . '/uploads/resumes/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$filename = 'resume_' . $userId . '_' . time() . '.' . $extension;
$targetPath = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save resume file']);
    exit;
}

$relativePath = '/ordertaker/backend/uploads/resumes/' . $filename;

try {
    $table = $role === 'admin' ? 'admins' : ($role === 'cashier' ? 'cashiers' : 'riders');
    $query = "UPDATE {$table} SET resume_file = :resume_file, resume_name = :resume_name WHERE user_id = :user_id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':resume_file', $relativePath);
    $stmt->bindParam(':resume_name', $file['name']);
    $stmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $stmt->execute();

    echo json_encode([
        'success' => true,
        'message' => 'Resume uploaded successfully',
        'data' => [
            'path' => $relativePath,
            'name' => $file['name'],
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
