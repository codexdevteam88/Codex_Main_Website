<?php

namespace App\Support;

/**
 * Maps site setting JSON columns to structured Filament form fields and back.
 * Preserves legacy seeder/API keys (title, heading, cta_primary, etc.).
 */
class SiteSettingFormMapper
{
    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public static function flattenForForm(array $data): array
    {
        $hero = $data['hero_content'] ?? [];
        if (is_string($hero)) {
            $hero = json_decode($hero, true) ?? [];
        }

        $about = $data['about_content'] ?? [];
        if (is_string($about)) {
            $about = json_decode($about, true) ?? [];
        }

        $footer = $data['footer_content'] ?? [];
        if (is_string($footer)) {
            $footer = json_decode($footer, true) ?? [];
        }

        $stats = $data['stats_content'] ?? [];
        if (is_string($stats)) {
            $stats = json_decode($stats, true) ?? [];
        }

        $data['hero_headline_en'] = self::localized($hero, 'headline', 'title', 'en');
        $data['hero_headline_ar'] = self::localized($hero, 'headline', 'title', 'ar');
        $data['hero_subheadline_en'] = self::localized($hero, 'subheadline', 'subtitle', 'en');
        $data['hero_subheadline_ar'] = self::localized($hero, 'subheadline', 'subtitle', 'ar');
        $data['hero_cta_text_en'] = self::localized($hero, 'cta_text', 'cta_primary', 'en');
        $data['hero_cta_text_ar'] = self::localized($hero, 'cta_text', 'cta_primary', 'ar');
        $data['hero_cta_url'] = $hero['cta_url'] ?? $hero['cta_primary_url'] ?? '#contact';
        $data['hero_background_image'] = $hero['background_image'] ?? $hero['image'] ?? null;

        $data['about_title_en'] = self::localized($about, 'title', 'heading', 'en');
        $data['about_title_ar'] = self::localized($about, 'title', 'heading', 'ar');
        $data['about_body_en'] = self::localized($about, 'body', 'description', 'en');
        $data['about_body_ar'] = self::localized($about, 'body', 'description', 'ar');
        $data['about_image'] = $about['image'] ?? null;
        $data['about_stats'] = self::statsToRepeater(is_array($stats) ? $stats : []);

        $data['footer_copyright_en'] = self::localized($footer, 'copyright', null, 'en');
        $data['footer_copyright_ar'] = self::localized($footer, 'copyright', null, 'ar');
        $data['footer_extra_links'] = collect($footer['extra_links'] ?? [])
            ->map(fn ($link) => [
                'label_en' => $link['label_en'] ?? ($link['label']['en'] ?? ''),
                'label_ar' => $link['label_ar'] ?? ($link['label']['ar'] ?? ''),
                'url' => $link['url'] ?? '',
            ])
            ->values()
            ->all();

        return $data;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<string, mixed>|null  $existingHero
     * @param  array<string, mixed>|null  $existingAbout
     * @param  array<string, mixed>|null  $existingFooter
     * @return array<string, mixed>
     */
    public static function nestForSave(
        array $data,
        ?array $existingHero = null,
        ?array $existingAbout = null,
        ?array $existingFooter = null,
    ): array {
        $existingHero = $existingHero ?? [];
        $existingAbout = $existingAbout ?? [];
        $existingFooter = $existingFooter ?? [];

        $data['hero_content'] = array_merge($existingHero, [
            'title' => [
                'en' => $data['hero_headline_en'] ?? '',
                'ar' => $data['hero_headline_ar'] ?? '',
            ],
            'subtitle' => [
                'en' => $data['hero_subheadline_en'] ?? '',
                'ar' => $data['hero_subheadline_ar'] ?? '',
            ],
            'cta_primary' => [
                'en' => $data['hero_cta_text_en'] ?? '',
                'ar' => $data['hero_cta_text_ar'] ?? '',
            ],
            'cta_primary_url' => $data['hero_cta_url'] ?? '#contact',
            'image' => $data['hero_background_image'] ?? null,
            'background_image' => $data['hero_background_image'] ?? null,
        ]);

        $data['about_content'] = array_merge($existingAbout, [
            'heading' => [
                'en' => $data['about_title_en'] ?? '',
                'ar' => $data['about_title_ar'] ?? '',
            ],
            'title' => [
                'en' => $data['about_title_en'] ?? '',
                'ar' => $data['about_title_ar'] ?? '',
            ],
            'description' => [
                'en' => $data['about_body_en'] ?? '',
                'ar' => $data['about_body_ar'] ?? '',
            ],
            'body' => [
                'en' => $data['about_body_en'] ?? '',
                'ar' => $data['about_body_ar'] ?? '',
            ],
            'image' => $data['about_image'] ?? null,
        ]);

        $data['stats_content'] = self::repeaterToStats($data['about_stats'] ?? []);

        $extraLinks = collect($data['footer_extra_links'] ?? [])
            ->filter(fn ($link) => ! empty($link['url'] ?? null))
            ->map(fn ($link) => [
                'label_en' => $link['label_en'] ?? '',
                'label_ar' => $link['label_ar'] ?? '',
                'url' => $link['url'] ?? '',
            ])
            ->values()
            ->all();

        $data['footer_content'] = array_merge($existingFooter, [
            'copyright' => [
                'en' => $data['footer_copyright_en'] ?? '',
                'ar' => $data['footer_copyright_ar'] ?? '',
            ],
            'extra_links' => $extraLinks,
        ]);

        return self::stripVirtualFields($data);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public static function stripVirtualFields(array $data): array
    {
        foreach (array_keys($data) as $key) {
            if (str_starts_with($key, 'hero_') && $key !== 'hero_content') {
                unset($data[$key]);
            }
            if (str_starts_with($key, 'about_') && ! in_array($key, ['about_content'], true)) {
                unset($data[$key]);
            }
            if (str_starts_with($key, 'footer_') && $key !== 'footer_content') {
                unset($data[$key]);
            }
        }

        return $data;
    }

    /**
     * @param  array<string, mixed>  $block
     */
    private static function localized(array $block, string $primary, ?string $fallback, string $locale): string
    {
        if (isset($block[$primary]) && is_array($block[$primary])) {
            return (string) ($block[$primary][$locale] ?? '');
        }

        if ($fallback && isset($block[$fallback]) && is_array($block[$fallback])) {
            return (string) ($block[$fallback][$locale] ?? '');
        }

        $flatKey = "{$primary}_{$locale}";
        if (isset($block[$flatKey])) {
            return (string) $block[$flatKey];
        }

        return '';
    }

    /**
     * @param  array<int, array<string, mixed>>  $stats
     * @return array<int, array<string, mixed>>
     */
    private static function statsToRepeater(array $stats): array
    {
        return collect($stats)->map(function ($stat) {
            $label = $stat['label'] ?? [];

            return [
                'value' => $stat['value'] ?? '',
                'label_en' => is_array($label) ? ($label['en'] ?? '') : '',
                'label_ar' => is_array($label) ? ($label['ar'] ?? '') : '',
                'icon' => $stat['icon'] ?? 'CheckCircle2',
            ];
        })->values()->all();
    }

    /**
     * @param  array<int, array<string, mixed>>  $items
     * @return array<int, array<string, mixed>>
     */
    private static function repeaterToStats(array $items): array
    {
        return collect($items)
            ->filter(fn ($item) => ($item['value'] ?? '') !== '' || ($item['label_en'] ?? '') !== '')
            ->map(fn ($item) => [
                'value' => $item['value'] ?? '',
                'label' => [
                    'en' => $item['label_en'] ?? '',
                    'ar' => $item['label_ar'] ?? '',
                ],
                'icon' => $item['icon'] ?? 'CheckCircle2',
            ])
            ->values()
            ->all();
    }
}
