<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\DepartamentoController;
use App\Http\Controllers\Api\SalaController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\SolicitacaoController;
use App\Http\Controllers\Api\Auth\LoginController;
use App\Http\Controllers\Api\Auth\LoginTokensController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    Route::post('login', [LoginController::class, 'login']);
    Route::post('logout', [LoginController::class, 'logout'])->middleware('auth:sanctum');
    Route::get('user', [LoginController::class, 'user'])->middleware('auth:sanctum');

    // Rotas com Sanctum Token
    Route::prefix('token')->group(function () {
        Route::post('login', [LoginTokensController::class, 'login']);
        Route::post('logout', [LoginTokensController::class, 'logout'])
            ->middleware('auth:sanctum');
    });

    // Rotas de Usuários
    Route::apiResource('users', UserController::class)
        ->middleware(['auth:sanctum', 'ability:is_admin'])
        ->only(['store']);
    Route::apiResource('users', UserController::class)
        ->middleware('auth:sanctum')
        ->except(['store']);
    // Rota para atualizar o status do usuário (admin)
    Route::put('users/{user}/status', [UserController::class, 'updateAdminStatus'])
        ->middleware(['auth:sanctum', 'ability:is_admin']);

    // Rotas de Departamentos
    Route::apiResource('departamentos', DepartamentoController::class)
        ->middleware('auth:sanctum')
        ->only(['index','show']);
    Route::apiResource('departamentos', DepartamentoController::class)
        ->middleware(['auth:sanctum', 'ability:is_admin'])
        ->only(['store','update','destroy']);

    // Rotas de Salas
    Route::apiResource('salas', SalaController::class)
        ->middleware('auth:sanctum')
        ->only(['index','show']);
    Route::apiResource('salas', SalaController::class)
        ->middleware(['auth:sanctum', 'ability:is_admin'])
        ->only(['store','update','destroy']);

    // Rotas de Solicitações
    // Filtros
    Route::get('/solicitacoes/filter', [SolicitacaoController::class, 'filter'])
        ->middleware('auth:sanctum')
        ->name('solicitacoes.filter');
    // Resumo
    Route::get('/solicitacoes/resumo', [SolicitacaoController::class, 'resumo'])
        ->middleware('auth:sanctum');
    // CRUD
    Route::apiResource('solicitacoes', SolicitacaoController::class)
        ->parameters(['solicitacoes' => 'solicitacao'])
        ->middleware('auth:sanctum');
});
