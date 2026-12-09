<?php
// Simple debug endpoint to list orders for a branch (no auth) — for developer testing only
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . '/../config/database.php';

$branch_id = null;
if (php_sapi_name() === 'cli') {
    $branch_id = isset($argv[1]) ? (int)$argv[1] : null;
} else {
    if (isset($_GET['branch_id']) && is_numeric($_GET['branch_id'])) {
        $branch_id = (int)$_GET['branch_id'];
    }
}

$database = new Database();
$db = $database->getConnection();

if ($branch_id === null) {
    echo json_encode([ 'success' => false, 'message' => 'branch_id required' ]);
    exit;
}

try {
        $query = "SELECT o.id, o.order_number, o.branch_id, o.customer_id, o.status, o.order_type, o.total, o.created_at,
                c.first_name AS customer_first_name, c.last_name AS customer_last_name, c.branch_id AS customer_branch
            FROM orders o
            LEFT JOIN customers c ON o.customer_id = c.id
            WHERE (o.branch_id = ? OR c.branch_id = ?)
            ORDER BY o.created_at DESC";

        $stmt = $db->prepare($query);
        $stmt->execute([$branch_id, $branch_id]);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([ 'success' => true, 'count' => count($rows), 'data' => $rows ]);
} catch (PDOException $e) {
    echo json_encode([ 'success' => false, 'message' => $e->getMessage() ]);
}

?>