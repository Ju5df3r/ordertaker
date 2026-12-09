<?php
/**
 * Admin Dashboard API
 * GET /api/admin/dashboard.php - Get dashboard statistics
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

switch ($method) {
    case 'GET':
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        try {
            // Get total customers
            $customersQuery = "SELECT COUNT(*) as total FROM customers";
            $customersStmt = $db->prepare($customersQuery);
            $customersStmt->execute();
            $totalCustomers = $customersStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get total riders
            $ridersQuery = "SELECT COUNT(*) as total FROM riders";
            $ridersStmt = $db->prepare($ridersQuery);
            $ridersStmt->execute();
            $totalRiders = $ridersStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get online riders
            $onlineRidersQuery = "SELECT COUNT(*) as total FROM riders WHERE is_online = 1";
            $onlineRidersStmt = $db->prepare($onlineRidersQuery);
            $onlineRidersStmt->execute();
            $onlineRiders = $onlineRidersStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get total orders today
            $todayOrdersQuery = "SELECT COUNT(*) as total FROM orders WHERE DATE(created_at) = CURDATE()";
            $todayOrdersStmt = $db->prepare($todayOrdersQuery);
            $todayOrdersStmt->execute();
            $todayOrders = $todayOrdersStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get total orders this month
            $monthOrdersQuery = "SELECT COUNT(*) as total FROM orders WHERE YEAR(created_at) = YEAR(CURDATE()) AND MONTH(created_at) = MONTH(CURDATE())";
            $monthOrdersStmt = $db->prepare($monthOrdersQuery);
            $monthOrdersStmt->execute();
            $monthOrders = $monthOrdersStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get total revenue today
            $todayRevenueQuery = "SELECT SUM(total) as total FROM orders WHERE DATE(created_at) = CURDATE() AND status != 'cancelled'";
            $todayRevenueStmt = $db->prepare($todayRevenueQuery);
            $todayRevenueStmt->execute();
            $todayRevenue = $todayRevenueStmt->fetch(PDO::FETCH_ASSOC)['total'] ?? 0;
            
            // Get total revenue this month
            $monthRevenueQuery = "SELECT SUM(total) as total FROM orders WHERE YEAR(created_at) = YEAR(CURDATE()) AND MONTH(created_at) = MONTH(CURDATE()) AND status != 'cancelled'";
            $monthRevenueStmt = $db->prepare($monthRevenueQuery);
            $monthRevenueStmt->execute();
            $monthRevenue = $monthRevenueStmt->fetch(PDO::FETCH_ASSOC)['total'] ?? 0;
            
            // Get total products
            $productsQuery = "SELECT COUNT(*) as total FROM products WHERE is_active = 1";
            $productsStmt = $db->prepare($productsQuery);
            $productsStmt->execute();
            $totalProducts = $productsStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get total categories
            $categoriesQuery = "SELECT COUNT(*) as total FROM categories WHERE is_active = 1";
            $categoriesStmt = $db->prepare($categoriesQuery);
            $categoriesStmt->execute();
            $totalCategories = $categoriesStmt->fetch(PDO::FETCH_ASSOC)['total'];
            
            // Get order status breakdown
            $statusQuery = "SELECT status, COUNT(*) as count FROM orders GROUP BY status";
            $statusStmt = $db->prepare($statusQuery);
            $statusStmt->execute();
            $orderStatus = $statusStmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Get recent orders
            $recentOrdersQuery = "SELECT o.*, c.first_name, c.last_name 
                                 FROM orders o
                                 LEFT JOIN customers c ON o.customer_id = c.id
                                 ORDER BY o.created_at DESC 
                                 LIMIT 10";
            $recentOrdersStmt = $db->prepare($recentOrdersQuery);
            $recentOrdersStmt->execute();
            $recentOrders = $recentOrdersStmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Get top selling products
            $topProductsQuery = "SELECT p.name, SUM(oi.quantity) as total_sold
                                FROM products p
                                JOIN order_items oi ON p.id = oi.product_id
                                JOIN orders o ON oi.order_id = o.id
                                WHERE o.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
                                GROUP BY p.id
                                ORDER BY total_sold DESC
                                LIMIT 5";
            $topProductsStmt = $db->prepare($topProductsQuery);
            $topProductsStmt->execute();
            $topProducts = $topProductsStmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Get revenue by day for the last 7 days
            $revenueChartQuery = "SELECT DATE(created_at) as date, SUM(total) as revenue
                                 FROM orders
                                 WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
                                 AND status != 'cancelled'
                                 GROUP BY DATE(created_at)
                                 ORDER BY date ASC";
            $revenueChartStmt = $db->prepare($revenueChartQuery);
            $revenueChartStmt->execute();
            $revenueChart = $revenueChartStmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Get low stock items
            $lowStockQuery = "SELECT p.name, i.quantity, i.low_stock_threshold
                             FROM inventory i
                             JOIN products p ON i.product_id = p.id
                             WHERE i.quantity <= i.low_stock_threshold
                             AND p.is_active = 1
                             ORDER BY i.quantity ASC
                             LIMIT 10";
            $lowStockStmt = $db->prepare($lowStockQuery);
            $lowStockStmt->execute();
            $lowStockItems = $lowStockStmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => [
                    'customers' => [
                        'total' => $totalCustomers
                    ],
                    'riders' => [
                        'total' => $totalRiders,
                        'online' => $onlineRiders
                    ],
                    'orders' => [
                        'today' => $todayOrders,
                        'month' => $monthOrders,
                        'status_breakdown' => $orderStatus
                    ],
                    'revenue' => [
                        'today' => $todayRevenue,
                        'month' => $monthRevenue,
                        'chart' => $revenueChart
                    ],
                    'products' => [
                        'total' => $totalProducts,
                        'top_selling' => $topProducts
                    ],
                    'categories' => [
                        'total' => $totalCategories
                    ],
                    'recent_orders' => $recentOrders,
                    'low_stock' => $lowStockItems
                ]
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
