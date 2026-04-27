<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\MenuController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AssistanceController;
use App\Http\Controllers\StripeController;

Route::get('/', function (Request $request) {
    $tableNumber = $request->query('table', null);
    $tableNumber = $tableNumber ? strtoupper($tableNumber) : null;
    $table = $tableNumber ? \App\Models\Table::where('table_number', $tableNumber)->first() : null;

    $invalidTable = $request->query('invalid_table', null);

    // If table param provided but table doesn't exist, treat as invalid
    if ($tableNumber && !$table) {
        $invalidTable = $tableNumber;
        $tableNumber = null;
        $table = null;
    }

    $tableStatus = $table ? $table->status : 'available';

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'table_number' => $tableNumber,
        'table_status' => $tableStatus,
        'invalid_table' => $invalidTable,
    ]);
})->name('home');

Route::get('/menu/{table}', [MenuController::class, 'index'])->name('menu.index');
Route::post('/table/{table}/assistance', [AssistanceController::class, 'requestAssistance'])->name('table.assistance.request');
Route::get('/table/{table}/assistance/status', [AssistanceController::class, 'assistanceStatus'])->name('table.assistance.status');
Route::patch('/table/{table}/assistance/reset', [AssistanceController::class, 'resetAssistance'])->name('table.assistance.reset');
Route::get('/cart', [OrderController::class, 'cart'])->name('cart.index');
Route::post('/order', [OrderController::class, 'store'])->name('order.store');
Route::get('/order/{order}', [OrderController::class, 'show'])->name('order.show');
Route::get('/order/{order}/status', [OrderController::class, 'status'])->name('order.status');
Route::post('/order/{order}/register', [OrderController::class, 'registerAndClaim'])->name('order.register');

// Stripe Payment Routes
Route::post('/api/create-payment-intent', [StripeController::class, 'createPaymentIntent']);

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('/dashboard/orders', [AdminController::class, 'liveOrders'])->name('admin.orders');
    Route::patch('/dashboard/orders/{order}/status', [AdminController::class, 'updateStatus'])->name('admin.orders.status');
    Route::get('/dashboard/menu', [AdminController::class, 'menuManagement'])->name('admin.menu');
    Route::post('/dashboard/menu', [MenuController::class, 'store'])->name('admin.menu.store');
    Route::patch('/dashboard/menu/{item}', [MenuController::class, 'update'])->name('admin.menu.update');
    Route::get('/dashboard/tables', [AdminController::class, 'tableManagement'])->name('admin.tables');
    Route::post('/dashboard/tables', [AdminController::class, 'createTable'])->name('admin.tables.store');
    Route::patch('/dashboard/tables/{table}/status', [AdminController::class, 'updateTableStatus'])->name('admin.tables.status');
    Route::patch('/dashboard/tables/{table}/assistance', [AssistanceController::class, 'acknowledgeAssistance'])->name('admin.tables.assistance');
    Route::get('/dashboard/assistance-requests', [AssistanceController::class, 'listRequests'])->name('admin.assistance.requests');
    Route::get('/dashboard/notifications', [AdminController::class, 'getNotifications'])->name('admin.notifications');
    Route::get('/dashboard/settings', [AdminController::class, 'settings'])->name('admin.settings');
    Route::post('/dashboard/settings', [AdminController::class, 'updateSettings'])->name('admin.settings.update');
    Route::get('/dashboard/help', [AdminController::class, 'help'])->name('admin.help');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
