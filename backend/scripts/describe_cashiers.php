<?php
require_once __DIR__ . '/../config/database.php';
$database = new Database();
$db = $database->getConnection();
try {
    echo "Cashiers table columns:\n";
    $stmt = $db->query("SHOW FULL COLUMNS FROM cashiers");
    $cols = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($cols as $c) {
        echo $c['Field'] . " => " . $c['Type'] . "\n";
    }

    echo "\nCashiers rows:\n";
    $rows = $db->query("SELECT c.*, u.email AS user_email FROM cashiers c LEFT JOIN users u ON c.user_id = u.id ORDER BY c.id DESC")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $r) {
        print_r($r);
        echo "---\n";
    }
} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
}
?>