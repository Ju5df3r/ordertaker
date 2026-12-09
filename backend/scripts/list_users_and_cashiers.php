<?php
require_once __DIR__ . '/../config/database.php';
$database = new Database();
$db = $database->getConnection();

try {
    echo "Users:\n";
    $uStmt = $db->prepare("SELECT id, username, email, role, first_name, last_name FROM users ORDER BY id DESC LIMIT 50");
    $uStmt->execute();
    $users = $uStmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($users as $u) {
        echo sprintf("id=%s | username=%s | role=%s | name=%s %s\n", $u['id'], $u['username'] ?? '', $u['role'] ?? '', $u['first_name'] ?? '', $u['last_name'] ?? '');
    }

    echo "\nCashiers:\n";
    $cStmt = $db->prepare("SELECT c.id, c.user_id, c.branch_id, u.username, u.first_name, u.last_name FROM cashiers c LEFT JOIN users u ON c.user_id = u.id ORDER BY c.id DESC");
    $cStmt->execute();
    $cashiers = $cStmt->fetchAll(PDO::FETCH_ASSOC);
    if (!$cashiers) {
        echo "(no rows)\n";
    } else {
        foreach ($cashiers as $c) {
            echo sprintf("cashier_id=%s | user_id=%s | username=%s | name=%s %s | branch_id=%s\n", $c['id'], $c['user_id'], $c['username'] ?? '', $c['first_name'] ?? '', $c['last_name'] ?? '', $c['branch_id']);
        }
    }

    echo "\nBranches:\n";
    $bStmt = $db->prepare("SELECT id, name, is_active FROM branches ORDER BY id ASC");
    $bStmt->execute();
    $branches = $bStmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($branches as $b) {
        echo sprintf("id=%s | name=%s | active=%s\n", $b['id'], $b['name'], $b['is_active']);
    }

} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
    exit(1);
}

?>