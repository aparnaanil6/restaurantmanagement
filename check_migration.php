<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);

// Run migrations
$status = $kernel->call('migrate', ['--force' => true]);

// Check if status and capacity columns exist
$tables = \Illuminate\Support\Facades\DB::getSchemaBuilder()->getColumnListing('tables');

echo "Migrations exit code: " . $status . "\n";
echo "Tables columns: " . json_encode($tables) . "\n";
echo "Has 'status' column: " . (in_array('status', $tables) ? 'YES' : 'NO') . "\n";
echo "Has 'capacity' column: " . (in_array('capacity', $tables) ? 'YES' : 'NO') . "\n";
