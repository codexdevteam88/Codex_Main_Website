<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\SeoSettingResource;
use App\Models\SeoSetting;
use Illuminate\Http\JsonResponse;

class SeoSettingController extends Controller
{
    public function show(): JsonResponse
    {
        $settings = SeoSetting::instance();

        return response()->json([
            'data' => new SeoSettingResource($settings),
        ]);
    }
}
