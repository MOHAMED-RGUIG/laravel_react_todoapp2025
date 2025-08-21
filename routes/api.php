<?php
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\TaskController;
use Illuminate\Http\Request;

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


Route::get('/test', function () {
    return response()->json(['message' => 'API fonctionne bien !']);
});

Route::get('tasks', [TaskController::class,'index']);
Route::get('categories', [CategoryController::class,'index']);
Route::apiResource('tasks', TaskController::class);
Route::apiResource('categories', CategoryController::class);
Route::get('category/{category}/tasks',[TaskController::class, 'getTasksByCategory']);
Route::get('search/{term}/tasks', [TaskController::class, 'getTasksByTerm']);
Route::get('order/{column}/{direction}/tasks',[TaskController::class, 'getTasksOrderedBy']);