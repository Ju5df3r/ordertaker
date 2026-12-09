<?php
/**
 * Authentication Middleware
 * COFFEE LANG - PHP Backend
 */

require_once __DIR__ . '/../config/jwt.php';

class AuthMiddleware {
    private $jwt;
    
    public function __construct() {
        $this->jwt = new JWT();
    }
    
    public function authenticate() {
        // Try to obtain Authorization header from multiple server sources to
        // support different server configurations (Apache, CGI, FastCGI).
        $authHeader = '';

        if (function_exists('getallheaders')) {
            $headers = getallheaders();
            if (isset($headers['Authorization'])) {
                $authHeader = $headers['Authorization'];
            } elseif (isset($headers['authorization'])) {
                $authHeader = $headers['authorization'];
            }
        }

        if (empty($authHeader)) {
            if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
                $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
            } elseif (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
                $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
            } elseif (!empty($_SERVER['Authorization'])) {
                $authHeader = $_SERVER['Authorization'];
            }
        }

        if (empty($authHeader)) {
            $this->sendUnauthorized('Authorization header missing');
            exit;
        }

        $token = str_replace('Bearer ', '', $authHeader);

        $payload = $this->jwt->decode($token);

        if (!$payload) {
            $this->sendUnauthorized('Invalid or expired token');
            exit;
        }

        // Add branch_id to payload if not present (for backward compatibility)
        if (!isset($payload['branch_id'])) {
            require_once __DIR__ . '/../config/database.php';
            $database = new Database();
            $db = $database->getConnection();

            if ($payload['role'] === 'customer') {
                $customerQuery = "SELECT latitude, longitude FROM customers WHERE user_id = :user_id LIMIT 1";
                $customerStmt = $db->prepare($customerQuery);
                $customerStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $customerStmt->execute();
                $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);

                if ($customer && $customer['latitude'] !== null && $customer['longitude'] !== null) {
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
                    $payload['branch_id'] = $branch ? (int)$branch['id'] : null;
                } else {
                    $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
                    $defaultBranchStmt = $db->prepare($defaultBranchQuery);
                    $defaultBranchStmt->execute();
                    $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
                    $payload['branch_id'] = $defaultBranch ? (int)$defaultBranch['id'] : null;
                }
            } elseif ($payload['role'] === 'admin') {
                $adminQuery = "SELECT branch_id FROM admins WHERE user_id = :user_id LIMIT 1";
                $adminStmt = $db->prepare($adminQuery);
                $adminStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $adminStmt->execute();
                $admin = $adminStmt->fetch(PDO::FETCH_ASSOC);
                $payload['branch_id'] = $admin['branch_id'] ?? null;
            } elseif ($payload['role'] === 'cashier') {
                $cashierQuery = "SELECT branch_id FROM cashiers WHERE user_id = :user_id LIMIT 1";
                $cashierStmt = $db->prepare($cashierQuery);
                $cashierStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $cashierStmt->execute();
                $cashier = $cashierStmt->fetch(PDO::FETCH_ASSOC);
                $payload['branch_id'] = $cashier['branch_id'] ?? null;
            } elseif ($payload['role'] === 'rider') {
                $riderQuery = "SELECT branch_id FROM riders WHERE user_id = :user_id LIMIT 1";
                $riderStmt = $db->prepare($riderQuery);
                $riderStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $riderStmt->execute();
                $rider = $riderStmt->fetch(PDO::FETCH_ASSOC);
                $payload['branch_id'] = $rider['branch_id'] ?? null;
            }
        }

        return $payload;
    }
    
    public function checkRole($allowedRoles) {
        $payload = $this->authenticate();
        $role = $payload['role'] ?? null;

        if (!$role) {
            $this->sendForbidden('Insufficient permissions');
            exit;
        }

        $isAdminAccess = in_array('admin', $allowedRoles, true) && $role === 'super_admin';
        if (in_array($role, $allowedRoles, true) || $isAdminAccess) {
            return $payload;
        }

        $this->sendForbidden('Insufficient permissions');
        exit;
    }
    
    private function sendUnauthorized($message) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'message' => $message
        ]);
    }
    
    private function sendForbidden($message) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => $message
        ]);
    }
    
    public function getUserId() {
        $payload = $this->authenticate();
        return $payload['user_id'];
    }
    
    public function getUserRole() {
        $payload = $this->authenticate();
        return $payload['role'];
    }
}
?>
