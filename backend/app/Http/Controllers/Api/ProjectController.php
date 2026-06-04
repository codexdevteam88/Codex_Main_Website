<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;

class ProjectController extends Controller
{
    public function index(): JsonResponse
    {
        $projects = Project::active()
            ->ordered()
            ->with(['industry', 'technologies'])
            ->get();

        return response()->json([
            'data' => ProjectResource::collection($projects),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $project = Project::active()
            ->where('slug', $slug)
            ->with(['industry', 'technologies'])
            ->firstOrFail();

        return response()->json([
            'data' => new ProjectResource($project),
        ]);
    }
}
