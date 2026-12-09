<?php
/**
 * Branches API
 * GET /api/branches.php - list branches for super admin management
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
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
        $payload = $auth->checkRole(['admin', 'super_admin', 'cashier']);
        $status = isset($_GET['status']) ? strtolower((string)$_GET['status']) : 'active';

        try {
            $query = 'SELECT * FROM branches';
            $params = [];
            
            // For cashiers, only show their assigned branch
            if ($payload['role'] === 'cashier') {
                $cashierQuery = "SELECT branch_id FROM cashiers WHERE user_id = :user_id LIMIT 1";
                $cashierStmt = $db->prepare($cashierQuery);
                $cashierStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $cashierStmt->execute();
                $cashier = $cashierStmt->fetch(PDO::FETCH_ASSOC);
                
                if (!$cashier || !isset($cashier['branch_id']) || $cashier['branch_id'] === null) {
                    http_response_code(403);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Cashier must be assigned to a branch to view branches'
                    ]);
                    exit;
                }
                
                $query .= ' WHERE id = :branch_id';
                $params[':branch_id'] = (int)$cashier['branch_id'];
            } else {
                // For admins and super_admins, filter by status if provided
                if (in_array($status, ['active', 'inactive'], true)) {
                    $query .= ' WHERE is_active = :status_value';
                    $params[':status_value'] = $status === 'active' ? 1 : 0;
                }
            }
            
            $query .= ' ORDER BY id ASC';

            $stmt = $db->prepare($query);
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value, is_int($value) ? PDO::PARAM_INT : PDO::PARAM_STR);
            }
            $stmt->execute();

            echo json_encode([
                'success' => true,
                'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;

    case 'POST':
        $payload = $auth->checkRole(['super_admin']);
        $data = json_decode(file_get_contents('php://input'));

        if (!isset($data->name) || trim((string)$data->name) === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Branch name is required']);
            exit;
        }

        try {
            $code = isset($data->code) && trim((string)$data->code) !== '' ? trim((string)$data->code) : strtoupper(substr(str_replace([' ', '-'], '', strtolower((string)$data->name)), 0, 6));
            $address = isset($data->address) ? trim((string)$data->address) : null;
            $phone = isset($data->phone) ? trim((string)$data->phone) : null;
            $latitude = isset($data->latitude) && $data->latitude !== '' ? (float)$data->latitude : null;
            $longitude = isset($data->longitude) && $data->longitude !== '' ? (float)$data->longitude : null;
            $location = isset($data->location) && trim((string)$data->location) !== '' ? trim((string)$data->location) : ($address ?: null);

            $query = "INSERT INTO branches (name, code, address, phone, latitude, longitude, location, is_active) VALUES (:name, :code, :address, :phone, :latitude, :longitude, :location, 1)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':name', $data->name);
            $stmt->bindParam(':code', $code);
            $stmt->bindParam(':address', $address);
            $stmt->bindParam(':phone', $phone);
            $stmt->bindParam(':latitude', $latitude);
            $stmt->bindParam(':longitude', $longitude);
            $stmt->bindParam(':location', $location);
            $stmt->execute();

            echo json_encode([
                'success' => true,
                'message' => 'Branch created successfully',
                'data' => ['id' => $db->lastInsertId()]
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;

    case 'PUT':
        $payload = $auth->checkRole(['super_admin']);
        $data = json_decode(file_get_contents('php://input'));

        if (!isset($data->id)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Branch ID is required']);
            exit;
        }

        try {
            $branchId = (int)$data->id;
            $branchCheck = $db->prepare("SELECT name, is_active FROM branches WHERE id = :id LIMIT 1");
            $branchCheck->bindParam(':id', $branchId, PDO::PARAM_INT);
            $branchCheck->execute();
            $branch = $branchCheck->fetch(PDO::FETCH_ASSOC);

            if (!$branch) {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Branch not found']);
                exit;
            }

            $newStatus = isset($data->is_active) ? (int)$data->is_active : null;
            $latitude = isset($data->latitude) && $data->latitude !== '' ? (float)$data->latitude : null;
            $longitude = isset($data->longitude) && $data->longitude !== '' ? (float)$data->longitude : null;
            $location = isset($data->location) && trim((string)$data->location) !== '' ? trim((string)$data->location) : (isset($data->address) ? trim((string)$data->address) : null);

            if ($newStatus !== null) {
                $query = "UPDATE branches SET is_active = :is_active WHERE id = :id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':is_active', $newStatus, PDO::PARAM_INT);
                $stmt->bindParam(':id', $branchId, PDO::PARAM_INT);
                $stmt->execute();

                $action = $newStatus === 1 ? 'branch_reactivated' : 'branch_deactivated';
                $description = $newStatus === 1
                    ? "Branch reactivated: {$branch['name']}"
                    : "Branch deactivated: {$branch['name']}";

                $logQuery = "INSERT INTO activity_logs (user_id, user_type, action, entity_type, entity_id, description, ip_address, user_agent)
                             VALUES (:user_id, :user_type, :action, 'branch', :entity_id, :description, :ip_address, :user_agent)";
                $logStmt = $db->prepare($logQuery);
                $logStmt->bindParam(':user_id', $payload['id'], PDO::PARAM_INT);
                $logStmt->bindValue(':user_type', $payload['role']);
                $logStmt->bindValue(':action', $action);
                $logStmt->bindParam(':entity_id', $branchId, PDO::PARAM_INT);
                $logStmt->bindValue(':description', $description);
                $logStmt->bindValue(':ip_address', $_SERVER['REMOTE_ADDR'] ?? null);
                $logStmt->bindValue(':user_agent', $_SERVER['HTTP_USER_AGENT'] ?? null);
                $logStmt->execute();

                echo json_encode(['success' => true, 'message' => $newStatus === 1 ? 'Branch restored successfully' : 'Branch closed successfully']);
            } else {
                $query = "UPDATE branches SET name = :name, code = :code, address = :address, phone = :phone, latitude = :latitude, longitude = :longitude, location = :location WHERE id = :id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':name', $data->name);
                $stmt->bindParam(':code', $data->code);
                $stmt->bindParam(':address', $data->address);
                $stmt->bindParam(':phone', $data->phone);
                $stmt->bindParam(':latitude', $latitude);
                $stmt->bindParam(':longitude', $longitude);
                $stmt->bindParam(':location', $location);
                $stmt->bindParam(':id', $branchId, PDO::PARAM_INT);
                $stmt->execute();

                echo json_encode(['success' => true, 'message' => 'Branch updated successfully']);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        $payload = $auth->checkRole(['super_admin']);

        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Branch ID is required']);
            exit;
        }

        try {
            $branchId = (int)$_GET['id'];
            $branchCheck = $db->prepare("SELECT name FROM branches WHERE id = :id LIMIT 1");
            $branchCheck->bindParam(':id', $branchId, PDO::PARAM_INT);
            $branchCheck->execute();
            $branch = $branchCheck->fetch(PDO::FETCH_ASSOC);

            if (!$branch) {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Branch not found']);
                exit;
            }

            $query = "UPDATE branches SET is_active = 0 WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $branchId, PDO::PARAM_INT);
            $stmt->execute();

            $logQuery = "INSERT INTO activity_logs (user_id, user_type, action, entity_type, entity_id, description, ip_address, user_agent)
                         VALUES (:user_id, :user_type, 'branch_deactivated', 'branch', :entity_id, :description, :ip_address, :user_agent)";
            $logStmt = $db->prepare($logQuery);
            $logStmt->bindParam(':user_id', $payload['id'], PDO::PARAM_INT);
            $logStmt->bindValue(':user_type', $payload['role']);
            $logStmt->bindParam(':entity_id', $branchId, PDO::PARAM_INT);
            $logStmt->bindValue(':description', "Branch closed: {$branch['name']}");
            $logStmt->bindValue(':ip_address', $_SERVER['REMOTE_ADDR'] ?? null);
            $logStmt->bindValue(':user_agent', $_SERVER['HTTP_USER_AGENT'] ?? null);
            $logStmt->execute();

            echo json_encode(['success' => true, 'message' => 'Branch closed']);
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
