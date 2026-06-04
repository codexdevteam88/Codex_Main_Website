<?php



namespace App\Mail;



use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;

use Illuminate\Mail\Mailables\Content;

use Illuminate\Mail\Mailables\Envelope;

use Illuminate\Queue\SerializesModels;



/**

 * Mailable for contact form submissions sent to sales team.

 */

class ContactFormMail extends Mailable implements ShouldQueue

{

    use Queueable, SerializesModels;



    public function __construct(

        public string $senderName,

        public string $senderEmail,

        public ?string $senderPhone,

        public ?string $companyName,

        public ?string $serviceInterest,

        public ?string $budgetRange,

        public string $bodyMessage,

    ) {}



    public function envelope(): Envelope

    {

        $subject = $this->serviceInterest

            ? "Contact: {$this->serviceInterest}"

            : "New Contact from {$this->senderName}";



        return new Envelope(

            subject: $subject,

            replyTo: [$this->senderEmail],

        );

    }



    public function content(): Content

    {

        return new Content(

            markdown: 'emails.contact',

            with: [

                'senderName' => $this->senderName,

                'senderEmail' => $this->senderEmail,

                'senderPhone' => $this->senderPhone,

                'companyName' => $this->companyName,

                'serviceInterest' => $this->serviceInterest,

                'budgetRange' => $this->budgetRange,

                'bodyMessage' => $this->bodyMessage,

            ],

        );

    }

}


