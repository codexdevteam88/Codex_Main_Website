<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ThemeSettingResource;
use App\Models\ThemeSetting;
use Illuminate\Http\JsonResponse;

class ThemeSettingController extends Controller
{
    public function show(): JsonResponse
    {
        $settings = ThemeSetting::instance();

        return response()->json([
            'data' => new ThemeSettingResource($settings),
        ]);
    }
}
