<?php
require_once __DIR__ . '/../config/database.php';
$database = new Database();
$db = $database->getConnection();

try {
    $selectQuery = "SELECT o.id, o.customer_id FROM orders o WHERE o.branch_id IS NULL OR o.branch_id = ''";
    $selectStmt = $db->prepare($selectQuery);
    $selectStmt->execute();
    $rows = $selectStmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$rows) {
        echo "No orders with NULL branch_id found.\n";
        exit(0);
    }

    $updated = 0;
    foreach ($rows as $r) {
        $orderId = (int)$r['id'];
        $customerId = (int)$r['customer_id'];

        // Fetch customer info
        $custStmt = $db->prepare("SELECT branch_id, latitude, longitude FROM customers WHERE id = :id LIMIT 1");
        $custStmt->bindParam(':id', $customerId, PDO::PARAM_INT);
        $custStmt->execute();
        $cust = $custStmt->fetch(PDO::FETCH_ASSOC);

        $resolvedBranchId = null;
        if ($cust) {
            if (!empty($cust['branch_id'])) {
                $resolvedBranchId = (int)$cust['branch_id'];
            } elseif (!empty($cust['latitude']) && !empty($cust['longitude'])) {
                $branchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY ABS(latitude - :lat) + ABS(longitude - :lng) ASC LIMIT 1";
                $branchStmt = $db->prepare($branchQuery);
                $branchStmt->bindParam(':lat', $cust['latitude']);
                $branchStmt->bindParam(':lng', $cust['longitude']);
                $branchStmt->execute();
                $branchRow = $branchStmt->fetch(PDO::FETCH_ASSOC);
                if ($branchRow && isset($branchRow['id'])) {
                    $resolvedBranchId = (int)$branchRow['id'];
                }
            }
        }

        if ($resolvedBranchId === null) {
            // fallback to first active branch
            $defaultStmt = $db->prepare("SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1");
            $defaultStmt->execute();
            $def = $defaultStmt->fetch(PDO::FETCH_ASSOC);
            if ($def && isset($def['id'])) {
                $resolvedBranchId = (int)$def['id'];
            }
        }

        if ($resolvedBranchId !== null) {
            $updateStmt = $db->prepare("UPDATE orders SET branch_id = :branch_id WHERE id = :order_id");
            $updateStmt->bindParam(':branch_id', $resolvedBranchId, PDO::PARAM_INT);
            $updateStmt->bindParam(':order_id', $orderId, PDO::PARAM_INT);
            $updateStmt->execute();
            $updated++;
            echo "Updated order {$orderId} -> branch_id={$resolvedBranchId}\n";
        } else {
            echo "Could not resolve branch for order {$orderId}\n";
        }
    }

    echo "Done. Updated {$updated} orders.\n";
} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
    exit(1);
}
?>