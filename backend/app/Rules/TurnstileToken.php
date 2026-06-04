<?php

namespace App\Rules;

use App\Models\SiteSetting;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Facades\Http;

/**
 * Validates Cloudflare Turnstile tokens when the feature is enabled in site settings.
 */
class TurnstileToken implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $settings = SiteSetting::instance();

        if (! $settings->turnstile_enabled) {
            return;
        }

        if (empty($value)) {
            $fail('Turnstile verification is required.');

            return;
        }

        if (empty($settings->turnstile_secret_key)) {
            $fail('Turnstile is not configured correctly.');

            return;
        }

        $response = Http::asForm()->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
            'secret' => $settings->turnstile_secret_key,
            'response' => $value,
            'remoteip' => request()->ip(),
        ]);

        if (! $response->successful() || ! $response->json('success')) {
            $fail('Turnstile verification failed. Please try again.');
        }
    }
}
