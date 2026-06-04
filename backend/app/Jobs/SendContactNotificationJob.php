<?php

namespace App\Jobs;

use App\Mail\ContactFormMail;
use App\Models\SiteSetting;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

/**
 * Queued contact form notification: email to sales and optional Slack webhook.
 */
class SendContactNotificationJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(
        public string $senderName,
        public string $senderEmail,
        public ?string $senderPhone,
        public ?string $companyName,
        public ?string $serviceInterest,
        public ?string $budgetRange,
        public string $bodyMessage,
        public ?string $recipientEmail = null,
    ) {}

    public function handle(): void
    {
        $settings = SiteSetting::instance();
        $recipient = $this->recipientEmail
            ?? $settings->email
            ?? config('mail.contact_to', 'sales@codexdevteam.com');

        Mail::to($recipient)->send(new ContactFormMail(
            senderName: $this->senderName,
            senderEmail: $this->senderEmail,
            senderPhone: $this->senderPhone,
            companyName: $this->companyName,
            serviceInterest: $this->serviceInterest,
            budgetRange: $this->budgetRange,
            bodyMessage: $this->bodyMessage,
        ));

        $webhookUrl = $settings->slack_webhook_url ?: config('services.slack.webhook_url');

        if (filled($webhookUrl)) {
            $this->sendSlackNotification($webhookUrl);
        }
    }

    private function sendSlackNotification(string $webhookUrl): void
    {
        $lines = [
            '*New contact form submission*',
            "Name: {$this->senderName}",
            "Email: {$this->senderEmail}",
        ];

        if ($this->senderPhone) {
            $lines[] = "Phone: {$this->senderPhone}";
        }
        if ($this->companyName) {
            $lines[] = "Company: {$this->companyName}";
        }
        if ($this->serviceInterest) {
            $lines[] = "Service: {$this->serviceInterest}";
        }
        if ($this->budgetRange) {
            $lines[] = "Budget: {$this->budgetRange}";
        }

        $lines[] = 'Message: '.$this->bodyMessage;

        try {
            $response = Http::timeout(10)->post($webhookUrl, [
                'text' => implode("\n", $lines),
            ]);

            if (! $response->successful()) {
                Log::warning('Slack contact notification failed', [
                    'status' => $response->status(),
                ]);
            }
        } catch (\Throwable $exception) {
            Log::error('Slack contact notification error', [
                'message' => $exception->getMessage(),
            ]);
        }
    }
}
