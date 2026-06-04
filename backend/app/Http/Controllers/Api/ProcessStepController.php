<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProcessStepResource;
use App\Models\ProcessStep;
use Illuminate\Http\JsonResponse;

class ProcessStepController extends Controller
{
    public function index(): JsonResponse
    {
        $steps = ProcessStep::active()->ordered()->get();

        return response()->json([
            'data' => ProcessStepResource::collection($steps),
        ]);
    }
}
