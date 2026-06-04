<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\WhyChooseItemResource;
use App\Models\WhyChooseItem;
use Illuminate\Http\JsonResponse;

class WhyChooseItemController extends Controller
{
    public function index(): JsonResponse
    {
        $items = WhyChooseItem::active()->ordered()->get();

        return response()->json([
            'data' => WhyChooseItemResource::collection($items),
        ]);
    }
}
