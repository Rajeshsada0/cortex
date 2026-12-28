import React from 'react';
import { Link } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { useSettings } from '@/hooks/use-settings';

export default function PrivacyPolicy() {
    const settings = useSettings();
    const supportEmail = settings.support_desk_email || settings.contact_email || 'support@cortexmedical.app';

    return (
        <LegalPageLayout
            title="Privacy Policy"
            description={`How ${settings.app_name} collects, protects, and uses your personal data and medical exam preparation analytics.`}
            currentPath="/privacy-policy"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4 text-[#0B2545] dark:border-teal-900/70 dark:bg-teal-950/40 dark:text-teal-100">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7369] dark:text-teal-400" />
                    <p className="text-xs leading-relaxed sm:text-sm">
                        We respect your privacy. We do not sell your personal information, study records, or clinical notes to third-party data brokers. Your preparation data is used solely to power your learning experience and exam readiness insights.
                    </p>
                </div>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">1. Information We Collect</h2>
                    <p>When you use {settings.app_name} (web or mobile apps), we may collect:</p>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li><strong className="text-foreground">Account Information:</strong> Name, email address, encrypted password, optional profile avatar, institution, phone number, and medical council identifier.</li>
                        <li><strong className="text-foreground">Study &amp; Performance Data:</strong> Selected exam pathway (e.g., MECEE-PG, INI-CET, NEET-PG, USMLE), target exam date, daily study goals, MCQ attempts, response times, confidence tags, spaced-repetition review history, and custom flashcard decks.</li>
                        <li><strong className="text-foreground">Personal Study Content:</strong> Bookmarks, clinical notes, and support inquiries you submit.</li>
                        <li><strong className="text-foreground">Technical &amp; Device Data:</strong> Browser type, operating system, app version, IP address, and basic session logs required for authentication, security, and performance monitoring.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">2. How We Use Your Information</h2>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li>Authenticate your account and synchronize progress seamlessly across web and mobile devices.</li>
                        <li>Compute readiness scores, performance quadrants, study streaks, exam countdowns, and spaced-repetition intervals.</li>
                        <li>Power optional AI-assisted clinical explanations and study guidance.</li>
                        <li>Respond to technical support inquiries, errata reports, and billing requests.</li>
                        <li>Protect the platform from abuse, scraping, fraud, and unauthorized access.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">3. Cookies &amp; Local Storage</h2>
                    <p>
                        We use essential cookies and browser/device local storage to keep you signed in, remember your theme and view preferences (such as Grid or List view), and cache study data for faster load times. See our{' '}
                        <Link href="/cookie-policy" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Cookie Policy
                        </Link>{' '}
                        for full details.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">4. Data Sharing &amp; Service Providers</h2>
                    <p>
                        We share data only with trusted infrastructure providers needed to operate the service (such as cloud hosting, email delivery, error monitoring, and payment processors if you purchase a paid plan). Where optional ads are enabled on free mobile tiers, ad SDKs operate under their respective privacy policies. We may also disclose data if required by law.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">5. Data Security &amp; Retention</h2>
                    <p>
                        Passwords are hashed using strong cryptographic algorithms, network traffic is protected via HTTPS/TLS, and access controls restrict administrative data access. We retain your account data while your account remains active and delete or anonymize it upon verified deletion request, subject to legal obligations.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">6. Your Privacy Rights</h2>
                    <p>Depending on your jurisdiction, you may have the right to:</p>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li>Access, download, or update your account profile and preferences.</li>
                        <li>Request deletion of your account and associated personal data.</li>
                        <li>Withdraw consent for non-essential communications or optional cookies.</li>
                        <li>Contact us with privacy concerns or complaints.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">7. Children&apos;s Privacy</h2>
                    <p>
                        {settings.app_name} is designed for medical students, interns, and postgraduate doctors. We do not knowingly collect personal information from children under 16.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">8. Contact Us</h2>
                    <p>
                        For privacy requests, data exports, or account deletion, email{' '}
                        <a href={`mailto:${supportEmail}`} className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            {supportEmail}
                        </a>{' '}
                        or visit our{' '}
                        <Link href="/contact" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Contact Us
                        </Link>{' '}
                        page.
                    </p>
                </section>
            </div>
        </LegalPageLayout>
    );
}
