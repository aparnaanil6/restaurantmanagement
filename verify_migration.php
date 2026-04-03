#!/usr/bin/env php
<?php
$basePath = __DIR__;
require $basePath . '/vendor/autoload.php';

$app = require_once $basePath . '/bootstrap/app.php';

try {
    // Get the database instance
    $db = app('db');
    
    // Test connection
    $db->connection()->getPdo();
    echo "✓ Database connected successfully\n";
    
    // Check current tables columns
    $columns = $db->getSchemaBuilder()->getColumnListing('tables');
    echo "✓ Current 'tables' table columns: " . implode(', ', $columns) . "\n";
    
    // Check if migration needs to run
    $hasStatus = in_array('status', $columns);
    $hasCapacity = in_array('capacity', $columns);
    
    if (!$hasStatus || !$hasCapacity) {
        echo "\n⚠ Running migrations...\n";
        $exitCode = app('artisan')->call('migrate', ['--force' => true]);
        echo "✓ Migration exit code: " . $exitCode . "\n";
        
        // Check columns again
        $newColumns = $db->getSchemaBuilder()->getColumnListing('tables');
        echo "✓ Updated 'tables' table columns: " . implode(', ', $newColumns) . "\n";
        echo "✓ Has 'status' column: " . (in_array('status', $newColumns) ? 'YES' : 'NO') . "\n";
        echo "✓ Has 'capacity' column: " . (in_array('capacity', $newColumns) ? 'YES' : 'NO') . "\n";
    } else {
        echo "✓ Columns already exist - no migration needed\n";
    }
    
} catch (Exception $e) {
    echo "✗ Error: " . $e->getMessage() . "\n";
    exit(1);
}
