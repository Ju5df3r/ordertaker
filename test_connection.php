<?php
/**
 * Test Database Connection
 */
require_once 'backend/config/database.php';

$database = new Database();
$conn = $database->getConnection();

if ($conn) {
    echo "✓ Database connection successful!\n";
    echo "Connected to: coffee_lang\n";
    
    // Test a simple query
    try {
        $stmt = $conn->query("SELECT VERSION()");
        $version = $stmt->fetchColumn();
        echo "MySQL Version: " . $version . "\n";
        
        // Check if tables exist
        $stmt = $conn->query("SHOW TABLES");
        $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
        echo "Tables found: " . count($tables) . "\n";
        if (count($tables) > 0) {
            echo "Tables: " . implode(", ", $tables) . "\n";
        }
    } catch(PDOException $e) {
        echo "Query error: " . $e->getMessage() . "\n";
    }
} else {
    echo "✗ Database connection failed!\n";
    echo "Please check your XAMPP MySQL server is running.\n";
}
?>
