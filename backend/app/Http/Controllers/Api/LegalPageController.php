<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\LegalPageResource;
use App\Models\LegalPage;
use Illuminate\Http\JsonResponse;

class LegalPageController extends Controller
{
    public function index(): JsonResponse
    {
        $pages = LegalPage::active()->orderBy('slug')->get();

        return response()->json([
            'data' => LegalPageResource::collection($pages),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $page = LegalPage::active()->where('slug', $slug)->firstOrFail();

        return response()->json([
            'data' => new LegalPageResource($page),
        ]);
    }
}
