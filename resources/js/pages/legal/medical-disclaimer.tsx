import React from 'react';
import { Link } from '@inertiajs/react';
import { AlertTriangle, Stethoscope } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { useSettings } from '@/hooks/use-settings';

export default function MedicalDisclaimer() {
    const settings = useSettings();
    const supportEmail = settings.support_desk_email || settings.contact_email || 'support@cortexmedical.app';

    return (
        <LegalPageLayout
            title="Medical Disclaimer"
            description="Important academic and clinical-use notice for all doctors, interns, and medical students."
            badge="Clinical Notice"
            currentPath="/medical-disclaimer"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3 rounded-2xl border border-rose-300/80 bg-rose-50/70 p-4 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-100">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                    <div className="space-y-1">
                        <p className="font-bold">For Educational Exam Preparation Only</p>
                        <p className="text-xs leading-relaxed sm:text-sm">
                            {settings.app_name} is strictly an academic study platform for postgraduate medical entrance exams (MECEE-PG, INI-CET, NEET-PG, USMLE). It does NOT provide medical advice, clinical diagnosis, or patient treatment recommendations.
                        </p>
                    </div>
                </div>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">1. Not for Real Patient Care</h2>
                    <p>
                        All MCQs, clinical vignettes, patient vitals, laboratory values, ECGs, imaging findings, CSQ stations, flashcards, and AI-generated tutor responses are simulated learning aids. Never use content from this platform to diagnose, prescribe, or manage real patients. Always consult current peer-reviewed guidelines, approved drug formularies, and senior attending physicians.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">2. Evolving Medical Guidelines</h2>
                    <p>
                        Medical science and national council exam blueprints evolve continuously. While our editorial team works to keep explanations accurate and aligned with standard textbooks (e.g., Harrison&apos;s, Robbins, Bailey &amp; Love, First Aid), differences may exist between exam-specific answer keys and updated clinical protocols.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">3. AI Tutor &amp; Simulated Explanations</h2>
                    <p>
                        Interactive AI explanations are provided to accelerate conceptual revision. Automated responses may occasionally be incomplete or simplified; always cross-verify critical pharmacology, dosing, or diagnostic criteria with authoritative primary medical sources.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">4. Reporting Errata</h2>
                    <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4">
                        <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7369] dark:text-teal-400" />
                        <p className="text-xs leading-relaxed sm:text-sm">
                            Found a typo, outdated guideline, or ambiguous rationale? Report it anytime through our{' '}
                            <Link href="/contact" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                                Contact Us
                            </Link>{' '}
                            page (choose &ldquo;Clinical Question Query&rdquo;) or email{' '}
                            <a href={`mailto:${supportEmail}`} className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                                {supportEmail}
                            </a>
                            .
                        </p>
                    </div>
                </section>
            </div>
        </LegalPageLayout>
    );
}
