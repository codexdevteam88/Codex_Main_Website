<?php

namespace App\Support;

/**
 * Estimates reading time in minutes from HTML or plain text content.
 */
class PostReadingTime
{
    public static function estimate(?string $contentEn, ?string $contentAr = null): int
    {
        $text = strip_tags((string) $contentEn).' '.strip_tags((string) $contentAr);
        $wordCount = str_word_count($text);

        return max(1, (int) ceil($wordCount / 200));
    }
}
