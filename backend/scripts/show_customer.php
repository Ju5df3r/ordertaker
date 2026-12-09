<?php
require_once __DIR__ . '/../config/database.php';
$database = new Database();
$db = $database->getConnection();
$customerId = $argv[1] ?? 9;
$stmt = $db->prepare("SELECT * FROM customers WHERE id = :id LIMIT 1");
$stmt->bindParam(':id', $customerId);
$stmt->execute();
$row = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$row) {
    echo "Customer not found\n";
    exit(0);
}
echo json_encode($row, JSON_PRETTY_PRINT) . "\n";
?>