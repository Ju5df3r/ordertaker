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
    // allow admin and super_admin to upload product images
    $auth->checkRole(['admin', 'super_admin']);
} catch (Exception $e) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized']);
    exit;
}

if (!isset($_FILES['image']) || !is_uploaded_file($_FILES['image']['tmp_name'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Image file is required']);
    exit;
}

$file = $_FILES['image'];
$allowed = ['png', 'jpg', 'jpeg', 'gif', 'webp'];
$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if (!in_array($extension, $allowed, true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Unsupported image type']);
    exit;
}

$uploadDir = dirname(__DIR__) . '/uploads/product_images/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

$filename = 'product_' . time() . '_' . bin2hex(random_bytes(6)) . '.' . $extension;
$targetPath = $uploadDir . $filename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save image']);
    exit;
}

$relativePath = '/ordertaker/backend/uploads/product_images/' . $filename;

echo json_encode([
    'success' => true,
    'message' => 'Image uploaded',
    'data' => [
        'path' => $relativePath,
        'name' => $file['name']
    ]
]);

?>