<?php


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
        // list staff by role
        $role = isset($_GET['role']) ? $_GET['role'] : null;
        if (!$role || !in_array($role, ['rider','cashier','admin'])) {
            http_response_code(400);
            echo json_encode(['success'=>false,'message'=>'Invalid or missing role']);
            exit;
        }

        try {
            $payload = $auth->authenticate();
            
            // For cashiers, always get their specific branch_id from the cashiers table
            if ($payload['role'] === 'cashier') {
                $cashierQuery = "SELECT branch_id FROM cashiers WHERE user_id = :user_id LIMIT 1";
                $cashierStmt = $db->prepare($cashierQuery);
                $cashierStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $cashierStmt->execute();
                $cashier = $cashierStmt->fetch(PDO::FETCH_ASSOC);
                $branchId = $cashier ? (int)$cashier['branch_id'] : null;
            } else {
                $branchId = isset($payload['branch_id']) ? (int)$payload['branch_id'] : null;
            }

            if ($role === 'rider') {
                $query = "SELECT u.id as user_id, u.email, u.role, u.is_active, u.status, r.id as rider_id, r.first_name, r.last_name, r.phone, r.branch_id, r.is_online, r.resume_file, r.resume_name FROM users u JOIN riders r ON r.user_id = u.id WHERE u.role = 'rider'";
            } elseif ($role === 'cashier') {
                $query = "SELECT u.id as user_id, u.email, u.role, u.is_active, u.status, c.id as cashier_id, c.first_name, c.last_name, c.phone, c.branch_id, c.employee_id, c.resume_file, c.resume_name FROM users u JOIN cashiers c ON c.user_id = u.id WHERE u.role = 'cashier'";
            } else {
                $query = "SELECT u.id as user_id, u.email, u.role, u.is_active, u.status, a.id as admin_id, a.branch_id, a.first_name, a.last_name, a.phone, a.permissions, a.resume_file, a.resume_name FROM users u JOIN admins a ON a.user_id = u.id WHERE u.role = 'admin'";
            }

            // Filter by branch_id for non-super_admin users and ensure cashiers only see their branch
            if ($branchId && $payload['role'] !== 'super_admin') {
                $query .= " AND branch_id = :branch_id";
            }

            $stmt = $db->prepare($query);
            if ($branchId && $payload['role'] !== 'super_admin') {
                $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            }
            $stmt->execute();
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(['success'=>true,'data'=>$rows]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success'=>false,'message'=>'Database error: '.$e->getMessage()]);
        }
        break;

    case 'POST':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        $data = json_decode(file_get_contents("php://input"));

        if (!isset($data->email) || !isset($data->password) || !isset($data->role) || !isset($data->first_name) || !isset($data->last_name)) {
            http_response_code(400);
            echo json_encode(['success'=>false,'message'=>'email, password, role, first_name and last_name are required']);
            exit;
        }

        $role = in_array($data->role, ['admin','cashier','rider']) ? $data->role : null;
        if (!$role) {
            http_response_code(400);
            echo json_encode(['success'=>false,'message'=>'Unsupported role for staff creation']);
            exit;
        }

        try {
            $db->beginTransaction();

            $checkQuery = "SELECT id FROM users WHERE email = :email LIMIT 1";
            $checkStmt = $db->prepare($checkQuery);
            $checkStmt->bindParam(':email', $data->email);
            $checkStmt->execute();

            if ($checkStmt->rowCount() > 0) {
                http_response_code(409);
                echo json_encode(['success'=>false,'message'=>'A staff member with this email already exists']);
                exit;
            }

            $hashedPassword = password_hash($data->password, PASSWORD_DEFAULT);
            $requestedStatus = isset($data->status) ? strtolower((string)$data->status) : 'active';
            $validStatuses = ['active', 'suspended', 'fired'];
            $finalStatus = in_array($requestedStatus, $validStatuses, true) ? $requestedStatus : 'active';
            $isActive = isset($data->is_active) ? (int)$data->is_active : ($finalStatus === 'active' ? 1 : 0);
            if ($finalStatus !== 'active') {
                $isActive = 0;
            }

            // Use branch_id from payload or from authenticated user (for remote access). Never invent a stale fake branch.
            $branchId = isset($data->branch_id) ? (int)$data->branch_id : (isset($payload['branch_id']) ? (int)$payload['branch_id'] : null);
            
            // For cashier creation, require explicit branch_id assignment
            if ($role === 'cashier' && $branchId === null) {
                throw new Exception('Branch ID is required when creating a cashier. Cashiers must be assigned to a specific branch.');
            }
            
            // For other roles, fallback to first active branch if not specified
            if ($branchId === null && $role !== 'cashier') {
                $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
                $defaultBranchStmt = $db->prepare($defaultBranchQuery);
                $defaultBranchStmt->execute();
                $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
                $branchId = $defaultBranch ? (int)$defaultBranch['id'] : null;
            }
            
            if ($branchId === null) {
                throw new Exception('No active branch is available for this operation');
            }

            $userQuery = "INSERT INTO users (email, password, role, is_active, status) VALUES (:email, :password, :role, :is_active, :status)";
            $userStmt = $db->prepare($userQuery);
            $userStmt->bindParam(':email', $data->email);
            $userStmt->bindParam(':password', $hashedPassword);
            $userStmt->bindParam(':role', $role);
            $userStmt->bindParam(':is_active', $isActive, PDO::PARAM_INT);
            $userStmt->bindParam(':status', $finalStatus);
            $userStmt->execute();
            $userId = $db->lastInsertId();

            $resumeFile = isset($data->resume_file) ? trim((string)$data->resume_file) : null;
            $resumeName = isset($data->resume_name) ? trim((string)$data->resume_name) : null;

            if ($role === 'admin') {
                $profileQuery = "INSERT INTO admins (user_id, branch_id, first_name, last_name, phone, resume_file, resume_name, permissions)
                                 VALUES (:user_id, :branch_id, :first_name, :last_name, :phone, :resume_file, :resume_name, :permissions)";
                $profileStmt = $db->prepare($profileQuery);
                $profileStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
                $profileStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
                $profileStmt->bindParam(':first_name', $data->first_name);
                $profileStmt->bindParam(':last_name', $data->last_name);
                $profileStmt->bindParam(':phone', $data->phone);
                $profileStmt->bindParam(':resume_file', $resumeFile);
                $profileStmt->bindParam(':resume_name', $resumeName);
                $permissions = json_encode(['manage_products' => true, 'manage_categories' => true, 'manage_orders' => true]);
                $profileStmt->bindParam(':permissions', $permissions);
                $profileStmt->execute();
            } elseif ($role === 'cashier') {
                $employeeId = isset($data->employee_id) ? $data->employee_id : 'CASH-' . strtoupper(substr($data->first_name, 0, 2)) . $userId;
                $profileQuery = "INSERT INTO cashiers (user_id, branch_id, first_name, last_name, phone, resume_file, resume_name, employee_id)
                                 VALUES (:user_id, :branch_id, :first_name, :last_name, :phone, :resume_file, :resume_name, :employee_id)";
                $profileStmt = $db->prepare($profileQuery);
                $profileStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
                $profileStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
                $profileStmt->bindParam(':first_name', $data->first_name);
                $profileStmt->bindParam(':last_name', $data->last_name);
                $profileStmt->bindParam(':phone', $data->phone);
                $profileStmt->bindParam(':resume_file', $resumeFile);
                $profileStmt->bindParam(':resume_name', $resumeName);
                $profileStmt->bindParam(':employee_id', $employeeId);
                $profileStmt->execute();
            } else {
                $profileQuery = "INSERT INTO riders (user_id, branch_id, first_name, last_name, phone, resume_file, resume_name)
                                 VALUES (:user_id, :branch_id, :first_name, :last_name, :phone, :resume_file, :resume_name)";
                $profileStmt = $db->prepare($profileQuery);
                $profileStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
                $profileStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
                $profileStmt->bindParam(':first_name', $data->first_name);
                $profileStmt->bindParam(':last_name', $data->last_name);
                $profileStmt->bindParam(':phone', $data->phone);
                $profileStmt->bindParam(':resume_file', $resumeFile);
                $profileStmt->bindParam(':resume_name', $resumeName);
                $profileStmt->execute();
            }

            $db->commit();
            echo json_encode(['success'=>true,'message'=>'Staff created successfully','data'=>['user_id'=>$userId]]);
        } catch (PDOException $e) {
            $db->rollBack();
            http_response_code(500);
            echo json_encode(['success'=>false,'message'=>'Database error: '.$e->getMessage()]);
        }
        break;

    case 'PUT':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        $data = json_decode(file_get_contents("php://input"));
        if (!isset($data->user_id) || !isset($data->role)) {
            http_response_code(400);
            echo json_encode(['success'=>false,'message'=>'user_id and role are required']);
            exit;
        }

        try {
            $db->beginTransaction();

            $adminBranchId = null;
            if ($data->role === 'admin') {
                $branchQuery = "SELECT branch_id FROM admins WHERE user_id = :user_id LIMIT 1";
                $branchStmt = $db->prepare($branchQuery);
                $branchStmt->bindParam(':user_id', $data->user_id, PDO::PARAM_INT);
                $branchStmt->execute();
                $adminBranch = $branchStmt->fetch(PDO::FETCH_ASSOC);
                $adminBranchId = $adminBranch ? (int)$adminBranch['branch_id'] : null;
            }

            $requestedStatus = isset($data->status) ? strtolower((string)$data->status) : null;
            $validStatuses = ['active', 'suspended', 'fired'];
            $statusValue = in_array($requestedStatus, $validStatuses, true) ? $requestedStatus : ((isset($data->is_active) && (int)$data->is_active === 0) ? 'suspended' : 'active');
            $isActiveValue = $statusValue === 'active' ? 1 : 0;

            $updateUserQ = "UPDATE users SET email = :email, is_active = :is_active, status = :status WHERE id = :id";
            $uStmt = $db->prepare($updateUserQ);
            $uStmt->bindParam(':email', $data->email);
            $uStmt->bindParam(':is_active', $isActiveValue, PDO::PARAM_INT);
            $uStmt->bindParam(':status', $statusValue);
            $uStmt->bindParam(':id', $data->user_id, PDO::PARAM_INT);
            $uStmt->execute();

            $branchId = isset($data->branch_id) ? (int)$data->branch_id : null;
            if ($branchId === null) {
                $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
                $defaultBranchStmt = $db->prepare($defaultBranchQuery);
                $defaultBranchStmt->execute();
                $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
                $branchId = $defaultBranch ? (int)$defaultBranch['id'] : null;
            }
            if ($branchId === null) {
                throw new Exception('No active branch is available for this operation');
            }

            if ($data->role === 'rider') {
                $q = "UPDATE riders SET branch_id = :branch_id, first_name = :first_name, last_name = :last_name, phone = :phone, resume_file = :resume_file, resume_name = :resume_name WHERE user_id = :user_id";
            } elseif ($data->role === 'cashier') {
                $q = "UPDATE cashiers SET branch_id = :branch_id, first_name = :first_name, last_name = :last_name, phone = :phone, resume_file = :resume_file, resume_name = :resume_name WHERE user_id = :user_id";
            } elseif ($data->role === 'super_admin') {
                $q = "UPDATE super_admins SET first_name = :first_name, last_name = :last_name, phone = :phone WHERE user_id = :user_id";
            } else {
                $q = "UPDATE admins SET branch_id = :branch_id, first_name = :first_name, last_name = :last_name, phone = :phone, resume_file = :resume_file, resume_name = :resume_name WHERE user_id = :user_id";
            }

            $rStmt = $db->prepare($q);
            if ($data->role !== 'super_admin') {
                $rStmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            }
            $resumeFile = isset($data->resume_file) ? trim((string)$data->resume_file) : null;
            $resumeName = isset($data->resume_name) ? trim((string)$data->resume_name) : null;
            $rStmt->bindParam(':resume_file', $resumeFile);
            $rStmt->bindParam(':resume_name', $resumeName);
            $rStmt->bindParam(':first_name', $data->first_name);
            $rStmt->bindParam(':last_name', $data->last_name);
            $rStmt->bindParam(':phone', $data->phone);
            $rStmt->bindParam(':user_id', $data->user_id);
            $rStmt->execute();

            if (isset($data->password) && !empty($data->password)) {
                $hash = password_hash($data->password, PASSWORD_DEFAULT);
                $pStmt = $db->prepare("UPDATE users SET password = :p WHERE id = :id");
                $pStmt->bindParam(':p', $hash);
                $pStmt->bindParam(':id', $data->user_id);
                $pStmt->execute();
            }

            if ($data->role === 'admin') {
                $branchToCheck = $adminBranchId ?? $branchId;
                $activeAdminsQuery = "
                    SELECT COUNT(*) as active_admins
                    FROM admins a
                    INNER JOIN users u ON u.id = a.user_id
                    WHERE a.branch_id = :branch_id AND u.is_active = 1
                ";
                $activeAdminsStmt = $db->prepare($activeAdminsQuery);
                $activeAdminsStmt->bindParam(':branch_id', $branchToCheck, PDO::PARAM_INT);
                $activeAdminsStmt->execute();
                $activeAdmins = $activeAdminsStmt->fetch(PDO::FETCH_ASSOC);

                $branchStatus = ((int)($activeAdmins['active_admins'] ?? 0)) > 0 ? 1 : 0;
                $branchUpdateQuery = "UPDATE branches SET is_active = :is_active WHERE id = :branch_id";
                $branchUpdateStmt = $db->prepare($branchUpdateQuery);
                $branchUpdateStmt->bindParam(':is_active', $branchStatus, PDO::PARAM_INT);
                $branchUpdateStmt->bindParam(':branch_id', $branchToCheck, PDO::PARAM_INT);
                $branchUpdateStmt->execute();
            }

            $db->commit();
            echo json_encode(['success'=>true,'message'=>'Staff updated']);
        } catch (PDOException $e) {
            $db->rollBack();
            http_response_code(500);
            echo json_encode(['success'=>false,'message'=>'Database error: '.$e->getMessage()]);
        }
        break;

    case 'DELETE':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(['success'=>false,'message'=>'id required']);
            exit;
        }

        try {
            $db->beginTransaction();

            $userId = (int)$_GET['id'];

            // First, get the user's role to determine which table to update
            $roleQuery = "SELECT role FROM users WHERE id = :id LIMIT 1";
            $roleStmt = $db->prepare($roleQuery);
            $roleStmt->bindParam(':id', $userId, PDO::PARAM_INT);
            $roleStmt->execute();
            $user = $roleStmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                http_response_code(404);
                echo json_encode(['success'=>false,'message'=>'User not found']);
                exit;
            }

            // Deactivate the user account first so all related auth checks stop immediately.
            $userQuery = "UPDATE users SET is_active = 0 WHERE id = :id";
            $userStmt = $db->prepare($userQuery);
            $userStmt->bindParam(':id', $userId, PDO::PARAM_INT);
            $userStmt->execute();

            $branchIdToUpdate = null;
            if ($user['role'] === 'admin') {
                $adminBranchQuery = "SELECT branch_id FROM admins WHERE user_id = :id LIMIT 1";
                $adminBranchStmt = $db->prepare($adminBranchQuery);
                $adminBranchStmt->bindParam(':id', $userId, PDO::PARAM_INT);
                $adminBranchStmt->execute();
                $adminBranch = $adminBranchStmt->fetch(PDO::FETCH_ASSOC);
                $branchIdToUpdate = $adminBranch ? (int)$adminBranch['branch_id'] : null;
            }

            // Remove the role-specific record based on the user's current role and also clean
            // any stale profile rows left behind by earlier failed deletions.
            if ($user['role'] === 'admin' || $user['role'] === 'super_admin') {
                $adminQuery = "DELETE FROM admins WHERE user_id = :id";
                $adminStmt = $db->prepare($adminQuery);
                $adminStmt->bindParam(':id', $userId, PDO::PARAM_INT);
                $adminStmt->execute();
            }

            if ($user['role'] === 'cashier') {
                $cashierQuery = "DELETE FROM cashiers WHERE user_id = :id";
                $cashierStmt = $db->prepare($cashierQuery);
                $cashierStmt->bindParam(':id', $userId, PDO::PARAM_INT);
                $cashierStmt->execute();
            }

            if ($user['role'] === 'rider') {
                $riderQuery = "DELETE FROM riders WHERE user_id = :id";
                $riderStmt = $db->prepare($riderQuery);
                $riderStmt->bindParam(':id', $userId, PDO::PARAM_INT);
                $riderStmt->execute();
            }

            // Extra safety for stale orphan rows created by earlier partial deletes.
            $cleanupQuery = "DELETE FROM admins WHERE user_id = :id";
            $cleanupStmt = $db->prepare($cleanupQuery);
            $cleanupStmt->bindParam(':id', $userId, PDO::PARAM_INT);
            $cleanupStmt->execute();

            if ($branchIdToUpdate !== null) {
                $remainingAdminsQuery = "
                    SELECT COUNT(*) as active_admins
                    FROM admins a
                    INNER JOIN users u ON u.id = a.user_id
                    WHERE a.branch_id = :branch_id AND u.is_active = 1
                ";
                $remainingAdminsStmt = $db->prepare($remainingAdminsQuery);
                $remainingAdminsStmt->bindParam(':branch_id', $branchIdToUpdate, PDO::PARAM_INT);
                $remainingAdminsStmt->execute();
                $remainingAdmins = $remainingAdminsStmt->fetch(PDO::FETCH_ASSOC);

                $branchStatus = ((int)($remainingAdmins['active_admins'] ?? 0)) > 0 ? 1 : 0;
                $branchUpdateQuery = "UPDATE branches SET is_active = :is_active WHERE id = :branch_id";
                $branchUpdateStmt = $db->prepare($branchUpdateQuery);
                $branchUpdateStmt->bindParam(':is_active', $branchStatus, PDO::PARAM_INT);
                $branchUpdateStmt->bindParam(':branch_id', $branchIdToUpdate, PDO::PARAM_INT);
                $branchUpdateStmt->execute();

                $branchNameQuery = "SELECT name FROM branches WHERE id = :branch_id LIMIT 1";
                $branchNameStmt = $db->prepare($branchNameQuery);
                $branchNameStmt->bindParam(':branch_id', $branchIdToUpdate, PDO::PARAM_INT);
                $branchNameStmt->execute();
                $branchNameResult = $branchNameStmt->fetch(PDO::FETCH_ASSOC);
                $branchName = $branchNameResult['name'] ?? 'Unknown Branch';

                $logDescription = $branchStatus === 1
                    ? "Branch restored: {$branchName}"
                    : "Branch deactivated: {$branchName}";
                $logAction = $branchStatus === 1 ? 'branch_reactivated' : 'branch_deactivated';

                $logQuery = "INSERT INTO activity_logs (user_id, user_type, action, entity_type, entity_id, description, ip_address, user_agent)
                             VALUES (:user_id, :user_type, :action, 'branch', :entity_id, :description, :ip_address, :user_agent)";
                $logStmt = $db->prepare($logQuery);
                $logStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
                $logStmt->bindValue(':user_type', $user['role']);
                $logStmt->bindValue(':action', $logAction);
                $logStmt->bindParam(':entity_id', $branchIdToUpdate, PDO::PARAM_INT);
                $logStmt->bindValue(':description', $logDescription);
                $logStmt->bindValue(':ip_address', $_SERVER['REMOTE_ADDR'] ?? null);
                $logStmt->bindValue(':user_agent', $_SERVER['HTTP_USER_AGENT'] ?? null);
                $logStmt->execute();
            }

            $db->commit();
            echo json_encode(['success'=>true,'message'=>'Staff deactivated and removed from system']);
        } catch (PDOException $e) {
            $db->rollBack();
            http_response_code(500);
            echo json_encode(['success'=>false,'message'=>'Database error: '.$e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success'=>false,'message'=>'Method not allowed']);
        break;
}

?>
