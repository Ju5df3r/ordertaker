<?php
/**
 * Categories API
 * GET /api/categories.php - Get all categories
 * POST /api/categories.php - Create category (admin only)
 * PUT /api/categories.php - Update category (admin only)
 * DELETE /api/categories.php - Delete category (admin only)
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

function getFirstActiveBranchId($db) {
    $query = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $branch = $stmt->fetch(PDO::FETCH_ASSOC);

    return $branch ? (int)$branch['id'] : null;
}

function resolveCustomerBranchIdForCatalog($db, $userId) {
    $customerQuery = "SELECT latitude, longitude FROM customers WHERE user_id = :user_id LIMIT 1";
    $customerStmt = $db->prepare($customerQuery);
    $customerStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $customerStmt->execute();
    $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);

    $defaultBranchId = getFirstActiveBranchId($db);
    if (!$customer || $customer['latitude'] === null || $customer['longitude'] === null) {
        return $defaultBranchId;
    }

    $branchQuery = "SELECT id
                    FROM branches
                    WHERE is_active = 1
                    ORDER BY ABS(latitude - :latitude) + ABS(longitude - :longitude) ASC
                    LIMIT 1";
    $branchStmt = $db->prepare($branchQuery);
    $branchStmt->bindParam(':latitude', $customer['latitude'], PDO::PARAM_STR);
    $branchStmt->bindParam(':longitude', $customer['longitude'], PDO::PARAM_STR);
    $branchStmt->execute();
    $branch = $branchStmt->fetch(PDO::FETCH_ASSOC);

    return $branch ? (int)$branch['id'] : $defaultBranchId;
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $branchId = isset($_GET['branch_id']) ? (int)$_GET['branch_id'] : null;
        $payload = null;
        try {
            $payload = $auth->authenticate();
            if (($payload['role'] ?? null) === 'customer') {
                $branchId = resolveCustomerBranchIdForCatalog($db, $payload['user_id']);
            }
        } catch (Exception $e) {
            $payload = null;
            $branchId = $branchId ?? getFirstActiveBranchId($db);
        }

        $query = "SELECT c.*, 
                         (SELECT COUNT(*) FROM products WHERE category_id = c.id AND is_active = 1) as product_count
                  FROM categories c
                  WHERE c.is_active = 1";

        if ($branchId !== null) {
            $query .= " AND c.branch_id = :branch_id";
        }
        $query .= " ORDER BY c.sort_order ASC";
        
        $stmt = $db->prepare($query);
        if ($branchId !== null) {
            $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
        }
        $stmt->execute();
        
        $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode([
            'success' => true,
            'data' => $categories
        ]);
        break;
        
    case 'POST':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->name)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Category name is required'
            ]);
            exit;
        }
        
        try {
            $branchId = isset($data->branch_id) ? (int)$data->branch_id : getFirstActiveBranchId($db);
            if ($branchId === null) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'No active branch is available for this operation'
                ]);
                exit;
            }

            $query = "INSERT INTO categories (branch_id, name, description, image, icon, sort_order, is_active)
                      VALUES (:branch_id, :name, :description, :image, :icon, :sort_order, 1)";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            $stmt->bindParam(':name', $data->name);
            $stmt->bindParam(':description', $data->description);
            $stmt->bindParam(':image', $data->image);
            $stmt->bindParam(':icon', $data->icon);
            $stmt->bindParam(':sort_order', $data->sort_order);
            $stmt->execute();
            
            $categoryId = $db->lastInsertId();
            
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Category created successfully',
                'data' => ['id' => $categoryId]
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
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Category ID is required'
            ]);
            exit;
        }
        
        try {
            $branchId = isset($data->branch_id) ? (int)$data->branch_id : getFirstActiveBranchId($db);
            if ($branchId === null) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'No active branch is available for this operation'
                ]);
                exit;
            }

            $query = "UPDATE categories SET 
                      branch_id = :branch_id,
                      name = :name,
                      description = :description,
                      image = :image,
                      icon = :icon,
                      sort_order = :sort_order
                      WHERE id = :id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $data->id);
            $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            $stmt->bindParam(':name', $data->name);
            $stmt->bindParam(':description', $data->description);
            $stmt->bindParam(':image', $data->image);
            $stmt->bindParam(':icon', $data->icon);
            $stmt->bindParam(':sort_order', $data->sort_order);
            $stmt->execute();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Category updated successfully'
            ]);
            
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Category ID is required'
            ]);
            exit;
        }
        
        try {
            $query = "UPDATE categories SET is_active = 0 WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id']);
            $stmt->execute();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Category deleted successfully'
            ]);
            
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        break;
}
?>
