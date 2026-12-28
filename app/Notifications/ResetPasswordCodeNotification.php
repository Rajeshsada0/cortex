<?php

namespace App\Notifications;

use App\Models\PasswordResetCode;
use App\Models\SystemSetting;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ResetPasswordCodeNotification extends Notification
{
    public function __construct(
        public readonly string $code,
        public readonly int $expiresInMinutes = PasswordResetCode::EXPIRES_IN_MINUTES,
    ) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $appName = 'MedRank';
        try {
            $appName = trim((string) SystemSetting::get('app_name', 'MedRank')) ?: 'MedRank';
        } catch (\Throwable) {
            // Fallback cleanly if settings table is unavailable
        }

        $name = isset($notifiable->name) && trim((string) $notifiable->name) !== ''
            ? trim((string) $notifiable->name)
            : 'Doctor';

        return (new MailMessage)
            ->subject("Your {$appName} Password Reset Code: {$this->code}")
            ->greeting("Hello {$name},")
            ->line("We received a request to reset the password for your {$appName} account from the mobile app.")
            ->line('Enter the 6-digit verification code below to reset your password:')
            ->line("**{$this->code}**")
            ->line("This verification code will expire in {$this->expiresInMinutes} minutes and can only be used once.")
            ->line('If you did not request a password reset, you can safely ignore this email—your account remains secure.')
            ->salutation("Regards,\n{$appName} Team");
    }
}
