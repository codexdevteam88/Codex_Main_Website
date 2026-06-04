<?php



namespace App\Models;



use Illuminate\Database\Eloquent\Model;



/**

 * Stored contact form submission when enabled in site settings.

 */

class ContactMessage extends Model

{

    protected $fillable = [

        'name',

        'email',

        'phone',

        'company_name',

        'service_interest',

        'budget_range',

        'message',

        'ip_address',

        'user_agent',

        'read_at',

        'status',

    ];

    public const STATUS_NEW = 'new';

    public const STATUS_READ = 'read';

    public const STATUS_REPLIED = 'replied';

    protected function casts(): array
    {
        return [
            'read_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (ContactMessage $message): void {
            if (empty($message->status)) {
                $message->status = self::STATUS_NEW;
            }
        });
    }

}


