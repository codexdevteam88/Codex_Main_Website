<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $perPage = min((int) $request->query('per_page', 12), 50);

        $query = Post::active()
            ->published()
            ->ordered();

        if ($tag = $request->query('tag')) {
            $this->applyTagFilter($query, (string) $tag);
        }

        $posts = $query->paginate($perPage);

        return response()->json([
            'data' => PostResource::collection($posts),
            'meta' => [
                'current_page' => $posts->currentPage(),
                'last_page' => $posts->lastPage(),
                'per_page' => $posts->perPage(),
                'total' => $posts->total(),
            ],
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $post = Post::active()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json([
            'data' => new PostResource($post),
        ]);
    }

    /**
     * Returns unique tags from all active published posts.
     */
    public function tags(): JsonResponse
    {
        $tagMap = [];

        Post::active()
            ->published()
            ->whereNotNull('tags')
            ->pluck('tags')
            ->each(function ($tags) use (&$tagMap) {
                foreach ($tags ?? [] as $tag) {
                    if (! is_string($tag) || $tag === '') {
                        continue;
                    }
                    $key = strtolower($tag);
                    if (! isset($tagMap[$key])) {
                        $tagMap[$key] = $tag;
                    }
                }
            });

        $tags = array_values($tagMap);
        sort($tags, SORT_STRING | SORT_FLAG_CASE);

        return response()->json([
            'data' => $tags,
        ]);
    }

    /**
     * Filters posts whose JSON tags array contains the given tag (case-insensitive).
     */
    private function applyTagFilter(Builder $query, string $tag): void
    {
        $normalized = strtolower($tag);
        $driver = $query->getConnection()->getDriverName();

        if ($driver === 'sqlite') {
            $query->whereRaw(
                'exists (select 1 from json_each(tags) where lower(json_each.value) = ?)',
                [$normalized]
            );

            return;
        }

        if ($driver === 'mysql') {
            $query->whereRaw(
                "exists (
                    select 1 from json_table(tags, '$[*]' columns (tag varchar(255) path '$')) as jt
                    where lower(jt.tag) = ?
                )",
                [$normalized]
            );

            return;
        }

        $query->whereJsonContains('tags', $tag);
    }
}
