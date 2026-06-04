<?php

/**
 * CORS configuration for Codex CMS API.
 * Supports comma-separated FRONTEND_URL values for Docker dev.
 */

$frontendUrls = array_filter(array_map('trim', explode(',', env('FRONTEND_URL', 'http://localhost:3000'))));

// Production: set FRONTEND_URL=https://codexdevteam.com,https://www.codexdevteam.com

$allowedOrigins = [];
foreach ($frontendUrls as $frontendUrl) {
    $allowedOrigins[] = $frontendUrl;
    $allowedOrigins[] = rtrim($frontendUrl, '/');

    $host = parse_url($frontendUrl, PHP_URL_HOST);
    $scheme = parse_url($frontendUrl, PHP_URL_SCHEME) ?: 'http';
    $port = parse_url($frontendUrl, PHP_URL_PORT);

    if ($host) {
        $allowedOrigins[] = $port
            ? "{$scheme}://{$host}:{$port}"
            : "{$scheme}://{$host}";
    }
}

$allowedOrigins = array_values(array_unique(array_filter($allowedOrigins)));

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => $allowedOrigins,
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
