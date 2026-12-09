<?php
/**
 * Remote access API
 * Tracks Super Admin remote branch access and exit actions.
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../config/database.php';
require_once '../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();
$payload = $auth->checkRole(['super_admin', 'admin']);

$data = json_decode(file_get_contents('php://input'));
if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Request body is required']);
    exit;
}

$action = isset($data->action) ? strtolower((string)$data->action) : 'enter';
$branchId = isset($data->branch_id) ? (int)$data->branch_id : null;
$branchName = isset($data->branch_name) ? trim((string)$data->branch_name) : null;
$adminId = isset($data->admin_id) ? (int)$data->admin_id : null;
$adminName = isset($data->admin_name) ? trim((string)$data->admin_name) : null;

if ($branchId === null) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Branch ID is required']);
    exit;
}

try {
    $db->beginTransaction();

    $description = $action === 'exit'
        ? 'Super Admin exited remote branch access.'
        : 'Super Admin entered remote branch access.';

    $logMessage = $action === 'exit'
        ? sprintf('Super Admin exited branch %s (%s).', $branchName ?? $branchId, $adminName ?? 'N/A')
        : sprintf('Super Admin accessed branch %s (%s).', $branchName ?? $branchId, $adminName ?? 'N/A');

    // Log to activity_logs
    $stmt = $db->prepare(
        "INSERT INTO activity_logs (user_id, user_type, action, entity_type, entity_id, description, ip_address, user_agent)
         VALUES (:user_id, :user_type, :action, 'branch_remote_access', :entity_id, :description, :ip_address, :user_agent)"
    );

    $stmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
    $role = $payload['role'] ?? 'super_admin';
    $stmt->bindParam(':user_type', $role);
    $actionLabel = $action === 'exit' ? 'remote_access_exit' : 'remote_access_enter';
    $stmt->bindParam(':action', $actionLabel);
    $stmt->bindParam(':entity_id', $branchId, PDO::PARAM_INT);
    $stmt->bindParam(':description', $logMessage);
    $stmt->bindParam(':ip_address', $_SERVER['REMOTE_ADDR']);
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';
    $stmt->bindParam(':user_agent', $userAgent);
    $stmt->execute();

    // Track in remote_access_sessions table
    if ($action === 'enter') {
        $sessionStmt = $db->prepare(
            "INSERT INTO remote_access_sessions (super_admin_id, branch_id, admin_id, admin_name, branch_name, is_active)
             VALUES (:super_admin_id, :branch_id, :admin_id, :admin_name, :branch_name, 1)"
        );
        $sessionStmt->bindParam(':super_admin_id', $payload['user_id'], PDO::PARAM_INT);
        $sessionStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
        $sessionStmt->bindParam(':admin_id', $adminId, PDO::PARAM_INT);
        $sessionStmt->bindParam(':admin_name', $adminName);
        $sessionStmt->bindParam(':branch_name', $branchName);
        $sessionStmt->execute();
    } elseif ($action === 'exit') {
        $sessionStmt = $db->prepare(
            "UPDATE remote_access_sessions SET is_active = 0, exited_at = CURRENT_TIMESTAMP
             WHERE branch_id = :branch_id AND is_active = 1"
        );
        $sessionStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
        $sessionStmt->execute();
    }

    $db->commit();

    echo json_encode([
        'success' => true,
        'message' => $description,
        'data' => [
            'action' => $action,
            'branch_id' => $branchId,
            'branch_name' => $branchName,
            'admin_id' => $adminId,
            'admin_name' => $adminName,
        ]
    ]);
} catch (PDOException $e) {
    $db->rollBack();
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
