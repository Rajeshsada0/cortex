<?php

use App\Models\SystemSetting;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Update default Cortex Med system settings rows to MedRank branding.
     */
    public function up(): void
    {
        if (! Schema::hasTable('system_settings')) {
            return;
        }

        $replacements = [
            'app_name' => ['old' => ['CORTEX MED', 'Cortex Med', 'Cortex Medical', 'Laravel'], 'new' => 'MedRank'],
            'site_logo' => ['old' => ['/images/cortex-logo.png'], 'new' => '/images/medrank-logo.png'],
            'site_favicon' => ['old' => ['/favicon.ico', ''], 'new' => '/favicon.ico'],
            'seo_og_image' => ['old' => ['/images/cortex-logo.png'], 'new' => '/images/medrank-icon.png'],
            'footer_text' => [
                'old' => ['© 2026 Cortex Med. High-Stakes Doctor Entrance Simulation Engine.'],
                'new' => '© 2026 MedRank. High-Stakes Doctor Entrance Simulation Engine.',
            ],
            'seo_meta_title' => [
                'old' => ['Cortex Medical — Postgraduate Doctor Entrance Preparation (MECEE-PG • INI-CET • USMLE)'],
                'new' => 'MedRank — Postgraduate Doctor Entrance Preparation (MECEE-PG • INI-CET • USMLE)',
            ],
            'contact_email' => ['old' => ['support@cortexmed.com'], 'new' => 'support@medrank.app'],
            'support_desk_email' => ['old' => ['support@cortexmedical.app'], 'new' => 'support@medrank.app'],
            'referral_promo_code' => ['old' => ['DR_CORTEX'], 'new' => 'MEDRANK'],
        ];

        foreach ($replacements as $key => $map) {
            $existing = DB::table('system_settings')->where('key', $key)->value('value');
            if ($existing === null) {
                continue;
            }
            if (in_array(trim((string) $existing), $map['old'], true)) {
                DB::table('system_settings')
                    ->where('key', $key)
                    ->update(['value' => $map['new'], 'updated_at' => now()]);
            }
        }

        SystemSetting::clearCache();
    }

    public function down(): void
    {
        // Keep MedRank branding on rollback to avoid reverting live branding unintentionally.
    }
};
