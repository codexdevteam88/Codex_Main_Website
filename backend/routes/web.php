<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'Codex Development Team CMS API',
        'version' => '1.0.0',
        'domain' => 'codexdevteam.com',
        'admin' => url('/'.config('filament.path', 'admin')),
        'api' => url('/api'),
    ]);
});
