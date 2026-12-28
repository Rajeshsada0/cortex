import React from 'react';
import { Link } from '@inertiajs/react';
import { RotateCcw } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { useSettings } from '@/hooks/use-settings';

export default function RefundPolicy() {
    const settings = useSettings();
    const supportEmail = settings.support_desk_email || settings.contact_email || 'support@cortexmedical.app';

    return (
        <LegalPageLayout
            title="Refund & Cancellation Policy"
            description="Clear, fair billing policies for subscriptions, mock test bundles, and AI credit packs."
            badge="Billing Policy"
            currentPath="/refund-policy"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4 text-[#0B2545] dark:border-teal-900/70 dark:bg-teal-950/40 dark:text-teal-100">
                    <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7369] dark:text-teal-400" />
                    <p className="text-xs leading-relaxed sm:text-sm">
                        We want you to prepare with confidence. If a billing issue occurs or a plan isn&apos;t right for you, review our eligibility rules below and reach out within the refund window.
                    </p>
                </div>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">1. Subscription Cancellation</h2>
                    <p>
                        You may cancel any recurring subscription at any time before your next renewal date. Upon cancellation, your access remains active through the end of the current paid billing cycle, and no further renewals will be charged.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">2. Refund Eligibility</h2>
                    <ul className="list-disc space-y-1.5 pl-5">
                        <li><strong className="text-foreground">7-Day First-Purchase Window:</strong> First-time paid subscribers may request a refund within 7 days of purchase if fewer than 100 questions or 1 grand mock exam have been consumed.</li>
                        <li><strong className="text-foreground">Duplicate or Accidental Charges:</strong> Verified duplicate charges or technical billing errors are eligible for a full refund.</li>
                        <li><strong className="text-foreground">Non-Refundable Items:</strong> Partially used renewal periods, promotional bundles marked final sale, and consumed AI credit packs are generally non-refundable unless required by local consumer law.</li>
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">3. How to Request a Refund</h2>
                    <p>
                        Submit a request via our{' '}
                        <Link href="/contact" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Contact Us
                        </Link>{' '}
                        page (select &ldquo;Billing, Subscription &amp; License&rdquo;) or email{' '}
                        <a href={`mailto:${supportEmail}`} className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            {supportEmail}
                        </a>{' '}
                        with your registered email address, payment date, and transaction reference ID.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">4. Processing Time</h2>
                    <p>
                        Approved refunds are reviewed within 2 business days and issued back to the original payment method. Depending on your bank or payment gateway (including card issuers and mobile wallets), funds typically reflect within 5&ndash;10 business days.
                    </p>
                </section>
            </div>
        </LegalPageLayout>
    );
}
