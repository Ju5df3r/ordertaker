<?php
/**
 * Payment API
 * POST /api/payment.php - Process payment
 * GET /api/payment.php?order_id={id} - Get payment status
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
        $payload = $auth->checkRole(['customer']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->order_id) || !isset($data->payment_method)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Order ID and payment method are required'
            ]);
            exit;
        }
        
        try {
            $db->beginTransaction();
            
            // Get order details
            $orderQuery = "SELECT * FROM orders WHERE id = :order_id";
            $orderStmt = $db->prepare($orderQuery);
            $orderStmt->bindParam(':order_id', $data->order_id);
            $orderStmt->execute();
            $order = $orderStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$order) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Order not found'
                ]);
                exit;
            }
            
            // Check if order already paid
            if ($order['payment_status'] === 'paid') {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Order already paid'
                ]);
                exit;
            }
            
            // Process payment based on method
            $transactionId = null;
            $paymentGateway = null;
            $status = 'completed';
            
            switch ($data->payment_method) {
                case 'cash':
                    $transactionId = 'CASH-' . $order['order_number'];
                    $paymentGateway = 'cash';
                    $status = 'pending'; // Payment will be collected on delivery
                    break;
                    
                case 'gcash':
                    // In production, integrate with GCash API
                    $transactionId = 'GCASH-' . time() . '-' . rand(1000, 9999);
                    $paymentGateway = 'gcash';
                    // Simulate payment processing
                    $status = 'completed';
                    break;
                    
                case 'maya':
                    // In production, integrate with Maya API
                    $transactionId = 'MAYA-' . time() . '-' . rand(1000, 9999);
                    $paymentGateway = 'maya';
                    // Simulate payment processing
                    $status = 'completed';
                    break;
                    
                case 'card':
                    // In production, integrate with payment gateway like Stripe
                    $transactionId = 'CARD-' . time() . '-' . rand(1000, 9999);
                    $paymentGateway = 'stripe';
                    // Simulate payment processing
                    $status = 'completed';
                    break;
                    
                default:
                    http_response_code(400);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Invalid payment method'
                    ]);
                    exit;
            }
            
            // Insert payment record
            $paymentQuery = "INSERT INTO payments (order_id, payment_method, amount, transaction_id, payment_gateway, status, payment_date)
                            VALUES (:order_id, :payment_method, :amount, :transaction_id, :payment_gateway, :status, NOW())";
            $paymentStmt = $db->prepare($paymentQuery);
            $paymentStmt->bindParam(':order_id', $data->order_id);
            $paymentStmt->bindParam(':payment_method', $data->payment_method);
            $paymentStmt->bindParam(':amount', $order['total']);
            $paymentStmt->bindParam(':transaction_id', $transactionId);
            $paymentStmt->bindParam(':payment_gateway', $paymentGateway);
            $paymentStmt->bindParam(':status', $status);
            $paymentStmt->execute();
            
            // Update order payment status
            $updateOrderQuery = "UPDATE orders SET payment_status = :payment_status, payment_method = :payment_method WHERE id = :order_id";
            $updateOrderStmt = $db->prepare($updateOrderQuery);
            $updateOrderStmt->bindParam(':payment_status', $status === 'completed' ? 'paid' : 'pending');
            $updateOrderStmt->bindParam(':payment_method', $data->payment_method);
            $updateOrderStmt->bindParam(':order_id', $data->order_id);
            $updateOrderStmt->execute();
            
            // If payment completed, confirm order
            if ($status === 'completed') {
                $confirmOrderQuery = "UPDATE orders SET status = 'confirmed' WHERE id = :order_id";
                $confirmOrderStmt = $db->prepare($confirmOrderQuery);
                $confirmOrderStmt->bindParam(':order_id', $data->order_id);
                $confirmOrderStmt->execute();
                
                // Create notification
                $customerQuery = "SELECT user_id FROM customers WHERE id = :customer_id";
                $customerStmt = $db->prepare($customerQuery);
                $customerStmt->bindParam(':customer_id', $order['customer_id']);
                $customerStmt->execute();
                $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);
                
                $notificationQuery = "INSERT INTO notifications (user_id, user_type, title, message, type, data)
                                    VALUES (:user_id, 'customer', 'Payment Successful', 'Your payment has been processed successfully', 'order', :data)";
                $notificationStmt = $db->prepare($notificationQuery);
                $notificationStmt->bindParam(':user_id', $customer['user_id']);
                $notificationStmt->bindParam(':data', json_encode(['order_id' => $data->order_id, 'transaction_id' => $transactionId]));
                $notificationStmt->execute();
            }
            
            $db->commit();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Payment processed successfully',
                'data' => [
                    'transaction_id' => $transactionId,
                    'status' => $status,
                    'amount' => $order['total']
                ]
            ]);
            
        } catch (PDOException $e) {
            $db->rollBack();
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'GET':
        $payload = $auth->authenticate();
        
        if (!isset($_GET['order_id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Order ID is required'
            ]);
            exit;
        }
        
        try {
            $query = "SELECT p.*, o.order_number, o.total as order_total
                     FROM payments p
                     JOIN orders o ON p.order_id = o.id
                     WHERE p.order_id = :order_id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':order_id', $_GET['order_id']);
            $stmt->execute();
            
            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Payment not found'
                ]);
                exit;
            }
            
            $payment = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $payment
            ]);
            
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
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
