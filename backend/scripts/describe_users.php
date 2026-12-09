<?php
require_once __DIR__ . '/../config/database.php';
$database = new Database();
$db = $database->getConnection();
try {
    echo "Users table columns:\n";
    $stmt = $db->query("SHOW FULL COLUMNS FROM users");
    $cols = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($cols as $c) {
        echo $c['Field'] . " => " . $c['Type'] . "\n";
    }

    echo "\nSample users rows:\n";
    $rows = $db->query("SELECT * FROM users ORDER BY id DESC LIMIT 10")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $r) {
        print_r($r);
        echo "---\n";
    }
} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
}
?>