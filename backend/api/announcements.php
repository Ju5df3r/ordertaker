<?php
/**
 * Announcements API
 * GET /api/announcements.php - get announcements (filtered by branch_id for admins)
 * POST /api/announcements.php - create announcement (super_admin only)
 * DELETE /api/announcements.php?id={id} - delete announcement (super_admin only)
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../config/database.php';
require_once '../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $payload = $auth->authenticate();

        try {
            $query = "SELECT id, message, created_at, branch_id FROM announcements WHERE 1=1";
            $params = [];

            // Filter by branch_id for non-super_admin users
            if ($payload['role'] !== 'super_admin') {
                $branchId = isset($payload['branch_id']) ? (int)$payload['branch_id'] : 1;
                $query .= " AND (branch_id = :branch_id OR branch_id IS NULL)";
                $params[':branch_id'] = $branchId;
            }

            $query .= " ORDER BY created_at DESC LIMIT 20";

            $stmt = $db->prepare($query);
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value, PDO::PARAM_INT);
            }
            $stmt->execute();
            $announcements = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(['success' => true, 'data' => $announcements]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
        }
        break;

    case 'POST':
        $payload = $auth->checkRole(['admin', 'super_admin', 'cashier']);
        $data = json_decode(file_get_contents("php://input"));

        if (!isset($data->message) || empty(trim($data->message))) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Message is required']);
            exit;
        }

        try {
            $db->beginTransaction();

            $branchId = isset($data->branch_id) ? (int)$data->branch_id : (isset($payload['branch_id']) ? (int)$payload['branch_id'] : null);
            $message = trim($data->message);

            $query = "INSERT INTO announcements (message, branch_id, created_by) VALUES (:message, :branch_id, :created_by)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':message', $message);
            $stmt->bindValue(':branch_id', $branchId, $branchId === null ? PDO::PARAM_NULL : PDO::PARAM_INT);
            $stmt->bindParam(':created_by', $payload['user_id'], PDO::PARAM_INT);
            $stmt->execute();

            $announcementId = $db->lastInsertId();

            $db->commit();
            echo json_encode(['success' => true, 'message' => 'Announcement created', 'data' => ['id' => $announcementId]]);
        } catch (PDOException $e) {
            $db->rollBack();
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        $payload = $auth->checkRole(['super_admin']);
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'id required']);
            exit;
        }

        try {
            $query = "DELETE FROM announcements WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id'], PDO::PARAM_INT);
            $stmt->execute();

            echo json_encode(['success' => true, 'message' => 'Announcement deleted']);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'message' => 'Method not allowed']);
        break;
}
?>
