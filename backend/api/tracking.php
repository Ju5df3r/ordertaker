<?php
/**
 * GPS Tracking API
 * POST /api/tracking.php - Update rider location
 * GET /api/tracking.php?order_id={id} - Get delivery tracking info
 * GET /api/tracking.php?rider_id={id} - Get rider current location
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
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

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'POST':
        $payload = $auth->checkRole(['rider']);
        
        $data = json_decode(file_get_contents("php://input"));
        if ($data === null && json_last_error() !== JSON_ERROR_NONE) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid JSON body'
            ]);
            exit;
        }

        try {
            $riderQuery = "SELECT id, is_online FROM riders WHERE user_id = :user_id LIMIT 1";
            $riderStmt = $db->prepare($riderQuery);
            $riderStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
            $riderStmt->execute();
            $rider = $riderStmt->fetch(PDO::FETCH_ASSOC);

            if (!$rider) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Rider profile not found'
                ]);
                exit;
            }

            if (isset($data->is_online)) {
                $onlineValue = (bool)$data->is_online;
                $toggleQuery = "UPDATE riders SET is_online = :is_online, last_location_update = NOW() WHERE id = :id";
                $toggleStmt = $db->prepare($toggleQuery);
                $toggleStmt->bindParam(':is_online', $onlineValue, PDO::PARAM_BOOL);
                $toggleStmt->bindParam(':id', $rider['id'], PDO::PARAM_INT);
                $toggleStmt->execute();

                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'message' => $onlineValue ? 'Rider clocked in successfully' : 'Rider clocked out successfully'
                ]);
                exit;
            }

            if (!isset($data->latitude) || !isset($data->longitude)) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Latitude and longitude are required'
                ]);
                exit;
            }

            // Update rider current location
            $updateRiderQuery = "UPDATE riders SET current_latitude = :latitude, current_longitude = :longitude, 
                                 last_location_update = NOW() WHERE id = :id";
            $updateRiderStmt = $db->prepare($updateRiderQuery);
            $updateRiderStmt->bindParam(':latitude', $data->latitude);
            $updateRiderStmt->bindParam(':longitude', $data->longitude);
            $updateRiderStmt->bindParam(':id', $rider['id']);
            $updateRiderStmt->execute();
            
            // Insert GPS location record
            $gpsQuery = "INSERT INTO gps_locations (rider_id, delivery_id, latitude, longitude, accuracy, speed, heading)
                        VALUES (:rider_id, :delivery_id, :latitude, :longitude, :accuracy, :speed, :heading)";
            $gpsStmt = $db->prepare($gpsQuery);
            $gpsStmt->bindParam(':rider_id', $rider['id']);
            $gpsStmt->bindParam(':delivery_id', $data->delivery_id);
            $gpsStmt->bindParam(':latitude', $data->latitude);
            $gpsStmt->bindParam(':longitude', $data->longitude);
            $gpsStmt->bindParam(':accuracy', $data->accuracy);
            $gpsStmt->bindParam(':speed', $data->speed);
            $gpsStmt->bindParam(':heading', $data->heading);
            $gpsStmt->execute();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Location updated successfully'
            ]);
            
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'GET':
        $payload = $auth->authenticate();
        
        if (isset($_GET['order_id'])) {
            // Get delivery tracking info for order
            $query = "SELECT d.*, 
                             r.first_name, r.last_name, r.phone, r.current_latitude, r.current_longitude,
                             o.order_number, o.status as order_status, o.delivery_address, o.delivery_latitude, o.delivery_longitude
                      FROM deliveries d
                      JOIN riders r ON d.rider_id = r.id
                      JOIN orders o ON d.order_id = o.id
                      WHERE d.order_id = :order_id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':order_id', $_GET['order_id']);
            $stmt->execute();
            
            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Delivery not found'
                ]);
                exit;
            }
            
            $delivery = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // Get recent GPS locations
            $gpsQuery = "SELECT latitude, longitude, recorded_at 
                        FROM gps_locations 
                        WHERE delivery_id = :delivery_id 
                        ORDER BY recorded_at DESC 
                        LIMIT 50";
            $gpsStmt = $db->prepare($gpsQuery);
            $gpsStmt->bindParam(':delivery_id', $delivery['id']);
            $gpsStmt->execute();
            $delivery['gps_history'] = $gpsStmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $delivery
            ]);
            
        } elseif (isset($_GET['rider_id'])) {
            // Get rider current location
            $query = "SELECT id, first_name, last_name, current_latitude, current_longitude, 
                             last_location_update, is_online
                      FROM riders 
                      WHERE id = :rider_id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':rider_id', $_GET['rider_id']);
            $stmt->execute();
            
            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Rider not found'
                ]);
                exit;
            }
            
            $rider = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $rider
            ]);
            
        } elseif ($payload['role'] === 'admin') {
            // Get all active riders (admin only)
            $query = "SELECT id, first_name, last_name, current_latitude, current_longitude, 
                             last_location_update, is_online, status
                      FROM riders 
                      WHERE is_online = 1 
                      ORDER BY last_location_update DESC";
            
            $stmt = $db->prepare($query);
            $stmt->execute();
            $riders = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $riders
            ]);
            
        } else {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Order ID or rider ID is required'
            ]);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        break;
}
?>
