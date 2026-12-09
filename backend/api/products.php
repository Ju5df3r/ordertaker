<?php
/**
 * Products API
 * GET /api/products.php - Get all products
 * GET /api/products.php?id={id} - Get single product
 * POST /api/products.php - Create product (admin only)
 * PUT /api/products.php - Update product (admin only)
 * DELETE /api/products.php - Delete product (admin only)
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

function createLowStockAnnouncement($db, $branchId, $userId, $productName, $quantity, $threshold = 10) {
    if (!$branchId || !isset($productName) || trim((string)$productName) === '') {
        return;
    }

    if ((int)$quantity > (int)$threshold) {
        return;
    }

    $message = sprintf(
        'Low stock alert: %s is running low at %d units in this branch. Please restock soon.',
        trim((string)$productName),
        (int)$quantity
    );

    try {
        $stmt = $db->prepare('INSERT INTO announcements (message, branch_id, created_by) VALUES (:message, :branch_id, :created_by)');
        $stmt->bindValue(':message', $message);
        $stmt->bindValue(':branch_id', (int)$branchId, PDO::PARAM_INT);
        $stmt->bindValue(':created_by', (int)$userId, PDO::PARAM_INT);
        $stmt->execute();
    } catch (Exception $e) {
        // Ignore announcement creation issues so the product update still succeeds.
    }
}

function getFirstActiveBranchId($db) {
    $query = "SELECT id FROM branches WHERE is_active = 1 ORDER BY id ASC LIMIT 1";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $branch = $stmt->fetch(PDO::FETCH_ASSOC);

    return $branch ? (int)$branch['id'] : null;
}

function resolveCustomerBranchIdForProducts($db, $userId) {
    $customerQuery = "SELECT latitude, longitude FROM customers WHERE user_id = :user_id LIMIT 1";
    $customerStmt = $db->prepare($customerQuery);
    $customerStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $customerStmt->execute();
    $customer = $customerStmt->fetch(PDO::FETCH_ASSOC);

    $defaultBranchId = getFirstActiveBranchId($db);
    if (!$customer || $customer['latitude'] === null || $customer['longitude'] === null) {
        return $defaultBranchId;
    }

    $branchQuery = "SELECT id
                    FROM branches
                    WHERE is_active = 1
                    ORDER BY ABS(latitude - :latitude) + ABS(longitude - :longitude) ASC
                    LIMIT 1";
    $branchStmt = $db->prepare($branchQuery);
    $branchStmt->bindParam(':latitude', $customer['latitude'], PDO::PARAM_STR);
    $branchStmt->bindParam(':longitude', $customer['longitude'], PDO::PARAM_STR);
    $branchStmt->execute();
    $branch = $branchStmt->fetch(PDO::FETCH_ASSOC);

    return $branch ? (int)$branch['id'] : $defaultBranchId;
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            // Product detail should resolve by id. Don't impose a stale branch filter here,
            // because the product was already selected from a valid filtered catalog list.
            $query = "SELECT p.*, c.name as category_name
                      FROM products p
                      LEFT JOIN categories c ON p.category_id = c.id
                      WHERE p.id = :id AND p.is_active = 1";

            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id']);
            $stmt->execute();

            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Product not found'
                ]);
                exit;
            }

            $product = $stmt->fetch(PDO::FETCH_ASSOC);

            // Get product images
            $imagesQuery = "SELECT image_url, is_primary FROM product_images WHERE product_id = :id ORDER BY sort_order";
            $imagesStmt = $db->prepare($imagesQuery);
            $imagesStmt->bindParam(':id', $_GET['id']);
            $imagesStmt->execute();
            $images = $imagesStmt->fetchAll(PDO::FETCH_ASSOC);
            $product['images'] = array_map(function($img) { return $img['image_url']; }, $images);

            // Set primary image
            $primaryImage = null;
            foreach ($images as $img) {
                if ($img['is_primary'] == 1) {
                    $primaryImage = $img['image_url'];
                    break;
                }
            }
            $product['primary_image'] = $primaryImage ?: (count($images) > 0 ? $images[0]['image_url'] : null);

            // Get product sizes
            $sizesQuery = "SELECT size, price, calories FROM product_sizes WHERE product_id = :id AND is_active = 1";
            $sizesStmt = $db->prepare($sizesQuery);
            $sizesStmt->bindParam(':id', $_GET['id']);
            $sizesStmt->execute();
            $sizes = $sizesStmt->fetchAll(PDO::FETCH_ASSOC);
            $product['sizes'] = array_map(function($size) {
                return [
                    'size' => $size['size'],
                    'price' => (float)$size['price'],
                    'calories' => (int)$size['calories']
                ];
            }, $sizes);
            
            // Get product rating
            $ratingQuery = "SELECT average_rating, total_reviews FROM ratings WHERE product_id = :id";
            $ratingStmt = $db->prepare($ratingQuery);
            $ratingStmt->bindParam(':id', $_GET['id']);
            $ratingStmt->execute();
            $rating = $ratingStmt->fetch(PDO::FETCH_ASSOC);
            
            $product['rating'] = $rating ? $rating['average_rating'] : 0;
            $product['total_reviews'] = $rating ? $rating['total_reviews'] : 0;
            
            echo json_encode([
                'success' => true,
                'data' => $product
            ]);
            
        } else {
            // Get all products with filters. Never invent a fake branch ID when no valid active branch exists.
            $branch_id = isset($_GET['branch_id']) ? (int)$_GET['branch_id'] : null;
            try {
                $payload = $auth->authenticate();
                if (($payload['role'] ?? null) === 'customer') {
                    $branch_id = resolveCustomerBranchIdForProducts($db, $payload['user_id']);
                }
            } catch (Exception $e) {
                $branch_id = $branch_id ?? getFirstActiveBranchId($db);
            }
            $category_id = isset($_GET['category_id']) ? $_GET['category_id'] : null;
            $is_featured = isset($_GET['featured']) ? $_GET['featured'] : null;
            $is_best_seller = isset($_GET['best_seller']) ? $_GET['best_seller'] : null;
            $search = isset($_GET['search']) ? $_GET['search'] : null;
            $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
            $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;
            
            $query = "SELECT p.*, c.name as category_name,
                            (SELECT image_url FROM product_images WHERE product_id = p.id AND is_primary = 1 LIMIT 1) as primary_image,
                            (SELECT MIN(price) FROM product_sizes WHERE product_id = p.id) as min_price,
                            (SELECT MAX(price) FROM product_sizes WHERE product_id = p.id) as max_price,
                            (SELECT COALESCE(SUM(quantity), 0) FROM inventory WHERE product_id = p.id) as stock
                      FROM products p
                      LEFT JOIN categories c ON p.category_id = c.id
                      WHERE p.is_active = 1";
            
            $params = [];
            if ($branch_id !== null) {
                $query .= " AND p.branch_id = :branch_id";
                $params[':branch_id'] = $branch_id;
            }
            
            if ($category_id) {
                $query .= " AND p.category_id = :category_id";
                $params[':category_id'] = $category_id;
            }
            
            if ($is_featured) {
                $query .= " AND p.is_featured = 1";
            }
            
            if ($is_best_seller) {
                $query .= " AND p.is_best_seller = 1";
            }
            
            if ($search) {
                $query .= " AND (p.name LIKE :search OR p.description LIKE :search)";
                $params[':search'] = "%$search%";
            }
            
            $query .= " ORDER BY p.sort_order ASC, p.created_at DESC LIMIT :limit OFFSET :offset";
            
            $stmt = $db->prepare($query);
            
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            
            $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
            $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            $stmt->execute();
            
            $products = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Get ratings for all products
            foreach ($products as &$product) {
                $ratingQuery = "SELECT average_rating, total_reviews FROM ratings WHERE product_id = :id";
                $ratingStmt = $db->prepare($ratingQuery);
                $ratingStmt->bindParam(':id', $product['id']);
                $ratingStmt->execute();
                $rating = $ratingStmt->fetch(PDO::FETCH_ASSOC);
                
                $product['rating'] = $rating ? $rating['average_rating'] : 0;
                $product['total_reviews'] = $rating ? $rating['total_reviews'] : 0;
            }
            
            echo json_encode([
                'success' => true,
                'data' => $products,
                'count' => count($products)
            ]);
        }
        break;
        
    case 'POST':
        // Create product (admin and super_admin)
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (
            !isset($data->category_id) ||
            !isset($data->name) ||
            !isset($data->description)
        ) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Missing required fields'
            ]);
            exit;
        }

        $isActive = isset($data->is_active) ? (int)$data->is_active : 1;
        $branchId = isset($data->branch_id) ? (int)$data->branch_id : getFirstActiveBranchId($db);
        if ($branchId === null) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'No active branch is available for this operation'
            ]);
            exit;
        }
        $stockQty = isset($data->stock) ? (int)$data->stock : 0;
        $categoryId = isset($data->category_id) ? (int)$data->category_id : 0;
        $productName = isset($data->name) ? (string)$data->name : '';
        $description = isset($data->description) ? (string)$data->description : '';
        $ingredients = isset($data->ingredients) ? (string)$data->ingredients : '';
        $calories = isset($data->calories) ? (int)$data->calories : 0;
        $isFeatured = isset($data->is_featured) ? (int)$data->is_featured : 0;
        $isBestSeller = isset($data->is_best_seller) ? (int)$data->is_best_seller : 0;
        $is3DModel = isset($data->is_3d_model) ? (int)$data->is_3d_model : 0;
        $modelFile = isset($data->model_file) ? (string)$data->model_file : '';
        $sortOrder = isset($data->sort_order) ? (int)$data->sort_order : 0;
        
        try {
            $db->beginTransaction();
            
            $query = "INSERT INTO products (branch_id, category_id, name, description, ingredients, calories, 
                                              is_featured, is_best_seller, is_3d_model, model_file, sort_order, is_active)
                      VALUES (:branch_id, :category_id, :name, :description, :ingredients, :calories,
                              :is_featured, :is_best_seller, :is_3d_model, :model_file, :sort_order, :is_active)";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            $stmt->bindParam(':category_id', $categoryId, PDO::PARAM_INT);
            $stmt->bindParam(':name', $productName);
            $stmt->bindParam(':description', $description);
            $stmt->bindParam(':ingredients', $ingredients);
            $stmt->bindParam(':calories', $calories, PDO::PARAM_INT);
            $stmt->bindParam(':is_featured', $isFeatured, PDO::PARAM_INT);
            $stmt->bindParam(':is_best_seller', $isBestSeller, PDO::PARAM_INT);
            $stmt->bindParam(':is_3d_model', $is3DModel, PDO::PARAM_INT);
            $stmt->bindParam(':model_file', $modelFile);
            $stmt->bindParam(':sort_order', $sortOrder, PDO::PARAM_INT);
            $stmt->bindParam(':is_active', $isActive, PDO::PARAM_INT);
            $stmt->execute();
            
            $productId = $db->lastInsertId();

            if (isset($data->sizes) && is_array($data->sizes) && count($data->sizes) > 0) {
                foreach ($data->sizes as $size) {
                    $sizeName = isset($size->size) ? strtolower(trim($size->size)) : 'medium';
                    if (!in_array($sizeName, ['small', 'medium', 'large'], true)) {
                        $sizeName = 'medium';
                    }

                    $sizePrice = isset($size->price) ? (float)$size->price : 0.00;
                    $sizeCalories = isset($size->calories) ? (int)$size->calories : 0;

                    $sizeQuery = "INSERT INTO product_sizes (product_id, size, price, calories, is_active)
                                 VALUES (:product_id, :size, :price, :calories, 1)";
                    $sizeStmt = $db->prepare($sizeQuery);
                    $sizeStmt->bindParam(':product_id', $productId, PDO::PARAM_INT);
                    $sizeStmt->bindParam(':size', $sizeName);
                    $sizeStmt->bindParam(':price', $sizePrice);
                    $sizeStmt->bindParam(':calories', $sizeCalories, PDO::PARAM_INT);
                    $sizeStmt->execute();
                }
            }

            if ($stockQty > 0) {
                $inventoryQuery = "INSERT INTO inventory (product_id, size, quantity, low_stock_threshold, last_restocked)
                                  VALUES (:product_id, :size, :quantity, 10, NOW())";
                $inventoryStmt = $db->prepare($inventoryQuery);
                $inventoryStmt->bindParam(':product_id', $productId);
                $inventorySize = 'medium';
                $inventoryStmt->bindParam(':size', $inventorySize);
                $inventoryStmt->bindParam(':quantity', $stockQty, PDO::PARAM_INT);
                $inventoryStmt->execute();

                createLowStockAnnouncement($db, $branchId, $payload['user_id'], $productName, $stockQty, 10);
            }
            
            // Add images if provided
            if (isset($data->images) && is_array($data->images)) {
                foreach ($data->images as $index => $image) {
                    $imageUrl = isset($image->url) ? (string)$image->url : '';
                    $isPrimary = $index === 0 ? 1 : 0;

                    $imageQuery = "INSERT INTO product_images (product_id, image_url, is_primary, sort_order)
                                  VALUES (:product_id, :image_url, :is_primary, :sort_order)";
                    $imageStmt = $db->prepare($imageQuery);
                    $imageStmt->bindParam(':product_id', $productId, PDO::PARAM_INT);
                    // Accept both absolute/relative URLs; persist as-is
                    $imageStmt->bindParam(':image_url', $imageUrl);
                    $imageStmt->bindParam(':is_primary', $isPrimary, PDO::PARAM_INT);
                    $imageStmt->bindParam(':sort_order', $index, PDO::PARAM_INT);
                    $imageStmt->execute();
                }
            }
            
            $db->commit();
            
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Product created successfully',
                'data' => ['id' => $productId]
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
        // Update product (admin and super_admin)
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        $data = json_decode(file_get_contents("php://input"));
        
        if (!isset($data->id)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Product ID is required'
            ]);
            exit;
        }
        
        try {
            $branchId = isset($data->branch_id) ? (int)$data->branch_id : getFirstActiveBranchId($db);
            if ($branchId === null) {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => 'No active branch is available for this operation'
                ]);
                exit;
            }
            $productId = isset($data->id) ? (int)$data->id : 0;
            $categoryId = isset($data->category_id) ? (int)$data->category_id : 0;
            $productName = isset($data->name) ? (string)$data->name : '';
            $description = isset($data->description) ? (string)$data->description : '';
            $ingredients = isset($data->ingredients) ? (string)$data->ingredients : '';
            $calories = isset($data->calories) ? (int)$data->calories : 0;
            $isFeatured = isset($data->is_featured) ? (int)$data->is_featured : 0;
            $isBestSeller = isset($data->is_best_seller) ? (int)$data->is_best_seller : 0;
            $is3DModel = isset($data->is_3d_model) ? (int)$data->is_3d_model : 0;
            $modelFile = isset($data->model_file) ? (string)$data->model_file : '';
            $sortOrder = isset($data->sort_order) ? (int)$data->sort_order : 0;
            $stockQty = isset($data->stock) ? (int)$data->stock : 0;

            $query = "UPDATE products SET 
                      branch_id = :branch_id,
                      category_id = :category_id,
                      name = :name,
                      description = :description,
                      ingredients = :ingredients,
                      calories = :calories,
                      is_featured = :is_featured,
                      is_best_seller = :is_best_seller,
                      is_3d_model = :is_3d_model,
                      model_file = :model_file,
                      sort_order = :sort_order
                      WHERE id = :id";
            
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $productId, PDO::PARAM_INT);
            $stmt->bindParam(':branch_id', $branchId, PDO::PARAM_INT);
            $stmt->bindParam(':category_id', $categoryId, PDO::PARAM_INT);
            $stmt->bindParam(':name', $productName);
            $stmt->bindParam(':description', $description);
            $stmt->bindParam(':ingredients', $ingredients);
            $stmt->bindParam(':calories', $calories, PDO::PARAM_INT);
            $stmt->bindParam(':is_featured', $isFeatured, PDO::PARAM_INT);
            $stmt->bindParam(':is_best_seller', $isBestSeller, PDO::PARAM_INT);
            $stmt->bindParam(':is_3d_model', $is3DModel, PDO::PARAM_INT);
            $stmt->bindParam(':model_file', $modelFile);
            $stmt->bindParam(':sort_order', $sortOrder, PDO::PARAM_INT);
            $stmt->execute();

            if (isset($data->sizes) && is_array($data->sizes) && count($data->sizes) > 0) {
                $deleteSizes = $db->prepare('DELETE FROM product_sizes WHERE product_id = :product_id');
                $deleteSizes->bindParam(':product_id', $productId, PDO::PARAM_INT);
                $deleteSizes->execute();

                foreach ($data->sizes as $size) {
                    $sizeName = isset($size->size) ? strtolower(trim((string)$size->size)) : 'medium';
                    if (!in_array($sizeName, ['small', 'medium', 'large'], true)) {
                        $sizeName = 'medium';
                    }

                    $sizePrice = isset($size->price) ? (float)$size->price : 0.00;
                    $sizeCalories = isset($size->calories) ? (int)$size->calories : 0;

                    $insertSize = $db->prepare('INSERT INTO product_sizes (product_id, size, price, calories, is_active) VALUES (:product_id, :size, :price, :calories, 1)');
                    $insertSize->bindParam(':product_id', $productId, PDO::PARAM_INT);
                    $insertSize->bindParam(':size', $sizeName);
                    $insertSize->bindParam(':price', $sizePrice);
                    $insertSize->bindParam(':calories', $sizeCalories, PDO::PARAM_INT);
                    $insertSize->execute();
                }
            }

            $deleteInventory = $db->prepare('DELETE FROM inventory WHERE product_id = :product_id');
            $deleteInventory->bindParam(':product_id', $productId, PDO::PARAM_INT);
            $deleteInventory->execute();

            if ($stockQty > 0) {
                $inventoryInsert = $db->prepare('INSERT INTO inventory (product_id, size, quantity, low_stock_threshold, last_restocked) VALUES (:product_id, :size, :quantity, 10, NOW())');
                $inventorySize = 'medium';
                $inventoryInsert->bindParam(':product_id', $productId, PDO::PARAM_INT);
                $inventoryInsert->bindParam(':size', $inventorySize);
                $inventoryInsert->bindParam(':quantity', $stockQty, PDO::PARAM_INT);
                $inventoryInsert->execute();

                $productNameQuery = $db->prepare('SELECT name FROM products WHERE id = :id LIMIT 1');
                $productNameQuery->bindParam(':id', $productId, PDO::PARAM_INT);
                $productNameQuery->execute();
                $productNameRow = $productNameQuery->fetch(PDO::FETCH_ASSOC);
                $updatedProductName = $productNameRow['name'] ?? $productName;
                createLowStockAnnouncement($db, $branchId, $payload['user_id'], $updatedProductName, $stockQty, 10);
            }
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Product updated successfully'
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
        // Delete product (admin and super_admin)
        $payload = $auth->checkRole(['admin', 'super_admin']);
        
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Product ID is required'
            ]);
            exit;
        }
        
        try {
            $query = "UPDATE products SET is_active = 0 WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $_GET['id']);
            $stmt->execute();
            
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Product deleted successfully'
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
