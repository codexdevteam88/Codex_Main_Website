<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = Service::active()->ordered()->get();

        return response()->json([
            'data' => ServiceResource::collection($services),
        ]);
    }

    /**
     * Returns a single active service by slug for SEO landing pages.
     */
    public function show(string $slug): JsonResponse
    {
        $service = Service::active()->where('slug', $slug)->first();

        if (! $service) {
            return response()->json(['message' => 'Service not found.'], 404);
        }

        return response()->json([
            'data' => new ServiceResource($service),
        ]);
    }
}
