<?php
$hash = '$2y$10$JQs1PqZ/2S6gYmUh.XYNMO2ufZy60cdCbFhGxMew.OBJwjblM/OUO';
try {
    $pdo = new PDO('mysql:host=127.0.0.1;dbname=coffee_lang','root','', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    $stmt = $pdo->prepare('UPDATE users SET password = :p WHERE email = :e');
    $stmt->execute([':p' => $hash, ':e' => 'admin@coffeelang.com']);
    echo "Updated rows: " . $stmt->rowCount();
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
