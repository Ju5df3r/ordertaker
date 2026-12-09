<?php
/**
 * Orders API
 * GET /api/orders.php - Get user's orders
 * GET /api/orders.php?id={id} - Get single order
 * POST /api/orders.php - Create order
 * PUT /api/orders.php - Update order status
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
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

// Simple debug logger for developer troubleshooting (append-only)
function orders_debug_log($message) {
    $logDir = __DIR__ . '/../logs';
    if (!is_dir($logDir)) {
        @mkdir($logDir, 0777, true);
    }
    $logFile = $logDir . '/orders_debug.log';
    $entry = '[' . date('c') . '] ' . $message . PHP_EOL;
    @file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX);
}

$method = $_SERVER['REQUEST_METHOD'];

// Helper function to generate order number
function generateOrderNumber($db) {
    do {
        $prefix = 'ORD';
        $date = date('Ymd');
        $random = str_pad(rand(0, 9999), 4, '0', STR_PAD_LEFT);
        $orderNumber = $prefix . $date . $random;

        $checkStmt = $db->prepare("SELECT id FROM orders WHERE order_number = :order_number");
        $checkStmt->bindParam(':order_number', $orderNumber);
        $checkStmt->execute();
    } while ($checkStmt->rowCount() > 0);

    return $orderNumber;
}

function generateReferenceNumber($db) {
    do {
        $prefix = 'REF';
        $date = date('Ymd');
        $random = str_pad(rand(0, 9999), 4, '0', STR_PAD_LEFT);
        $referenceNumber = $prefix . $date . $random;

        $checkStmt = $db->prepare("SELECT id FROM orders WHERE reference_number = :reference_number");
        $checkStmt->bindParam(':reference_number', $referenceNumber);
        $checkStmt->execute();
    } while ($checkStmt->rowCount() > 0);

    return $referenceNumber;
}

function generateVerificationCode() {
    return strtoupper(substr(str_shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'), 0, 6));
}

function generatePickupCode() {
    return strtoupper(substr(str_shuffle('ABCDEFGHJKLMNPQRSTUVWXYZ23456789'), 0, 6));
}

function ordersTableHasBranchId($db) {
    $stmt = $db->prepare("SHOW COLUMNS FROM orders LIKE 'branch_id'");
    $stmt->execute();
    return $stmt->rowCount() > 0;
}

function tableExists($db, $tableName) {
    $safeTableName = str_replace("'", "\\'", (string)$tableName);
    $stmt = $db->query("SHOW TABLES LIKE '" . $safeTableName . "'");
    return $stmt !== false && $stmt->rowCount() > 0;
}

function getSystemSetting($db, $key, $defaultValue) {
    if (!tableExists($db, 'system_settings')) {
        return $defaultValue;
    }

    $stmt = $db->prepare("SELECT setting_value FROM system_settings WHERE setting_key = :setting_key LIMIT 1");
    $stmt->bindParam(':setting_key', $key);
    $stmt->execute();
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$row || !isset($row['setting_value']) || $row['setting_value'] === '') {
        return $defaultValue;
    }

    return $row['setting_value'];
}

switch ($method) {
    case 'GET':
        $payload = $auth->authenticate();
        
        if (isset($_GET['id'])) {
            // Get single order
            $query = "SELECT o.*, 
                             c.first_name, c.last_name, c.phone,
                             r.first_name as rider_first_name, r.last_name as rider_last_name, r.phone as rider_phone,
                             cash.first_name as cashier_first_name, cash.last_name as cashier_last_name
                      FROM orders o
                      LEFT JOIN customers c ON o.customer_id = c.id
                      LEFT JOIN riders r ON o.rider_id = r.id
                      LEFT JOIN cashiers cash ON o.cashier_id = cash.id
                      WHERE o.id = :id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id']);
            $stmt->execute();
            
            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Order not found'
                ]);
                exit;
            }
            
            $order = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // Get order items
            $itemsQuery = "SELECT oi.*, COALESCE(p.image_url, '') as image_url
                          FROM order_items oi
                          LEFT JOIN product_images p ON oi.product_id = p.product_id AND p.is_primary = 1
                          WHERE oi.order_id = :order_id";
            $itemsStmt = $db->prepare($itemsQuery);
            $itemsStmt->bindParam(':order_id', $_GET['id'], PDO::PARAM_INT);
            $itemsStmt->execute();
            $order['items'] = $itemsStmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $order
            ]);
            
        } else {
            // Get user's orders based on role
            $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
            $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;
            $status = isset($_GET['status']) ? $_GET['status'] : null;
            
            switch ($payload['role']) {
                case 'customer':
                    $customerQuery = "SELECT id, branch_id, latitude, longitude, first_name, last_name, phone FROM customers WHERE user_id = :user_id";
                    $customerStmt = $db->prepare($customerQuery);
                    $customerStmt->bindParam(':user_id', $payload['user_id']);
                    $customerStmt->execute();
                    $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);
                    
                          $query = "SELECT o.*, c.first_name, c.last_name, c.phone,
                                  CONCAT_WS(' ', c.first_name, c.last_name) as customer_name,
                                  (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
                              FROM orders o
                              LEFT JOIN customers c ON o.customer_id = c.id
                              WHERE o.customer_id = :customer_id";
                    $params = [':customer_id' => $customer['id']];
                    break;
                    
                case 'rider':
                    $riderQuery = "SELECT id, branch_id FROM riders WHERE user_id = :user_id";
                    $riderStmt = $db->prepare($riderQuery);
                    $riderStmt->bindParam(':user_id', $payload['user_id']);
                    $riderStmt->execute();
                    $rider = $riderStmt->fetch(PDO::FETCH_ASSOC);
                    
                    // Riders can see delivery orders for their branch
                    $query = "SELECT o.*, 
                                     c.first_name, c.last_name,
                                     CONCAT_WS(' ', c.first_name, c.last_name) as customer_name,
                                     (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
                              FROM orders o
                              LEFT JOIN customers c ON o.customer_id = c.id
                              WHERE o.branch_id = :branch_id AND o.order_type = 'delivery'";
                    $params = [':branch_id' => $rider['branch_id']];
                    break;
                    
                case 'cashier':
                    $cashierQuery = "SELECT id, branch_id FROM cashiers WHERE user_id = :user_id";
                    $cashierStmt = $db->prepare($cashierQuery);
                    $cashierStmt->bindParam(':user_id', $payload['user_id']);
                    $cashierStmt->execute();
                    $cashier = $cashierStmt->fetch(PDO::FETCH_ASSOC);

                    // Cashiers must have a branch_id assigned
                    if (!$cashier || !isset($cashier['branch_id']) || $cashier['branch_id'] === null) {
                        http_response_code(403);
                        echo json_encode([
                            'success' => false,
                            'message' => 'Cashier must be assigned to a branch to view orders'
                        ]);
                        exit;
                    }

                    $branchToUse = (int)$cashier['branch_id'];
                    $cashierId = (int)($cashier['id'] ?? 0);

                    orders_debug_log("Cashier user_id={$payload['user_id']} cashierBranch=" . var_export($branchToUse, true) . " cashierId=" . var_export($cashierId, true));

                    $query = "SELECT o.*, 
                                     c.first_name, c.last_name,
                                     CONCAT_WS(' ', c.first_name, c.last_name) as customer_name,
                                     (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
                              FROM orders o
                              LEFT JOIN customers c ON o.customer_id = c.id
                              WHERE COALESCE(o.branch_id, c.branch_id, :branch_id) = :branch_id";
                    $params = [':branch_id' => $branchToUse];

                    if ($cashierId > 0) {
                        $query .= " AND (o.cashier_id IS NULL OR o.cashier_id = :cashier_id)";
                        $params[':cashier_id'] = $cashierId;
                    }
                    break;
                    
                case 'admin':
                    $query = "SELECT o.*, 
                                     c.first_name, c.last_name,
                                     CONCAT_WS(' ', c.first_name, c.last_name) as customer_name,
                                     (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
                              FROM orders o
                              LEFT JOIN customers c ON o.customer_id = c.id";
                    $params = [];
                    break;
            }
            
            if ($status) {
                $query .= " AND o.status = :status";
                $params[':status'] = $status;
            }
            
            $query .= " ORDER BY o.created_at DESC LIMIT :limit OFFSET :offset";
            
            $stmt = $db->prepare($query);
            
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            $stmt->execute();
            
            $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'data' => $orders,
                'count' => count($orders)
            ]);
        }
        break;
        
    case 'POST':
        $payload = $auth->checkRole(['customer']);
        
        $data = json_decode(file_get_contents("php://input"));
        if ($data === null && json_last_error() !== JSON_ERROR_NONE) {
            throw new Exception('Invalid JSON payload: ' . json_last_error_msg());
        }
        
        if (!isset($data->items) || empty($data->items)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Order items are required'
            ]);
            exit;
        }
        
        try {
            $db->beginTransaction();

            $userId = (int)($payload['user_id'] ?? 0);
            $customerQuery = "SELECT id, branch_id FROM customers WHERE user_id = :user_id";
            $customerStmt = $db->prepare($customerQuery);
            $customerStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
            $customerStmt->execute();
            $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);

            if (!$customer) {
                throw new Exception('Customer profile not found');
            }

            $customerId = (int)($customer['id'] ?? 0);
            $customerBranchId = null;

            // determine if orders table supports branch_id
            $ordersHasBranchId = ordersTableHasBranchId($db);

            if ($ordersHasBranchId) {
                if (!empty($customer['branch_id'])) {
                    $customerBranchId = (int)$customer['branch_id'];
                } else {
                    // Try to resolve nearest active branch from customer's coordinates
                    if (isset($customer['latitude']) && isset($customer['longitude']) && $customer['latitude'] !== null && $customer['longitude'] !== null) {
                        $branchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY ABS(latitude - :latitude) + ABS(longitude - :longitude) ASC LIMIT 1";
                        $branchStmt = $db->prepare($branchQuery);
                        $branchStmt->bindParam(':latitude', $customer['latitude']);
                        $branchStmt->bindParam(':longitude', $customer['longitude']);
                        $branchStmt->execute();
                        $branchRow = $branchStmt->fetch(PDO::FETCH_ASSOC);
                        if ($branchRow && isset($branchRow['id'])) {
                            $customerBranchId = (int)$branchRow['id'];
                        }
                    }

                    // Fallback to first active branch
                    if ($customerBranchId === null) {
                        $defaultBranchQuery = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
                        $defaultBranchStmt = $db->prepare($defaultBranchQuery);
                        $defaultBranchStmt->execute();
                        $defaultBranch = $defaultBranchStmt->fetch(PDO::FETCH_ASSOC);
                        $customerBranchId = $defaultBranch ? (int)$defaultBranch['id'] : null;
                    }
                }

                // Keep the customer profile branch aligned with the order branch in case the profile
                // was created before branch resolution or was left at the default branch.
                if ($customerBranchId !== null && (
                    empty($customer['branch_id']) || (int)$customer['branch_id'] !== $customerBranchId
                )) {
                    $syncCustomerBranchQuery = "UPDATE customers SET branch_id = :branch_id WHERE id = :customer_id";
                    $syncCustomerBranchStmt = $db->prepare($syncCustomerBranchQuery);
                    $syncCustomerBranchStmt->bindParam(':branch_id', $customerBranchId, PDO::PARAM_INT);
                    $syncCustomerBranchStmt->bindParam(':customer_id', $customerId, PDO::PARAM_INT);
                    $syncCustomerBranchStmt->execute();
                }
            }
            $cartQuery = "SELECT id FROM carts WHERE customer_id = :customer_id";
            $cartStmt = $db->prepare($cartQuery);
            $cartStmt->bindParam(':customer_id', $customerId, PDO::PARAM_INT);
            $cartStmt->execute();
            $cart = $cartStmt->fetch(PDO::FETCH_ASSOC);

            $subtotal = 0.0;

            // ensure order type and delivery coords are read before validation
            $orderType = isset($data->order_type) ? (string)$data->order_type : 'pickup';
            $deliveryLatitude = isset($data->delivery_latitude) ? (float)$data->delivery_latitude : null;
            $deliveryLongitude = isset($data->delivery_longitude) ? (float)$data->delivery_longitude : null;
            foreach ($data->items as $item) {
                $subtotal += (float)($item->price ?? 0) * (int)($item->quantity ?? 1);
            }

            $deliveryFee = (float)getSystemSetting($db, 'delivery_fee', 50);
            $taxRate = (float)getSystemSetting($db, 'tax_rate', 12);

            // If pickup, no delivery fee
            if ($orderType === 'pickup') {
                $deliveryFee = 0.0;
            }

            // If delivery, require latitude/longitude (force use of GPS)
            if ($orderType === 'delivery') {
                if ($deliveryLatitude === null || $deliveryLongitude === null) {
                    throw new Exception('Delivery orders require location (enable GPS and use "Use your delivery address" to capture location).');
                }
            }

            $tax = $subtotal * ($taxRate / 100);
            $total = $subtotal + $deliveryFee + $tax;

            $discountAmount = 0.0;
            $couponCode = isset($data->coupon_code) && $data->coupon_code !== '' ? (string)$data->coupon_code : null;
            if ($couponCode) {
                $couponQuery = "SELECT * FROM coupons WHERE code = :code AND is_active = 1 
                               AND valid_from <= NOW() AND valid_until >= NOW()";
                $couponStmt = $db->prepare($couponQuery);
                $couponStmt->bindParam(':code', $couponCode);
                $couponStmt->execute();
                $coupon = $couponStmt->fetch(PDO::FETCH_ASSOC);

                if ($coupon) {
                    if (($coupon['discount_type'] ?? 'percentage') === 'percentage') {
                        $discountAmount = $subtotal * ((float)($coupon['discount_value'] ?? 0) / 100);
                    } else {
                        $discountAmount = (float)($coupon['discount_value'] ?? 0);
                    }

                    if (!empty($coupon['max_discount_amount']) && $discountAmount > (float)$coupon['max_discount_amount']) {
                        $discountAmount = (float)$coupon['max_discount_amount'];
                    }

                    $total -= $discountAmount;
                }
            }

            $orderNumber = generateOrderNumber($db);
            $referenceNumber = generateReferenceNumber($db);
            $verificationCode = generateVerificationCode();
            $pickupCode = generatePickupCode();
            $pickupLocation = isset($data->pickup_location) ? (string)$data->pickup_location : 'Main Coffee Counter';
            $paymentReference = isset($data->payment_reference) && $data->payment_reference !== '' ? (string)$data->payment_reference : null;
            $paymentProofUrl = isset($data->payment_proof_url) && $data->payment_proof_url !== '' ? (string)$data->payment_proof_url : null;
            $deliveryAddress = isset($data->delivery_address) && $data->delivery_address !== '' ? (string)$data->delivery_address : null;
            $deliveryLatitude = isset($data->delivery_latitude) ? (float)$data->delivery_latitude : null;
            $deliveryLongitude = isset($data->delivery_longitude) ? (float)$data->delivery_longitude : null;
            $deliveryInstructions = isset($data->delivery_instructions) ? (string)$data->delivery_instructions : null;
            $notes = isset($data->notes) ? (string)$data->notes : null;
            $orderType = isset($data->order_type) ? (string)$data->order_type : 'pickup';
            $paymentMethod = isset($data->payment_method) ? (string)$data->payment_method : 'cash';

            $receiptData = [
                'reference_number' => $referenceNumber,
                'verification_code' => $verificationCode,
                'pickup_code' => $pickupCode,
                'payment_method' => $paymentMethod,
                'order_type' => $orderType,
                'amount' => round($total, 2),
                'created_at' => date('c')
            ];

            $ordersHasBranchId = ordersTableHasBranchId($db);

            if ($ordersHasBranchId) {
                $orderQuery = "INSERT INTO orders (order_number, reference_number, customer_id, branch_id, status, order_type, subtotal, 
                                                    delivery_fee, tax, discount_amount, coupon_code, total, 
                                                    payment_method, payment_reference, payment_proof_url, payment_status, delivery_address, 
                                                    delivery_latitude, delivery_longitude, delivery_instructions, pickup_location, pickup_code,
                                                    verification_code, security_check, cashier_verification_status, rider_verification_status, notes, receipt_data)
                              VALUES (:order_number, :reference_number, :customer_id, :branch_id, 'pending', :order_type, :subtotal,
                                      :delivery_fee, :tax, :discount_amount, :coupon_code, :total,
                                      :payment_method, :payment_reference, :payment_proof_url, 'pending', :delivery_address,
                                      :delivery_latitude, :delivery_longitude, :delivery_instructions, :pickup_location, :pickup_code,
                                      :verification_code, 'pending', 'pending', 'pending', :notes, :receipt_data)";
            } else {
                $orderQuery = "INSERT INTO orders (order_number, reference_number, customer_id, status, order_type, subtotal, 
                                                    delivery_fee, tax, discount_amount, coupon_code, total, 
                                                    payment_method, payment_reference, payment_proof_url, payment_status, delivery_address, 
                                                    delivery_latitude, delivery_longitude, delivery_instructions, pickup_location, pickup_code,
                                                    verification_code, security_check, cashier_verification_status, rider_verification_status, notes, receipt_data)
                              VALUES (:order_number, :reference_number, :customer_id, 'pending', :order_type, :subtotal,
                                      :delivery_fee, :tax, :discount_amount, :coupon_code, :total,
                                      :payment_method, :payment_reference, :payment_proof_url, 'pending', :delivery_address,
                                      :delivery_latitude, :delivery_longitude, :delivery_instructions, :pickup_location, :pickup_code,
                                      :verification_code, 'pending', 'pending', 'pending', :notes, :receipt_data)";
            }

            $orderStmt = $db->prepare($orderQuery);
            $orderStmt->bindParam(':order_number', $orderNumber);
            $orderStmt->bindParam(':reference_number', $referenceNumber);
            $orderStmt->bindParam(':customer_id', $customerId, PDO::PARAM_INT);
            if ($ordersHasBranchId) {
                // Use bindValue so we can explicitly pass NULL when branch is not resolved
                if ($customerBranchId === null) {
                    $orderStmt->bindValue(':branch_id', null, PDO::PARAM_NULL);
                } else {
                    $orderStmt->bindValue(':branch_id', $customerBranchId, PDO::PARAM_INT);
                }
            }
            $orderStmt->bindParam(':order_type', $orderType);
            $orderStmt->bindParam(':subtotal', $subtotal);
            $orderStmt->bindParam(':delivery_fee', $deliveryFee);
            $orderStmt->bindParam(':tax', $tax);
            $orderStmt->bindParam(':discount_amount', $discountAmount);
            $orderStmt->bindParam(':coupon_code', $couponCode);
            $orderStmt->bindParam(':total', $total);
            $orderStmt->bindParam(':payment_method', $paymentMethod);
            $orderStmt->bindParam(':payment_reference', $paymentReference);
            $orderStmt->bindParam(':payment_proof_url', $paymentProofUrl);
            $orderStmt->bindParam(':delivery_address', $deliveryAddress);
            $orderStmt->bindParam(':delivery_latitude', $deliveryLatitude);
            $orderStmt->bindParam(':delivery_longitude', $deliveryLongitude);
            $orderStmt->bindParam(':delivery_instructions', $deliveryInstructions);
            $orderStmt->bindParam(':pickup_location', $pickupLocation);
            $orderStmt->bindParam(':pickup_code', $pickupCode);
            $orderStmt->bindParam(':verification_code', $verificationCode);
            $orderStmt->bindParam(':notes', $notes);
            $orderStmt->bindValue(':receipt_data', json_encode($receiptData));
            $orderStmt->execute();

            $orderId = (int)$db->lastInsertId();

            // Fetch the inserted order's branch_id for debugging/confirmation
            $orderBranchId = null;
            if ($ordersHasBranchId) {
                $branchLookupQuery = "SELECT branch_id FROM orders WHERE id = :order_id LIMIT 1";
                $branchLookupStmt = $db->prepare($branchLookupQuery);
                $branchLookupStmt->bindParam(':order_id', $orderId, PDO::PARAM_INT);
                $branchLookupStmt->execute();
                $branchRow = $branchLookupStmt->fetch(PDO::FETCH_ASSOC);
                $orderBranchId = isset($branchRow['branch_id']) ? $branchRow['branch_id'] : null;
            }

            foreach ($data->items as $item) {
                $itemProductId = (int)($item->product_id ?? 0);
                $itemProductName = isset($item->product_name) ? (string)$item->product_name : '';
                $itemSize = isset($item->size) ? (string)$item->size : 'medium';
                $itemQuantity = (int)($item->quantity ?? 1);
                $itemPrice = (float)($item->price ?? 0);
                $itemSubtotal = $itemPrice * $itemQuantity;
                $itemNotes = isset($item->notes) ? (string)$item->notes : null;

                if (tableExists($db, 'inventory')) {
                    $inventoryCheckQuery = "SELECT id, quantity FROM inventory WHERE product_id = :product_id AND size = :size LIMIT 1";
                    $inventoryCheckStmt = $db->prepare($inventoryCheckQuery);
                    $inventoryCheckStmt->bindParam(':product_id', $itemProductId, PDO::PARAM_INT);
                    $inventoryCheckStmt->bindParam(':size', $itemSize);
                    $inventoryCheckStmt->execute();
                    $inventoryRow = $inventoryCheckStmt->fetch(PDO::FETCH_ASSOC);

                    if (!$inventoryRow) {
                        throw new Exception("Product '{$itemProductName}' is not available for size '{$itemSize}'.");
                    }

                    $availableQty = (int)($inventoryRow['quantity'] ?? 0);
                    if ($availableQty < $itemQuantity) {
                        throw new Exception("Insufficient stock for '{$itemProductName}' ({$itemSize}). Available: {$availableQty}, requested: {$itemQuantity}.");
                    }

                    $inventoryDeductQuery = "UPDATE inventory SET quantity = quantity - :quantity_to_deduct, updated_at = NOW() WHERE id = :inventory_id AND quantity >= :quantity_to_check";
                    $inventoryDeductStmt = $db->prepare($inventoryDeductQuery);
                    $inventoryDeductStmt->bindParam(':quantity_to_deduct', $itemQuantity, PDO::PARAM_INT);
                    $inventoryDeductStmt->bindParam(':inventory_id', $inventoryRow['id'], PDO::PARAM_INT);
                    $inventoryDeductStmt->bindParam(':quantity_to_check', $itemQuantity, PDO::PARAM_INT);
                    $inventoryDeductStmt->execute();

                    if ($inventoryDeductStmt->rowCount() === 0) {
                        throw new Exception("Stock update failed for '{$itemProductName}' ({$itemSize}).");
                    }
                }

                $itemQuery = "INSERT INTO order_items (order_id, product_id, product_name, size, quantity, price, subtotal, notes)
                              VALUES (:order_id, :product_id, :product_name, :size, :quantity, :price, :subtotal, :notes)";
                $itemStmt = $db->prepare($itemQuery);
                $itemStmt->bindParam(':order_id', $orderId, PDO::PARAM_INT);
                $itemStmt->bindParam(':product_id', $itemProductId, PDO::PARAM_INT);
                $itemStmt->bindParam(':product_name', $itemProductName);
                $itemStmt->bindParam(':size', $itemSize);
                $itemStmt->bindParam(':quantity', $itemQuantity, PDO::PARAM_INT);
                $itemStmt->bindParam(':price', $itemPrice);
                $itemStmt->bindParam(':subtotal', $itemSubtotal);
                $itemStmt->bindParam(':notes', $itemNotes);
                $itemStmt->execute();
            }

            // Clear cart (optional cleanup)
            if ($cart && tableExists($db, 'cart_items')) {
                $clearCartQuery = "DELETE FROM cart_items WHERE cart_id = :cart_id";
                $clearCartStmt = $db->prepare($clearCartQuery);
                $clearCartStmt->bindParam(':cart_id', $cart['id']);
                $clearCartStmt->execute();
            }
            
            // Update customer stats
            $updateCustomerQuery = "UPDATE customers SET total_orders = total_orders + 1, total_spent = total_spent + :total WHERE id = :id";
            $updateCustomerStmt = $db->prepare($updateCustomerQuery);
            $updateCustomerStmt->bindParam(':total', $total);
            $updateCustomerStmt->bindParam(':id', $customer['id']);
            $updateCustomerStmt->execute();
            
            // Add loyalty points if the optional table exists
            $pointsPerPeso = (float)getSystemSetting($db, 'loyalty_points_per_peso', 1);
            $earnedPoints = floor($total * $pointsPerPeso);

            if (tableExists($db, 'loyalty_points')) {
                $loyaltyInsertQuery = "INSERT INTO loyalty_points (customer_id, points, type, description, order_id)
                                       VALUES (:customer_id, :points, 'earned', 'Order points', :order_id)";
                $loyaltyInsertStmt = $db->prepare($loyaltyInsertQuery);
                $loyaltyInsertStmt->bindParam(':customer_id', $customer['id']);
                $loyaltyInsertStmt->bindParam(':points', $earnedPoints);
                $loyaltyInsertStmt->bindParam(':order_id', $orderId);
                $loyaltyInsertStmt->execute();
            }
            
            $updateLoyaltyQuery = "UPDATE customers SET loyalty_points = loyalty_points + :points WHERE id = :id";
            $updateLoyaltyStmt = $db->prepare($updateLoyaltyQuery);
            $updateLoyaltyStmt->bindParam(':points', $earnedPoints);
            $updateLoyaltyStmt->bindParam(':id', $customer['id']);
            $updateLoyaltyStmt->execute();
            
            // Create notification if the table exists
            if (tableExists($db, 'notifications')) {
                $notificationQuery = "INSERT INTO notifications (user_id, user_type, title, message, type, data)
                                    VALUES (:user_id, 'customer', 'Order Placed', 'Your order has been placed successfully', 'order', :data)";
                $notificationStmt = $db->prepare($notificationQuery);
                $notificationUserId = $payload['user_id'];
                $notificationData = json_encode(['order_id' => $orderId, 'order_number' => $orderNumber]);
                $notificationStmt->bindParam(':user_id', $notificationUserId, PDO::PARAM_INT);
                // bindParam requires a variable reference — use bindValue for literal/string
                $notificationStmt->bindValue(':data', $notificationData, PDO::PARAM_STR);
                $notificationStmt->execute();
            }
            
            $db->commit();
            
            // Build response data including customer name
            $customerName = null;
            if (!empty($customer['first_name']) || !empty($customer['last_name'])) {
                $customerName = trim(($customer['first_name'] ?? '') . ' ' . ($customer['last_name'] ?? ''));
            }

            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Order placed successfully',
                'data' => [
                    'order_id' => $orderId,
                    'order_number' => $orderNumber,
                    'reference_number' => $referenceNumber,
                    'verification_code' => $verificationCode,
                    'pickup_code' => $pickupCode,
                    'payment_reference' => $paymentReference,
                    'total' => $total,
                    'earned_points' => $earnedPoints,
                    'branch_id' => $orderBranchId,
                    'customer_name' => $customerName
                ]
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
        } catch (Exception $e) {
            if ($db->inTransaction()) {
                $db->rollBack();
            }
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => $e->getMessage()
            ]);
        }
        break;
        
    case 'PUT':
        $payload = $auth->authenticate();
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->order_id) || !isset($data->status)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Order ID and status are required'
            ]);
            exit;
        }
        
        $requestedStatus = strtolower((string)$data->status);
        if ($requestedStatus === 'delivering') {
            $requestedStatus = 'on_the_way';
        }
        if ($requestedStatus === 'done' || $requestedStatus === 'completed') {
            $requestedStatus = 'delivered';
        }
        if ($requestedStatus === 'pickedup') {
            $requestedStatus = 'picked_up';
        }

        // Validate status transitions based on role
        $validStatuses = [];
        switch ($payload['role']) {
            case 'admin':
                $validStatuses = ['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered', 'cancelled'];
                break;
            case 'cashier':
                $validStatuses = ['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered', 'cancelled'];
                break;
            case 'rider':
                $validStatuses = ['picked_up', 'on_the_way', 'delivered'];
                break;
            default:
                http_response_code(403);
                echo json_encode([
                    'success' => false,
                    'message' => 'Insufficient permissions'
                ]);
                exit;
        }

        if (!in_array($requestedStatus, $validStatuses, true)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid status for your role'
            ]);
            exit;
        }

        try {
            $db->beginTransaction();

            $status = $requestedStatus;
            $targetRiderId = isset($data->rider_id) ? (int)$data->rider_id : null;
            $targetCashierId = isset($data->cashier_id) ? (int)$data->cashier_id : null;

            if ($payload['role'] === 'rider' && ($targetRiderId === null || $targetRiderId === 0)) {
                $riderQuery = "SELECT id FROM riders WHERE user_id = :user_id LIMIT 1";
                $riderStmt = $db->prepare($riderQuery);
                $riderStmt->bindParam(':user_id', $payload['user_id'], PDO::PARAM_INT);
                $riderStmt->execute();
                $rider = $riderStmt->fetch(PDO::FETCH_ASSOC);
                if ($rider) {
                    $targetRiderId = (int)$rider['id'];
                }
            }

            $orderLookupQuery = "SELECT id, order_type, rider_id, cashier_id FROM orders WHERE id = :order_id LIMIT 1";
            $orderLookupStmt = $db->prepare($orderLookupQuery);
            $orderLookupStmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
            $orderLookupStmt->execute();
            $orderRow = $orderLookupStmt->fetch(PDO::FETCH_ASSOC);

            if (!$orderRow) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Order not found'
                ]);
                exit;
            }

            if ($targetRiderId && $targetRiderId > 0) {
                $riderCheckQuery = "SELECT id, branch_id FROM riders WHERE id = :rider_id LIMIT 1";
                $riderCheckStmt = $db->prepare($riderCheckQuery);
                $riderCheckStmt->bindParam(':rider_id', $targetRiderId, PDO::PARAM_INT);
                $riderCheckStmt->execute();
                $targetRider = $riderCheckStmt->fetch(PDO::FETCH_ASSOC);

                if (!$targetRider) {
                    http_response_code(404);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Selected rider was not found'
                    ]);
                    exit;
                }

                if ($payload['role'] !== 'super_admin' && isset($payload['branch_id']) && $payload['branch_id'] !== null) {
                    $userBranchId = (int)$payload['branch_id'];
                    $riderBranchId = isset($targetRider['branch_id']) ? (int)$targetRider['branch_id'] : null;
                    if ($riderBranchId !== null && $riderBranchId !== $userBranchId) {
                        http_response_code(403);
                        echo json_encode([
                            'success' => false,
                            'message' => 'This rider does not belong to your branch'
                        ]);
                        exit;
                    }
                }

                $updateOrderQuery = "UPDATE orders SET rider_id = :rider_id WHERE id = :order_id";
                $updateOrderStmt = $db->prepare($updateOrderQuery);
                $updateOrderStmt->bindParam(':rider_id', $targetRiderId, PDO::PARAM_INT);
                $updateOrderStmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
                $updateOrderStmt->execute();
            }

            if ($targetCashierId && $targetCashierId > 0) {
                $cashierCheckQuery = "SELECT id, branch_id FROM cashiers WHERE id = :cashier_id LIMIT 1";
                $cashierCheckStmt = $db->prepare($cashierCheckQuery);
                $cashierCheckStmt->bindParam(':cashier_id', $targetCashierId, PDO::PARAM_INT);
                $cashierCheckStmt->execute();
                $targetCashier = $cashierCheckStmt->fetch(PDO::FETCH_ASSOC);

                if (!$targetCashier) {
                    http_response_code(404);
                    echo json_encode([
                        'success' => false,
                        'message' => 'Selected cashier was not found'
                    ]);
                    exit;
                }

                if ($payload['role'] !== 'super_admin' && isset($payload['branch_id']) && $payload['branch_id'] !== null) {
                    $userBranchId = (int)$payload['branch_id'];
                    $cashierBranchId = isset($targetCashier['branch_id']) ? (int)$targetCashier['branch_id'] : null;
                    if ($cashierBranchId !== null && $cashierBranchId !== $userBranchId) {
                        http_response_code(403);
                        echo json_encode([
                            'success' => false,
                            'message' => 'This cashier does not belong to your branch'
                        ]);
                        exit;
                    }
                }

                $updateCashierQuery = "UPDATE orders SET cashier_id = :cashier_id WHERE id = :order_id";
                $updateCashierStmt = $db->prepare($updateCashierQuery);
                $updateCashierStmt->bindParam(':cashier_id', $targetCashierId, PDO::PARAM_INT);
                $updateCashierStmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
                $updateCashierStmt->execute();
            }

            if (($orderRow['order_type'] ?? 'pickup') === 'delivery' && empty($data->rider_id) && !(isset($data->cashier_id) && $data->cashier_id)) {
                $targetRiderId = isset($orderRow['rider_id']) ? (int)$orderRow['rider_id'] : null;
            }

            if (($orderRow['order_type'] ?? 'pickup') === 'pickup' && empty($data->cashier_id) && !(isset($data->rider_id) && $data->rider_id)) {
                $targetCashierId = isset($orderRow['cashier_id']) ? (int)$orderRow['cashier_id'] : null;
            }

            if (($orderRow['order_type'] ?? 'pickup') === 'delivery') {
                $deliveryStatusMap = [
                    'confirmed' => 'accepted',
                    'preparing' => 'en_route_to_shop',
                    'ready' => 'at_shop',
                    'on_the_way' => 'en_route_to_customer',
                    'picked_up' => 'picked_up',
                    'delivered' => 'delivered',
                ];
                $deliveryStatus = $deliveryStatusMap[$status] ?? 'assigned';

                if ($targetRiderId !== null && $targetRiderId > 0) {
                    $deliveryCheckQuery = "SELECT id FROM deliveries WHERE order_id = :order_id LIMIT 1";
                    $deliveryCheckStmt = $db->prepare($deliveryCheckQuery);
                    $deliveryCheckStmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
                    $deliveryCheckStmt->execute();

                    if ($deliveryCheckStmt->rowCount() > 0) {
                        $deliveryRow = $deliveryCheckStmt->fetch(PDO::FETCH_ASSOC);
                        $deliveryUpdateQuery = "UPDATE deliveries SET rider_id = :rider_id, status = :status, updated_at = NOW() WHERE id = :delivery_id";
                        $deliveryUpdateStmt = $db->prepare($deliveryUpdateQuery);
                        $deliveryUpdateStmt->bindParam(':rider_id', $targetRiderId, PDO::PARAM_INT);
                        $deliveryUpdateStmt->bindParam(':status', $deliveryStatus);
                        $deliveryUpdateStmt->bindParam(':delivery_id', $deliveryRow['id'], PDO::PARAM_INT);
                        $deliveryUpdateStmt->execute();
                    } else {
                        $deliveryInsertQuery = "INSERT INTO deliveries (order_id, rider_id, status, created_at) VALUES (:order_id, :rider_id, :status, NOW())";
                        $deliveryInsertStmt = $db->prepare($deliveryInsertQuery);
                        $deliveryInsertStmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
                        $deliveryInsertStmt->bindParam(':rider_id', $targetRiderId, PDO::PARAM_INT);
                        $deliveryInsertStmt->bindParam(':status', $deliveryStatus);
                        $deliveryInsertStmt->execute();
                    }
                }
            }
            
            $query = "UPDATE orders SET status = :status WHERE id = :order_id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':status', $status);
            $stmt->bindParam(':order_id', $data->order_id, PDO::PARAM_INT);
            $stmt->execute();
            
            $db->commit();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Order status updated'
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
