<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Http\Request;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\MenuController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminController;

Route::get('/', function (Request $request) {
    $tableNumber = $request->query('table', null);
    $tableNumber = $tableNumber ? strtoupper($tableNumber) : null;
    $table = $tableNumber ? \App\Models\Table::where('table_number', $tableNumber)->first() : null;
    $tableStatus = $table ? $table->status : 'available';

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'table_number' => $tableNumber,
        'table_status' => $tableStatus,
    ]);
})->name('home');

Route::get('/menu', [MenuController::class, 'index'])->name('menu.index');
Route::get('/cart', [OrderController::class, 'cart'])->name('cart.index');
Route::post('/order', [OrderController::class, 'store'])->name('order.store');
Route::get('/order/{order}', [OrderController::class, 'show'])->name('order.show');
Route::post('/order/{order}/register', [OrderController::class, 'registerAndClaim'])->name('order.register');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('/dashboard/orders', [AdminController::class, 'liveOrders'])->name('admin.orders');
    Route::patch('/dashboard/orders/{order}/status', [AdminController::class, 'updateStatus'])->name('admin.orders.status');
    Route::get('/dashboard/menu', [AdminController::class, 'menuManagement'])->name('admin.menu');
    Route::post('/dashboard/menu', [MenuController::class, 'store'])->name('admin.menu.store');
    Route::post('/dashboard/menu/{item}', [MenuController::class, 'update'])->name('admin.menu.update');
    Route::get('/dashboard/tables', [AdminController::class, 'tableManagement'])->name('admin.tables');
    Route::post('/dashboard/tables', [AdminController::class, 'createTable'])->name('admin.tables.store');
    Route::patch('/dashboard/tables/{table}/status', [AdminController::class, 'updateTableStatus'])->name('admin.tables.status');
    Route::get('/dashboard/settings', [AdminController::class, 'settings'])->name('admin.settings');
    Route::get('/dashboard/help', [AdminController::class, 'help'])->name('admin.help');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
