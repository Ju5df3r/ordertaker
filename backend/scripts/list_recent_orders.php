<?php
require_once __DIR__ . '/../config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    $query = "SELECT o.id, o.order_number, o.branch_id, o.customer_id, o.status, o.order_type, o.created_at,
                     c.first_name AS customer_first_name, c.last_name AS customer_last_name
              FROM orders o
              LEFT JOIN customers c ON o.customer_id = c.id
              ORDER BY o.created_at DESC
              LIMIT 50";

    $stmt = $db->prepare($query);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$rows) {
        echo "No recent orders found.\n";
        exit(0);
    }

    foreach ($rows as $r) {
        $custName = trim(($r['customer_first_name'] ?? '') . ' ' . ($r['customer_last_name'] ?? ''));
        echo sprintf("ID: %d | Order#: %s | Branch: %s | CustomerID: %s | Customer: %s | Type: %s | Status: %s | Created: %s\n",
            $r['id'], $r['order_number'], var_export($r['branch_id'], true), var_export($r['customer_id'], true), $custName, $r['order_type'], $r['status'], $r['created_at']
        );
    }
} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
    exit(1);
}

?>