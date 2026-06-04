<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BlogSettingResource;
use App\Models\BlogSetting;
use Illuminate\Http\JsonResponse;

class BlogSettingController extends Controller
{
    public function show(): JsonResponse
    {
        $settings = BlogSetting::instance();

        if (! $settings->is_active) {
            return response()->json(['data' => null]);
        }

        return response()->json([
            'data' => new BlogSettingResource($settings),
        ]);
    }
}
