<?php

use Illuminate\Support\Facades\Route;

// Ao abrir a raiz do site, entrega a página que inicia o React (index.blade.php).
Route::view('/', 'index')->name('home');

// Entrega a mesma página nas outras rotas do React, como /login e /salas.
Route::view('/{path}', 'index')
    // Não captura rotas reservadas ao Laravel: API, Sanctum (cookies/CSRF) e health check.
    ->where('path', '(?!api(?:/|$)|sanctum(?:/|$)|up$).*');
