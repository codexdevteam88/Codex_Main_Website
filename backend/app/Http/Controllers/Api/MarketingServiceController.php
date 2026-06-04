<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\MarketingServiceResource;
use App\Models\MarketingService;
use Illuminate\Http\JsonResponse;

class MarketingServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = MarketingService::active()->ordered()->get();

        return response()->json([
            'data' => MarketingServiceResource::collection($services),
        ]);
    }
}
