import React from 'react';
import { Link } from '@inertiajs/react';
import { AlertTriangle } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { useSettings } from '@/hooks/use-settings';

export default function Terms() {
    const settings = useSettings();
    const supportEmail = settings.support_desk_email || settings.contact_email || 'support@cortexmedical.app';

    return (
        <LegalPageLayout
            title="Terms & Conditions"
            description={`Rules, licensing terms, and candidate honor code governing use of ${settings.app_name}.`}
            currentPath="/terms"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50/70 p-4 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <p className="text-xs leading-relaxed sm:text-sm">
                        {settings.medical_disclaimer}
                    </p>
                </div>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">1. Acceptance of Terms</h2>
                    <p>
                        By accessing, registering for, or using {settings.app_name} through our website or mobile applications, you agree to be bound by these Terms &amp; Conditions and our{' '}
                        <Link href="/privacy-policy" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Privacy Policy
                        </Link>
                        . If you do not agree, please discontinue use of the platform.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">2. Accounts &amp; Candidate Security</h2>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li>You must provide accurate information when creating an account and keep your credentials confidential.</li>
                        <li>Each account is strictly for individual personal study and may not be shared, resold, or transferred.</li>
                        <li>You are responsible for all activity occurring under your account. Notify us immediately if you suspect unauthorized access.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">3. Educational License &amp; Acceptable Use</h2>
                    <p>
                        We grant you a limited, non-exclusive, non-transferable, revocable license to access our question bank, flashcards, clinical scenarios, and analytics strictly for personal medical exam preparation. You agree not to:
                    </p>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li>Scrape, copy, redistribute, sell, or publicly post proprietary questions, rationales, images, or mock tests.</li>
                        <li>Reverse engineer, disrupt, or attempt to bypass authentication, rate limits, or security controls.</li>
                        <li>Upload harmful code, spam, or unlawful content through notes or support forms.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">4. Intellectual Property</h2>
                    <p>
                        All platform software, UI design, branding, clinical vignettes, explanations, CSQ stations, flashcard decks curated by our team, and readiness algorithms are the intellectual property of {settings.app_name} and its licensors.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">5. Subscriptions, Payments &amp; Refunds</h2>
                    <p>
                        Certain features may require a paid subscription or credit pack. Prices, renewal terms, and billing cycles are displayed at checkout. Refunds and cancellations are governed by our{' '}
                        <Link href="/refund-policy" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Refund &amp; Cancellation Policy
                        </Link>
                        .
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">6. No Guarantee of Exam Outcomes</h2>
                    <p>
                        Readiness scores, percentiles, and rank predictions are statistical estimates intended solely to guide your study strategy. We do not guarantee specific exam scores, passing results, rankings, or medical licensure.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">7. Limitation of Liability</h2>
                    <p>
                        To the maximum extent permitted by law, {settings.app_name} is provided &ldquo;as is&rdquo; without warranties of any kind. We are not liable for indirect, incidental, consequential, or clinical damages arising from your use of the platform or reliance on educational materials.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">8. Termination &amp; Updates</h2>
                    <p>
                        We reserve the right to suspend or terminate accounts that violate these Terms or our honor code. We may update these Terms periodically to reflect platform improvements, exam blueprint updates, or legal requirements. Continued use after changes constitutes acceptance.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">9. Contact</h2>
                    <p>
                        Questions regarding these Terms may be directed to{' '}
                        <a href={`mailto:${supportEmail}`} className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            {supportEmail}
                        </a>
                        .
                    </p>
                </section>
            </div>
        </LegalPageLayout>
    );
}
