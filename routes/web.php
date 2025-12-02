<?php

use Illuminate\Support\Facades\Route;

// User SPA
Route::view('/user/{any?}', 'user')
    ->where('any', '.*');

// Admin SPA
Route::view('/admin/{any?}', 'admin')
    ->where('any', '.*');

// Screen SPA
Route::view('/screen/{any?}', 'screen')
    ->where('any', '.*');



// Optional: redirect root to user panel
Route::redirect('/', '/user');


