<?php

use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    
    // //Users
    // Route::group([
    //     'middleware' => ['permission.actions:user']
    // ], function () {
    //     Route::delete('bulk-delete', [UserController::class, 'bulkDelete'])
    //         ->name('users.bulk-delete');
    //     Route::resource('users', UserController::class);
    // });

    // //Roles
    // Route::group([
    //     'middleware' => ['permission.actions:role']
    // ], function () {
    //     Route::delete('bulk-delete', [RoleController::class, 'bulkDelete'])
    //         ->name('roles.bulk-delete');
    //     Route::resource('roles', RoleController::class);
    // });

    // Users
    Route::group([
        'prefix' => 'users',
        'as' => 'users.',
        'middleware' => ['permission.actions:user'],
    ], function () {
        Route::delete('bulk-delete', [UserController::class, 'bulkDelete'])
            ->name('bulk-delete');

        Route::resource('/', UserController::class)->parameters([
            '' => 'user',
        ]);
    });

    // Roles
    Route::group([
        'prefix' => 'roles',
        'as' => 'roles.',
        'middleware' => ['permission.actions:role'],
    ], function () {
        Route::delete('bulk-delete', [RoleController::class, 'bulkDelete'])
            ->name('bulk-delete');

        Route::resource('/', RoleController::class)->parameters([
            '' => 'role',
        ]);
    });

});



require __DIR__.'/settings.php';
