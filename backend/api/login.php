<?php
/**
 * User Login API
 * POST /api/login.php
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

if (!isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Email and password are required'
    ]);
    exit;
}

$database = new Database();
$db = $database->getConnection();

function resolveCustomerBranchIdForLogin($db, $userId) {
    $customerQuery = "SELECT latitude, longitude FROM customers WHERE user_id = :user_id LIMIT 1";
    $customerStmt = $db->prepare($customerQuery);
    $customerStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $customerStmt->execute();
    $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);

    $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
    $defaultBranchStmt = $db->prepare($defaultBranchQuery);
    $defaultBranchStmt->execute();
    $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
    $defaultBranchId = $defaultBranch ? (int)$defaultBranch['id'] : null;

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

try {
    // Get user by email
    $query = "SELECT id, email, password, role, is_active FROM users WHERE email = :email LIMIT 1";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->execute();
    
    if ($stmt->rowCount() === 0) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid credentials'
        ]);
        exit;
    }
    
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    // Backfill legacy blank super-admin roles that were created without a role value
    if (empty($user['role']) && strtolower($user['email']) === 'superadmin@coffeelang.com') {
        $user['role'] = 'super_admin';
        $roleFixStmt = $db->prepare("UPDATE users SET role = :role WHERE id = :id");
        $roleFixStmt->bindParam(':role', $user['role']);
        $roleFixStmt->bindParam(':id', $user['id']);
        $roleFixStmt->execute();
    }
    
    // Verify password
    if (!password_verify($data->password, $user['password'])) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => 'Invalid credentials'
        ]);
        exit;
    }
    
    // Check if account is active
    $userStatus = isset($user['status']) ? strtolower((string)$user['status']) : 'active';
    if (!$user['is_active']) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => $userStatus === 'fired' ? 'Account has been terminated' : 'Account is deactivated'
        ]);
        exit;
    }
    if (in_array($userStatus, ['suspended', 'fired'], true)) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => $userStatus === 'fired' ? 'Account has been terminated' : 'Account is suspended'
        ]);
        exit;
    }
    
    // Get user details based on role
    $userDetails = null;
    $detailQuery = null;
    $assignedBranchId = null;
    switch ($user['role']) {
        case 'customer':
            $detailQuery = "SELECT id, first_name, last_name, phone, profile_image, loyalty_points 
                           FROM customers WHERE user_id = :user_id";
            break;
        case 'rider':
            $detailQuery = "SELECT id, first_name, last_name, phone, profile_image, is_online, rating, branch_id 
                           FROM riders WHERE user_id = :user_id";
            break;
        case 'cashier':
            $detailQuery = "SELECT id, first_name, last_name, phone, profile_image, employee_id, branch_id 
                           FROM cashiers WHERE user_id = :user_id";
            break;
        case 'admin':
            $detailQuery = "SELECT id, first_name, last_name, phone, profile_image, branch_id, permissions 
                           FROM admins WHERE user_id = :user_id";
            break;
        case 'super_admin':
            $detailQuery = "SELECT id, first_name, last_name, phone, profile_image, permissions 
                           FROM super_admins WHERE user_id = :user_id";
            break;
        default:
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'This user role is not supported by the system.'
            ]);
            exit;
    }

    $detailStmt = $db->prepare($detailQuery);
    $detailStmt->bindParam(':user_id', $user['id']);
    $detailStmt->execute();
    $userDetails = $detailStmt->fetch(PDO::FETCH_ASSOC);

    if ($user['role'] === 'customer') {
        $assignedBranchId = resolveCustomerBranchIdForLogin($db, $user['id']);
    } elseif (in_array($user['role'], ['cashier', 'rider', 'admin'], true)) {
        $assignedBranchId = $userDetails['branch_id'] ?? null;
        // For cashiers, require explicit branch assignment - no fallback
        if ($user['role'] === 'cashier' && ($assignedBranchId === null || $assignedBranchId === '')) {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Cashier must be assigned to a branch to login. Please contact an administrator.'
            ]);
            exit;
        }
        // For riders and admins, fallback to first active branch if not assigned
        if (in_array($user['role'], ['rider', 'admin'], true) && ($assignedBranchId === null || $assignedBranchId === '')) {
            $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
            $defaultBranchStmt = $db->prepare($defaultBranchQuery);
            $defaultBranchStmt->execute();
            $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
            $assignedBranchId = $defaultBranch ? (int)$defaultBranch['id'] : null;
        }
    }
    
    // Generate JWT token
    $jwt = new JWT();
    $token = $jwt->encode([
        'user_id' => $user['id'],
        'email' => $user['email'],
        'role' => $user['role'],
        'branch_id' => $assignedBranchId ?? ($userDetails['branch_id'] ?? null)
    ]);
    
    // Generate refresh token
    $refreshToken = $jwt->generateRefreshToken($user['id']);
    
    // Log activity
    $logQuery = "INSERT INTO activity_logs (user_id, user_type, action, description, ip_address) 
                 VALUES (:user_id, :user_type, 'login', 'User logged in', :ip_address)";
    $logStmt = $db->prepare($logQuery);
    $logStmt->bindParam(':user_id', $user['id']);
    $logStmt->bindParam(':user_type', $user['role']);
    $logStmt->bindParam(':ip_address', $_SERVER['REMOTE_ADDR']);
    $logStmt->execute();
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Login successful',
        'data' => [
            'user_id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
            'branch_id' => $assignedBranchId ?? ($userDetails['branch_id'] ?? null),
            'token' => $token,
            'refresh_token' => $refreshToken,
            'profile' => $userDetails
        ]
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?>
