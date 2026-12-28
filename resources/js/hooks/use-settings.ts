import { usePage } from '@inertiajs/react';

export interface SystemSettings {
    app_name: string;
    app_version: string;
    app_tagline: string;
    site_logo: string;
    site_favicon: string;
    footer_text: string;
    contact_email?: string;
    support_desk_phone?: string;
    support_desk_email?: string;
    support_desk_whatsapp?: string;
    support_desk_hours?: string;
    referral_bonus_text?: string;
    referral_promo_code?: string;
    medical_disclaimer?: string;
    terms_of_service?: string;
    seo_meta_title: string;
    seo_meta_description: string;
    seo_meta_keywords: string;
    seo_og_image: string;
    social_facebook?: string;
    social_twitter?: string;
    social_instagram?: string;
    social_youtube?: string;
    social_linkedin?: string;
    social_telegram?: string;
}

export const DEFAULT_SETTINGS: SystemSettings = {
    app_name: 'MedRank',
    app_version: 'v4.2',
    app_tagline: 'Medical Exam Prep & Ranking',
    site_logo: '/images/medrank-logo.png',
    site_favicon: '/favicon.ico',
    footer_text: '© 2026 MedRank. High-Stakes Doctor Entrance Simulation Engine.',
    contact_email: 'support@medrank.app',
    support_desk_phone: '+1 (800) 267-8391',
    support_desk_email: 'support@medrank.app',
    support_desk_whatsapp: '+977 9800000000',
    support_desk_hours: '24/7 Clinical Advisory & Examination Platform Helpdesk',
    referral_bonus_text: 'Refer a Fellow Med Student. Both get 1 month of MedRank AI Quick Calibration free when they join.',
    referral_promo_code: 'MEDRANK',
    medical_disclaimer: 'MEDICAL DISCLAIMER: MedRank is an academic prep tool engineered strictly for exam preparation (USMLE, INI-CET, MECEE). Rationales, case vignettes, and mock items do NOT constitute diagnostic or treatment guidelines for real patient care.',
    terms_of_service: 'By downloading, accessing, or registering on MedRank, you agree to comply with and be bound by these Terms of Service. Content is curated to test foundational and clinical knowledge under standardized examination frameworks.',
    seo_meta_title: 'MedRank — Postgraduate Doctor Entrance Preparation (MECEE-PG • INI-CET • USMLE)',
    seo_meta_description: 'High-Stakes Postgraduate Doctor Entrance Simulation Engine. Prepare for Nepal MECEE-PG, NMCLE, India INI-CET, and USMLE with clinical vignettes, negative marking, and spaced repetition.',
    seo_meta_keywords: 'MedRank, MBBS, NMCLE, MECEE-PG, INI-CET, USMLE, Medical Entrance Exam, Clinical Scenario Questions, CSQ, Medical PG Preparation',
    seo_og_image: '/images/medrank-icon.png',
    social_facebook: 'https://facebook.com/medrank',
    social_twitter: 'https://twitter.com/medrank',
    social_instagram: 'https://instagram.com/medrank',
    social_youtube: 'https://youtube.com/@medrank',
    social_linkedin: 'https://linkedin.com/company/medrank',
    social_telegram: 'https://t.me/medrank',
};

export function useSettings(): SystemSettings {
    const { settings } = usePage<{ settings?: Partial<SystemSettings> }>().props;
    return {
        ...DEFAULT_SETTINGS,
        ...(settings || {}),
    };
}
