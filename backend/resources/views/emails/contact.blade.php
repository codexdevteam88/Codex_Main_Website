<x-mail::message>
# New Contact Form Submission

**Name:** {{ $senderName }}

**Email:** {{ $senderEmail }}

@if($senderPhone)
**Phone:** {{ $senderPhone }}
@endif

@if($companyName)
**Company:** {{ $companyName }}
@endif

@if($serviceInterest)
**Service Interest:** {{ $serviceInterest }}
@endif

@if($budgetRange)
**Budget Range:** {{ $budgetRange }}
@endif

---

**Message:**

{{ $bodyMessage }}

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
