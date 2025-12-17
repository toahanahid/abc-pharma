<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\MaterialConsumptionController;
use App\Http\Controllers\Api\MaterialController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ProductionController;
use App\Http\Controllers\Api\ReportController;
use Illuminate\Support\Facades\Route;

// Public routes - Authentication
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// Protected routes - Require authentication
Route::middleware('auth:sanctum')->group(function () {
    // Auth user
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::put('/password', [AuthController::class, 'updatePassword']);

    // Dashboard routes
    Route::get('/dashboard/stats', [DashboardController::class, 'getStats']);
    Route::get('/dashboard/production-status', [DashboardController::class, 'getProductionStatus']);
    Route::get('/dashboard/material-consumption', [DashboardController::class, 'getMaterialConsumption']);

    // Products resource routes
    Route::apiResource('products', ProductController::class);

    // Productions resource routes
    Route::apiResource('productions', ProductionController::class);

    // Materials routes
    Route::get('/materials', [MaterialController::class, 'index']);
    Route::post('/materials', [MaterialController::class, 'store']);
    Route::get('/materials/low-stock', [MaterialController::class, 'getLowStock']);
    Route::get('/materials/{material}', [MaterialController::class, 'show']);
    Route::put('/materials/{material}', [MaterialController::class, 'update']);
    Route::delete('/materials/{material}', [MaterialController::class, 'destroy']);

    // Material Consumption routes
    Route::apiResource('material-consumption', MaterialConsumptionController::class);

    // Reports routes
    Route::get('/reports/daily', [ReportController::class, 'dailyReport']);
    Route::get('/reports/weekly', [ReportController::class, 'weeklyReport']);
    Route::get('/reports/consumption', [ReportController::class, 'consumptionReport']);
});
