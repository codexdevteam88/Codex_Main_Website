<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Jobs\SendContactNotificationJob;
use App\Models\ContactMessage;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;

/**
 * Public contact form API endpoint.
 */
class ContactController extends Controller
{
    public function store(ContactRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $siteSettings = SiteSetting::instance();

        $recipient = $siteSettings->email
            ?? config('mail.contact_to', 'sales@codexdevteam.com');

        SendContactNotificationJob::dispatch(
            senderName: $validated['name'],
            senderEmail: $validated['email'],
            senderPhone: $validated['phone'] ?? null,
            companyName: $validated['company_name'] ?? null,
            serviceInterest: $validated['service_interest'] ?? null,
            budgetRange: $validated['budget_range'] ?? null,
            bodyMessage: $validated['message'],
            recipientEmail: $recipient,
        );

        if ($siteSettings->store_contact_messages) {
            ContactMessage::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'company_name' => $validated['company_name'] ?? null,
                'service_interest' => $validated['service_interest'] ?? null,
                'budget_range' => $validated['budget_range'] ?? null,
                'message' => $validated['message'],
                'status' => ContactMessage::STATUS_NEW,
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);
        }

        return response()->json([
            'message' => 'Your message has been sent successfully. We will get back to you soon.',
        ], 201);
    }
}
