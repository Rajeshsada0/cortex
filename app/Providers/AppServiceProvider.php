<?php

namespace App\Providers;

use App\Models\SystemSetting;
use Carbon\CarbonImmutable;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        if ($this->app->isProduction() || str_starts_with((string) config('app.url'), 'https://')) {
            URL::forceScheme('https');
        }

        // Auto-ensure Grand Mock schema columns exist
        try {
            if (\Illuminate\Support\Facades\Schema::hasTable('questions') && ! \Illuminate\Support\Facades\Schema::hasColumn('questions', 'is_grand_mock')) {
                \Illuminate\Support\Facades\Schema::table('questions', function (\Illuminate\Database\Schema\Blueprint $table) {
                    if (! \Illuminate\Support\Facades\Schema::hasColumn('questions', 'is_grand_mock')) {
                        $table->boolean('is_grand_mock')->default(false)->after('is_high_yield');
                        $table->index('is_grand_mock', 'idx_questions_is_grand_mock');
                    }
                    if (! \Illuminate\Support\Facades\Schema::hasColumn('questions', 'mock_exam_name')) {
                        $table->string('mock_exam_name', 150)->nullable()->after('is_grand_mock');
                        $table->index('mock_exam_name', 'idx_questions_mock_exam_name');
                    }
                    if (! \Illuminate\Support\Facades\Schema::hasColumn('questions', 'scheduled_day')) {
                        $table->string('scheduled_day', 20)->nullable()->after('mock_exam_name');
                        $table->index('scheduled_day', 'idx_questions_scheduled_day');
                    }
                });
            }
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('Grand mock schema auto-ensure skipped: ' . $e->getMessage());
        }

        $this->configureDefaults();
        $this->configureNotifications();
    }

    /**
     * Configure branded transactional email notifications.
     */
    protected function configureNotifications(): void
    {
        ResetPassword::toMailUsing(function (object $notifiable, string $token): MailMessage {
            $appName = 'MedRank';
            try {
                $appName = trim((string) SystemSetting::get('app_name', 'MedRank')) ?: 'MedRank';
            } catch (\Throwable) {
                // Fallback if settings table is not yet available
            }

            $email = method_exists($notifiable, 'getEmailForPasswordReset')
                ? $notifiable->getEmailForPasswordReset()
                : ($notifiable->email ?? '');

            $resetUrl = url(route('password.reset', [
                'token' => $token,
                'email' => $email,
            ], false));

            $expireMinutes = (int) config('auth.passwords.'.config('auth.defaults.passwords').'.expire', 60);
            $name = isset($notifiable->name) && trim((string) $notifiable->name) !== ''
                ? trim((string) $notifiable->name)
                : 'Doctor';

            return (new MailMessage)
                ->subject("Reset Your {$appName} Password")
                ->greeting("Hello {$name},")
                ->line("You are receiving this email because we received a password reset request for your {$appName} account.")
                ->action('Reset Password', $resetUrl)
                ->line("This password reset link will expire in {$expireMinutes} minutes.")
                ->line('If you did not request a password reset, no further action is required.')
                ->salutation("Regards,\n{$appName} Team");
        });
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
