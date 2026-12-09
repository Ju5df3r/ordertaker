<?php
/**
 * Super admin API
 * GET /api/super-admin.php?view=activity|admins|employees|sales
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

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();

$method = $_SERVER['REQUEST_METHOD'];

if ($method !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$payload = $auth->checkRole(['super_admin']);
$view = isset($_GET['view']) ? $_GET['view'] : 'activity';

try {
    if ($view === 'activity') {
        $query = "
            SELECT l.*, u.email,
                   CASE
                       WHEN l.user_type = 'customer' THEN c.first_name
                       WHEN l.user_type = 'rider' THEN r.first_name
                       WHEN l.user_type = 'cashier' THEN ca.first_name
                       WHEN l.user_type = 'admin' THEN a.first_name
                       WHEN l.user_type = 'super_admin' THEN sa.first_name
                       ELSE NULL
                   END as first_name,
                   CASE
                       WHEN l.user_type = 'customer' THEN c.last_name
                       WHEN l.user_type = 'rider' THEN r.last_name
                       WHEN l.user_type = 'cashier' THEN ca.last_name
                       WHEN l.user_type = 'admin' THEN a.last_name
                       WHEN l.user_type = 'super_admin' THEN sa.last_name
                       ELSE NULL
                   END as last_name
            FROM activity_logs l
            LEFT JOIN users u ON u.id = l.user_id
            LEFT JOIN customers c ON c.user_id = l.user_id AND l.user_type = 'customer'
            LEFT JOIN riders r ON r.user_id = l.user_id AND l.user_type = 'rider'
            LEFT JOIN cashiers ca ON ca.user_id = l.user_id AND l.user_type = 'cashier'
            LEFT JOIN admins a ON a.user_id = l.user_id AND l.user_type = 'admin'
            LEFT JOIN super_admins sa ON sa.user_id = l.user_id AND l.user_type = 'super_admin'
            ORDER BY l.created_at DESC
            LIMIT 50
        ";
        $stmt = $db->prepare($query);
        $stmt->execute();
        echo json_encode(['success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
        exit;
    }

    if ($view === 'admins') {
        $query = "
            SELECT u.id as user_id, u.email, u.role, u.is_active, u.status, a.id as admin_id,
                   a.branch_id, a.first_name, a.last_name, a.phone, a.permissions,
                   b.name as branch_name
            FROM users u
            JOIN admins a ON a.user_id = u.id
            LEFT JOIN branches b ON b.id = a.branch_id
            WHERE u.role = 'admin'
              AND u.is_active = 1
              AND a.user_id IS NOT NULL
            ORDER BY u.id ASC
        ";
        $stmt = $db->prepare($query);
        $stmt->execute();
        echo json_encode(['success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
        exit;
    }

    if ($view === 'employees') {
        $query = "
            SELECT
                u.id as user_id,
                u.email,
                u.role,
                u.is_active,
                u.status,
                c.id as cashier_id,
                c.first_name,
                c.last_name,
                c.phone,
                c.employee_id,
                c.branch_id,
                b.name as branch_name,
                c.resume_file,
                c.resume_name,
                CASE WHEN c.id IS NOT NULL THEN 'Cashier' ELSE 'Rider' END as role_label,
                NULL as is_online
            FROM users u
            LEFT JOIN cashiers c ON c.user_id = u.id
            LEFT JOIN branches b ON b.id = c.branch_id
            WHERE u.role = 'cashier'

            UNION ALL

            SELECT
                u.id as user_id,
                u.email,
                u.role,
                u.is_active,
                u.status,
                r.id as rider_id,
                r.first_name,
                r.last_name,
                r.phone,
                NULL as employee_id,
                r.branch_id,
                b.name as branch_name,
                r.resume_file,
                r.resume_name,
                'Rider' as role_label,
                r.is_online
            FROM users u
            LEFT JOIN riders r ON r.user_id = u.id
            LEFT JOIN branches b ON b.id = r.branch_id
            WHERE u.role = 'rider'
            ORDER BY user_id ASC
        ";
        $stmt = $db->prepare($query);
        $stmt->execute();
        echo json_encode(['success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
        exit;
    }

    if ($view === 'sales') {
        $overallQuery = "
            SELECT
                COUNT(*) AS total_orders,
                COALESCE(SUM(CASE WHEN o.status != 'cancelled' THEN o.total ELSE 0 END), 0) AS total_revenue,
                COALESCE(SUM(CASE WHEN DATE(o.created_at) = CURDATE() AND o.status != 'cancelled' THEN o.total ELSE 0 END), 0) AS today_sales,
                COALESCE(SUM(CASE WHEN o.status = 'cancelled' THEN o.total ELSE 0 END), 0) AS cancelled_sales
            FROM orders o
            INNER JOIN branches b ON b.id = o.branch_id
            WHERE b.is_active = 1
        ";
        $overallStmt = $db->prepare($overallQuery);
        $overallStmt->execute();
        $overall = $overallStmt->fetch(PDO::FETCH_ASSOC) ?: ['total_orders' => 0, 'total_revenue' => 0, 'today_sales' => 0, 'cancelled_sales' => 0];

        $branchSalesQuery = "
            SELECT
                b.id AS branch_id,
                b.name AS branch_name,
                COALESCE(SUM(CASE WHEN o.status != 'cancelled' THEN o.total ELSE 0 END), 0) AS branch_sales,
                COUNT(DISTINCT CASE WHEN o.status != 'cancelled' THEN o.id END) AS order_count
            FROM branches b
            LEFT JOIN orders o ON o.branch_id = b.id
            WHERE b.is_active = 1
            GROUP BY b.id, b.name
            ORDER BY branch_sales DESC, b.name ASC
        ";
        $branchSalesStmt = $db->prepare($branchSalesQuery);
        $branchSalesStmt->execute();
        $branchSales = $branchSalesStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'data' => [
                'overall' => [
                    'total_orders' => (float)($overall['total_orders'] ?? 0),
                    'total_revenue' => (float)($overall['total_revenue'] ?? 0),
                    'today_sales' => (float)($overall['today_sales'] ?? 0),
                    'cancelled_sales' => (float)($overall['cancelled_sales'] ?? 0),
                ],
                'branches' => array_map(function ($branch) {
                    return [
                        'branch_id' => (int)($branch['branch_id'] ?? 0),
                        'branch_name' => $branch['branch_name'] ?? 'Unknown Branch',
                        'branch_sales' => (float)($branch['branch_sales'] ?? 0),
                        'order_count' => (int)($branch['order_count'] ?? 0),
                    ];
                }, $branchSales),
            ]
        ]);
        exit;
    }

    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid view parameter']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
