<?php
// Run from browser or CLI: php fix_blob_product_images.php
require_once __DIR__ . '/../config/database.php';

$database = new Database();
$db = $database->getConnection();

// Placeholder PNG (1x1 transparent) base64
$placeholderBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=';
$uploadDir = dirname(__DIR__) . '/uploads/product_images/';
$placeholderPath = $uploadDir . 'placeholder.png';
$relativePlaceholder = '/ordertaker/backend/uploads/product_images/placeholder.png';

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

if (!file_exists($placeholderPath)) {
    file_put_contents($placeholderPath, base64_decode($placeholderBase64));
}

try {
    $query = "SELECT id, product_id, image_url FROM product_images WHERE image_url LIKE 'blob:%'";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$rows) {
        echo "No product_images entries with blob: URLs found.\n";
        exit(0);
    }

    echo "Found " . count($rows) . " blob entries.\n";

    $update = $db->prepare("UPDATE product_images SET image_url = :url WHERE id = :id");

    foreach ($rows as $r) {
        $update->execute([':url' => $relativePlaceholder, ':id' => $r['id']]);
        echo "Updated product_images.id={$r['id']} (product_id={$r['product_id']}) -> placeholder\n";
    }

    echo "Done. Please re-upload correct images for the affected products via the admin UI.\n";
} catch (PDOException $e) {
    echo "DB error: " . $e->getMessage() . "\n";
    exit(1);
}

?>