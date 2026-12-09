<?php
/**
 * Cleanup Orphaned Admin Records
 * This script removes admin records that no longer have corresponding active user accounts
 */

require_once __DIR__ . '/../backend/config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    echo "Starting cleanup of orphaned admin records...\n\n";

    // Find orphaned admin records (admins without active users)
    $orphanQuery = "
        SELECT a.id, a.user_id, a.first_name, a.last_name, a.branch_id
        FROM admins a
        LEFT JOIN users u ON u.id = a.user_id
        WHERE u.id IS NULL OR u.is_active = 0
    ";

    $stmt = $db->prepare($orphanQuery);
    $stmt->execute();
    $orphans = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (empty($orphans)) {
        echo "No orphaned admin records found. Database is clean.\n";
        exit;
    }

    echo "Found " . count($orphans) . " orphaned admin record(s):\n";
    foreach ($orphans as $orphan) {
        echo "  - ID: {$orphan['id']}, User ID: {$orphan['user_id']}, Name: {$orphan['first_name']} {$orphan['last_name']}, Branch: {$orphan['branch_id']}\n";
    }

    echo "\nRemoving orphaned records...\n";

    $db->beginTransaction();

    $deleteQuery = "DELETE FROM admins WHERE user_id IN (
        SELECT a.user_id FROM admins a
        LEFT JOIN users u ON u.id = a.user_id
        WHERE u.id IS NULL OR u.is_active = 0
    )";

    $deleteStmt = $db->prepare($deleteQuery);
    $deleteStmt->execute();

    $deletedCount = $deleteStmt->rowCount();

    $db->commit();

    echo "Successfully removed {$deletedCount} orphaned admin record(s).\n";
    echo "Cleanup complete.\n";

} catch (PDOException $e) {
    $db->rollBack();
    echo "Error during cleanup: " . $e->getMessage() . "\n";
    exit(1);
}
?>
