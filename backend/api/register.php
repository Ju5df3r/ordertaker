<?php
/**
 * User Registration API
 * POST /api/register.php
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../config/database.php';
require_once '../config/jwt.php';


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$data = json_decode(file_get_contents("php://input"));

if (
    !isset($data->email) ||
    !isset($data->password) ||
    !isset($data->role) ||
    !isset($data->first_name) ||
    !isset($data->last_name) ||
    !isset($data->phone)
) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Missing required fields'
    ]);
    exit;
}

$database = new Database();
$db = $database->getConnection();

function resolveCustomerBranchId($db, $latitude, $longitude) {
    $defaultQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
    $defaultStmt = $db->prepare($defaultQuery);
    $defaultStmt->execute();
    $defaultBranch = $defaultStmt->fetch(PDO::FETCH_ASSOC);
    $fallbackBranchId = $defaultBranch ? (int)$defaultBranch['id'] : null;

    if ($latitude === null || $longitude === null || !is_numeric($latitude) || !is_numeric($longitude)) {
        return $fallbackBranchId;
    }

    $branchQuery = "SELECT id, latitude, longitude
                    FROM branches
                    WHERE is_active = 1";
    $branchStmt = $db->prepare($branchQuery);
    $branchStmt->execute();
    $branches = $branchStmt->fetchAll(PDO::FETCH_ASSOC);

    if (empty($branches)) {
        return $fallbackBranchId;
    }

    $closestBranchId = $fallbackBranchId;
    $closestDistance = null;

    foreach ($branches as $branch) {
        $branchLat = (float)($branch['latitude'] ?? 0);
        $branchLng = (float)($branch['longitude'] ?? 0);

        if ($branchLat === 0.0 && $branchLng === 0.0) {
            continue;
        }

        $earthRadiusKm = 6371;
        $lat1 = deg2rad((float)$latitude);
        $lat2 = deg2rad($branchLat);
        $deltaLat = deg2rad($branchLat - (float)$latitude);
        $deltaLng = deg2rad($branchLng - (float)$longitude);

        $a = sin($deltaLat / 2) * sin($deltaLat / 2)
            + cos($lat1) * cos($lat2)
            * sin($deltaLng / 2) * sin($deltaLng / 2);
        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));
        $distance = $earthRadiusKm * $c;

        if ($closestDistance === null || $distance < $closestDistance) {
            $closestDistance = $distance;
            $closestBranchId = (int)$branch['id'];
        }
    }

    return $closestBranchId;
}

try {
    // Check if email already exists
    $checkQuery = "SELECT id FROM users WHERE email = :email LIMIT 1";
    $checkStmt = $db->prepare($checkQuery);
    $checkStmt->bindParam(':email', $data->email);
    $checkStmt->execute();
    
    if ($checkStmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode([
            'success' => false,
            'message' => 'Email already registered'
        ]);
        exit;
    }
    
    // Public mobile registration is limited to customer and rider roles.
    $allowedRoles = ['customer', 'rider'];
    if (!in_array($data->role, $allowedRoles, true)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'This role cannot be self-registered. Please use the admin panel.'
        ]);
        exit;
    }
    
    // Hash password
    $hashedPassword = password_hash($data->password, PASSWORD_DEFAULT);
    
    // Start transaction
    $db->beginTransaction();

    $assignedBranchId = null;
    if ($data->role === 'customer') {
        $latitude = isset($data->latitude) && $data->latitude !== '' ? (float)$data->latitude : null;
        $longitude = isset($data->longitude) && $data->longitude !== '' ? (float)$data->longitude : null;
        $assignedBranchId = resolveCustomerBranchId($db, $latitude, $longitude);
    }
    
    // Insert into users table
    $userQuery = "INSERT INTO users (email, password, role, is_active, email_verified) 
                  VALUES (:email, :password, :role, 1, 0)";
    $userStmt = $db->prepare($userQuery);
    $userStmt->bindParam(':email', $data->email);
    $userStmt->bindParam(':password', $hashedPassword);
    $userStmt->bindParam(':role', $data->role);
    $userStmt->execute();
    
    $userId = $db->lastInsertId();
    
    // Insert into role-specific table
    switch ($data->role) {
        case 'customer':
            $location = isset($data->location) && trim((string)$data->location) !== '' ? trim((string)$data->location) : null;
            $latitude = isset($data->latitude) && $data->latitude !== '' ? (float)$data->latitude : null;
            $longitude = isset($data->longitude) && $data->longitude !== '' ? (float)$data->longitude : null;

            $roleQuery = "INSERT INTO customers (user_id, branch_id, first_name, last_name, phone, latitude, longitude, location) 
                          VALUES (:user_id, :branch_id, :first_name, :last_name, :phone, :latitude, :longitude, :location)";
            break;
        case 'rider':
            $roleQuery = "INSERT INTO riders (user_id, first_name, last_name, phone) 
                          VALUES (:user_id, :first_name, :last_name, :phone)";
            break;
        case 'cashier':
            $employeeId = 'CASH' . str_pad($userId, 6, '0', STR_PAD_LEFT);
            $roleQuery = "INSERT INTO cashiers (user_id, first_name, last_name, phone, employee_id) 
                          VALUES (:user_id, :first_name, :last_name, :phone, :employee_id)";
            break;
        case 'admin':
            $roleQuery = "INSERT INTO admins (user_id, first_name, last_name, phone) 
                          VALUES (:user_id, :first_name, :last_name, :phone)";
            break;
        case 'super_admin':
            $roleQuery = "INSERT INTO super_admins (user_id, first_name, last_name, phone) 
                          VALUES (:user_id, :first_name, :last_name, :phone)";
            break;
    }
    
    $roleStmt = $db->prepare($roleQuery);
    $roleStmt->bindParam(':user_id', $userId);
    $roleStmt->bindParam(':first_name', $data->first_name);
    $roleStmt->bindParam(':last_name', $data->last_name);
    $roleStmt->bindParam(':phone', $data->phone);

    if ($data->role === 'customer') {
        $roleStmt->bindParam(':branch_id', $assignedBranchId, PDO::PARAM_INT);
        $roleStmt->bindParam(':latitude', $latitude);
        $roleStmt->bindParam(':longitude', $longitude);
        $roleStmt->bindParam(':location', $location);
    }
    
    if ($data->role === 'cashier') {
        $roleStmt->bindParam(':employee_id', $employeeId);
    }
    
    $roleStmt->execute();
    
    // Commit transaction
    $db->commit();
    
    // Generate JWT token
    $jwt = new JWT();
    $token = $jwt->encode([
        'user_id' => $userId,
        'email' => $data->email,
        'role' => $data->role,
        'branch_id' => $assignedBranchId
    ]);
    
    http_response_code(201);
    echo json_encode([
        'success' => true,
        'message' => 'Registration successful',
        'data' => [
            'user_id' => $userId,
            'email' => $data->email,
            'role' => $data->role,
            'first_name' => $data->first_name,
            'last_name' => $data->last_name,
            'branch_id' => $assignedBranchId,
            'token' => $token
        ]
    ]);
    
} catch (PDOException $e) {
    $db->rollBack();
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?>
