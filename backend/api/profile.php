<?php
/**
 * Profile API
 * PUT /api/profile.php - update current logged-in user's profile info
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../config/database.php';
require_once '../middleware/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$database = new Database();
$db = $database->getConnection();
$auth = new AuthMiddleware();

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

try {
    $payload = $auth->checkRole(['super_admin', 'admin', 'cashier', 'rider', 'customer']);
    $userId = (int)($payload['user_id'] ?? 0);
    $role = $payload['role'] ?? null;

    if (!$userId || !$role) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid account details']);
        exit;
    }

    $data = json_decode(file_get_contents('php://input'));
    if (!is_object($data)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid JSON payload']);
        exit;
    }

    $firstName = isset($data->first_name) ? trim((string)$data->first_name) : '';
    $lastName = isset($data->last_name) ? trim((string)$data->last_name) : '';
    $email = isset($data->email) ? trim((string)$data->email) : '';
    $phone = isset($data->phone) ? trim((string)$data->phone) : '';
    $location = isset($data->location) ? trim((string)$data->location) : null;
    $latitude = isset($data->latitude) && $data->latitude !== '' ? (float)$data->latitude : null;
    $longitude = isset($data->longitude) && $data->longitude !== '' ? (float)$data->longitude : null;
    $password = isset($data->password) && trim((string)$data->password) !== '' ? trim((string)$data->password) : null;

    if ($firstName === '' || $lastName === '' || $email === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'First name, last name, and email are required']);
        exit;
    }

    if ($password !== null && strlen($password) < 6) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Password must be at least 6 characters long']);
        exit;
    }

    $checkUserSql = 'SELECT id, email, role FROM users WHERE id = :id LIMIT 1';
    $checkUserStmt = $db->prepare($checkUserSql);
    $checkUserStmt->bindParam(':id', $userId, PDO::PARAM_INT);
    $checkUserStmt->execute();

    $userRow = $checkUserStmt->fetch(PDO::FETCH_ASSOC);
    if (!$userRow) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'User not found']);
        exit;
    }

    if (strtolower($email) !== strtolower((string)$userRow['email'])) {
        $duplicateSql = 'SELECT id FROM users WHERE email = :email AND id != :id LIMIT 1';
        $duplicateStmt = $db->prepare($duplicateSql);
        $duplicateStmt->bindParam(':email', $email);
        $duplicateStmt->bindParam(':id', $userId, PDO::PARAM_INT);
        $duplicateStmt->execute();

        if ($duplicateStmt->rowCount() > 0) {
            http_response_code(409);
            echo json_encode(['success' => false, 'message' => 'This email is already in use by another account']);
            exit;
        }
    }

    $db->beginTransaction();

    $userUpdateSql = 'UPDATE users SET email = :email';
    $userParams = [':email' => $email];

    if ($password !== null) {
        $userUpdateSql .= ', password = :password';
        $userParams[':password'] = password_hash($password, PASSWORD_DEFAULT);
    }

    $userUpdateSql .= ' WHERE id = :id';
    $userParams[':id'] = $userId;

    $userStmt = $db->prepare($userUpdateSql);
    foreach ($userParams as $key => $value) {
        $userStmt->bindValue($key, $value);
    }
    $userStmt->execute();

    $profileSql = null;
    switch ($role) {
        case 'super_admin':
            $profileSql = 'UPDATE super_admins SET first_name = :first_name, last_name = :last_name, phone = :phone WHERE user_id = :user_id';
            break;
        case 'admin':
            $profileSql = 'UPDATE admins SET first_name = :first_name, last_name = :last_name, phone = :phone WHERE user_id = :user_id';
            break;
        case 'cashier':
            $profileSql = 'UPDATE cashiers SET first_name = :first_name, last_name = :last_name, phone = :phone WHERE user_id = :user_id';
            break;
        case 'rider':
            $profileSql = 'UPDATE riders SET first_name = :first_name, last_name = :last_name, phone = :phone WHERE user_id = :user_id';
            break;
        case 'customer':
            $profileSql = 'UPDATE customers SET first_name = :first_name, last_name = :last_name, phone = :phone, latitude = :latitude, longitude = :longitude, location = :location WHERE user_id = :user_id';
            break;
        default:
            $db->rollBack();
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Unsupported role for profile update']);
            exit;
    }

    $profileStmt = $db->prepare($profileSql);
    $profileStmt->bindParam(':first_name', $firstName);
    $profileStmt->bindParam(':last_name', $lastName);
    $profileStmt->bindParam(':phone', $phone);

    if ($role === 'customer') {
        $profileStmt->bindParam(':latitude', $latitude);
        $profileStmt->bindParam(':longitude', $longitude);
        $profileStmt->bindParam(':location', $location);
    }

    $profileStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $profileStmt->execute();

    $db->commit();

    echo json_encode([
        'success' => true,
        'message' => 'Profile updated successfully',
        'data' => [
            'first_name' => $firstName,
            'last_name' => $lastName,
            'email' => $email,
            'phone' => $phone,
        ]
    ]);
} catch (Exception $e) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Profile update failed: ' . $e->getMessage()
    ]);
} catch (PDOException $e) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
