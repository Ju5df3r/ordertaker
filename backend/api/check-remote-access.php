<?php
/**
 * Check Remote Access API
 * GET /api/check-remote-access.php?branch_id={branch_id}
 * Returns active remote access session for a branch
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../config/database.php';
require_once '../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();

$payload = $auth->authenticate();
$branchId = isset($_GET['branch_id']) ? (int)$_GET['branch_id'] : (isset($payload['branch_id']) ? (int)$payload['branch_id'] : 1);

try {
    $query = "
        SELECT ras.id, ras.super_admin_id, ras.branch_id, ras.admin_id, ras.admin_name, ras.branch_name, ras.entered_at,
               u.email as super_admin_email, sa.first_name as super_admin_first_name, sa.last_name as super_admin_last_name
        FROM remote_access_sessions ras
        LEFT JOIN users u ON u.id = ras.super_admin_id
        LEFT JOIN super_admins sa ON sa.user_id = ras.super_admin_id
        WHERE ras.branch_id = :branch_id AND ras.is_active = 1
        ORDER BY ras.entered_at DESC
        LIMIT 1
    ";

    $stmt = $db->prepare($query);
    $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
    $stmt->execute();
    $session = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($session) {
        echo json_encode([
            'success' => true,
            'data' => [
                'is_active' => true,
                'super_admin' => [
                    'id' => $session['super_admin_id'],
                    'email' => $session['super_admin_email'],
                    'first_name' => $session['super_admin_first_name'],
                    'last_name' => $session['super_admin_last_name'],
                ],
                'branch_name' => $session['branch_name'],
                'admin_name' => $session['admin_name'],
                'entered_at' => $session['entered_at'],
            ]
        ]);
    } else {
        echo json_encode([
            'success' => true,
            'data' => [
                'is_active' => false,
            ]
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
