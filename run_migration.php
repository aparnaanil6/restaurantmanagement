#!/usr/bin/env php
<?php
$basePath = __DIR__;
$logFile = $basePath . '/migration_results.log';

ob_start();
try {
    require $basePath . '/vendor/autoload.php';
    $app = require_once $basePath . '/bootstrap/app.php';
    
    // Get the database instance
    $db = app('db');
    $db->connection()->getPdo();
    
    $columns = $db->getSchemaBuilder()->getColumnListing('tables');
    $hasStatus = in_array('status', $columns);
    $hasCapacity = in_array('capacity', $columns);
    
    echo "Current columns: " . json_encode($columns) . "\n";
    echo "Has status: " . ($hasStatus ? 'YES' : 'NO') . "\n";
    echo "Has capacity: " . ($hasCapacity ? 'YES' : 'NO') . "\n";
    
    if (!$hasStatus || !$hasCapacity) {
        echo "\nRunning migrations...\n";
        $exitCode = app('artisan')->call('migrate', ['--force' => true]);
        echo "Exit code: $exitCode\n";
        
        $newColumns = $db->getSchemaBuilder()->getColumnListing('tables');
        echo "New columns: " . json_encode($newColumns) . "\n";
    }
    
    echo "SUCCESS\n";
} catch (Throwable $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString() . "\n";
}

$output = ob_get_clean();
file_put_contents($logFile, $output);
echo $output;
