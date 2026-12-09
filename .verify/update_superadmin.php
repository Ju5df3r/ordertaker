<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=coffee_lang;charset=utf8mb4', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

$hash = password_hash('superadmin123', PASSWORD_DEFAULT);

$stmt = $pdo->prepare("UPDATE users SET role = 'super_admin', password = ?, is_active = 1 WHERE email = 'superadmin@coffeelang.com'");
$stmt->execute([$hash]);

$pdo->exec("DELETE FROM super_admins WHERE user_id = (SELECT id FROM users WHERE email = 'superadmin@coffeelang.com')");
$pdo->exec("INSERT INTO super_admins (user_id, first_name, last_name, phone, permissions) VALUES ((SELECT id FROM users WHERE email = 'superadmin@coffeelang.com'), 'Super', 'Admin', '+1234567891', '{\"all\":true,\"manage_admins\":true,\"view_logs\":true}')");

$row = $pdo->query("SELECT email, role, is_active FROM users WHERE email = 'superadmin@coffeelang.com'")->fetch(PDO::FETCH_ASSOC);
var_export($row);
echo PHP_EOL;

$context = stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json\r\nAccept: application/json",
        'content' => json_encode([
            'email' => 'superadmin@coffeelang.com',
            'password' => 'superadmin123',
        ]),
    ],
]);

$response = file_get_contents('http://localhost/ordertaker/backend/api/login.php', false, $context);
if ($response === false) {
    fwrite(STDERR, "LOGIN_REQUEST_FAILED\n");
    exit(1);
}

echo $response;
