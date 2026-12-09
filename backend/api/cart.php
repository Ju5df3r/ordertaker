<?php
/**
 * Shopping Cart API
 * GET /api/cart.php - Get user's cart
 * POST /api/cart.php - Add item to cart
 * PUT /api/cart.php - Update cart item
 * DELETE /api/cart.php - Remove item from cart
 * DELETE /api/cart.php?clear=true - Clear entire cart
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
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
    case 'GET':
        $payload = $auth->checkRole(['customer']);
        
        // Get customer ID
        $customerQuery = "SELECT id FROM customers WHERE user_id = :user_id";
        $customerStmt = $db->prepare($customerQuery);
        $customerStmt->bindParam(':user_id', $payload['user_id']);
        $customerStmt->execute();
        $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$customer) {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Customer not found'
            ]);
            exit;
        }
        
        // Get or create cart
        $cartQuery = "SELECT id FROM carts WHERE customer_id = :customer_id";
        $cartStmt = $db->prepare($cartQuery);
        $cartStmt->bindParam(':customer_id', $customer['id']);
        $cartStmt->execute();
        $cart = $cartStmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$cart) {
            // Create new cart
            $createCartQuery = "INSERT INTO carts (customer_id) VALUES (:customer_id)";
            $createCartStmt = $db->prepare($createCartQuery);
            $createCartStmt->bindParam(':customer_id', $customer['id']);
            $createCartStmt->execute();
            $cartId = $db->lastInsertId();
        } else {
            $cartId = $cart['id'];
        }
        
        // Get cart items
        $itemsQuery = "SELECT ci.*, p.name as product_name, p.description, 
                              (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as product_image
                       FROM cart_items ci
                       JOIN products p ON ci.product_id = p.id
                       WHERE ci.cart_id = :cart_id";
        
        $itemsStmt = $db->prepare($itemsQuery);
        $itemsStmt->bindParam(':cart_id', $cartId);
        $itemsStmt->execute();
        $items = $itemsStmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Calculate totals
        $subtotal = 0;
        foreach ($items as $item) {
            $subtotal += $item['price'] * $item['quantity'];
        }
        
        echo json_encode([
            'success' => true,
            'data' => [
                'cart_id' => $cartId,
                'items' => $items,
                'subtotal' => $subtotal,
                'item_count' => count($items)
            ]
        ]);
        break;
        
    case 'POST':
        $payload = $auth->checkRole(['customer']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->product_id) || !isset($data->quantity)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Product ID and quantity are required'
            ]);
            exit;
        }
        
        try {
            $db->beginTransaction();
            
            // Get customer ID
            $customerQuery = "SELECT id FROM customers WHERE user_id = :user_id";
            $customerStmt = $db->prepare($customerQuery);
            $customerStmt->bindParam(':user_id', $payload['user_id']);
            $customerStmt->execute();
            $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);
            
            // Get or create cart
            $cartQuery = "SELECT id FROM carts WHERE customer_id = :customer_id";
            $cartStmt = $db->prepare($cartQuery);
            $cartStmt->bindParam(':customer_id', $customer['id']);
            $cartStmt->execute();
            $cart = $cartStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$cart) {
                $createCartQuery = "INSERT INTO carts (customer_id) VALUES (:customer_id)";
                $createCartStmt = $db->prepare($createCartQuery);
                $createCartStmt->bindParam(':customer_id', $customer['id']);
                $createCartStmt->execute();
                $cartId = $db->lastInsertId();
            } else {
                $cartId = $cart['id'];
            }
            
            // Get product price for size
            $size = isset($data->size) ? $data->size : 'medium';
            $priceQuery = "SELECT price FROM product_sizes WHERE product_id = :product_id AND size = :size";
            $priceStmt = $db->prepare($priceQuery);
            $priceStmt->bindParam(':product_id', $data->product_id);
            $priceStmt->bindParam(':size', $size);
            $priceStmt->execute();
            $priceData = $priceStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$priceData) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Product or size not found'
                ]);
                exit;
            }
            
            // Check if item already exists in cart
            $checkQuery = "SELECT id, quantity FROM cart_items 
                          WHERE cart_id = :cart_id AND product_id = :product_id AND size = :size";
            $checkStmt = $db->prepare($checkQuery);
            $checkStmt->bindParam(':cart_id', $cartId);
            $checkStmt->bindParam(':product_id', $data->product_id);
            $checkStmt->bindParam(':size', $size);
            $checkStmt->execute();
            $existingItem = $checkStmt->fetch(PDO::FETCH_ASSOC);
            
            if ($existingItem) {
                // Update quantity
                $newQuantity = $existingItem['quantity'] + $data->quantity;
                $updateQuery = "UPDATE cart_items SET quantity = :quantity, price = :price 
                               WHERE id = :id";
                $updateStmt = $db->prepare($updateQuery);
                $updateStmt->bindParam(':quantity', $newQuantity);
                $updateStmt->bindParam(':price', $priceData['price']);
                $updateStmt->bindParam(':id', $existingItem['id']);
                $updateStmt->execute();
            } else {
                // Add new item
                $insertQuery = "INSERT INTO cart_items (cart_id, product_id, size, quantity, price, notes)
                               VALUES (:cart_id, :product_id, :size, :quantity, :price, :notes)";
                $insertStmt = $db->prepare($insertQuery);
                $insertStmt->bindParam(':cart_id', $cartId);
                $insertStmt->bindParam(':product_id', $data->product_id);
                $insertStmt->bindParam(':size', $size);
                $insertStmt->bindParam(':quantity', $data->quantity);
                $insertStmt->bindParam(':price', $priceData['price']);
                $insertStmt->bindParam(':notes', $data->notes);
                $insertStmt->execute();
            }
            
            $db->commit();
            
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Item added to cart'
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
        
    case 'PUT':
        $payload = $auth->checkRole(['customer']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->item_id) || !isset($data->quantity)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Item ID and quantity are required'
            ]);
            exit;
        }
        
        try {
            $query = "UPDATE cart_items SET quantity = :quantity, notes = :notes WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $data->item_id);
            $stmt->bindParam(':quantity', $data->quantity);
            $stmt->bindParam(':notes', $data->notes);
            $stmt->execute();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Cart item updated'
            ]);
            
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
        
    case 'DELETE':
        $payload = $auth->checkRole(['customer']);
        
        if (isset($_GET['clear']) && $_GET['clear'] === 'true') {
            // Clear entire cart
            try {
                $customerQuery = "SELECT id FROM customers WHERE user_id = :user_id";
                $customerStmt = $db->prepare($customerQuery);
                $customerStmt->bindParam(':user_id', $payload['user_id']);
                $customerStmt->execute();
                $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);
                
                $cartQuery = "SELECT id FROM carts WHERE customer_id = :customer_id";
                $cartStmt = $db->prepare($cartQuery);
                $cartStmt->bindParam(':customer_id', $customer['id']);
                $cartStmt->execute();
                $cart = $cartStmt->fetch(PDO::FETCH_ASSOC);
                
                if ($cart) {
                    $deleteQuery = "DELETE FROM cart_items WHERE cart_id = :cart_id";
                    $deleteStmt = $db->prepare($deleteQuery);
                    $deleteStmt->bindParam(':cart_id', $cart['id']);
                    $deleteStmt->execute();
                }
                
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'message' => 'Cart cleared'
                ]);
                
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Database error: ' . $e->getMessage()
                ]);
            }
        } else {
            // Remove single item
            if (!isset($_GET['item_id'])) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'Item ID is required'
                ]);
                exit;
            }
            
            try {
                $query = "DELETE FROM cart_items WHERE id = :id";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':id', $_GET['item_id']);
                $stmt->execute();
                
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'message' => 'Item removed from cart'
                ]);
                
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Database error: ' . $e->getMessage()
                ]);
            }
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
