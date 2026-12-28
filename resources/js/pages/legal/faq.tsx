import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';

const FAQ_ITEMS = [
    {
        q: 'Which medical entrance exams are supported?',
        a: 'You can switch anytime between Nepal MECEE-PG, India INI-CET, India NEET-PG, USA USMLE Step 1, USA USMLE Step 2 CK, and the Combined Global Track. Scoring and negative-marking rules adapt automatically.',
    },
    {
        q: 'How does the exam countdown date sync across devices?',
        a: 'When you set your target exam date from the dashboard or profile settings, it is saved to your account on our server and cached locally so the countdown stays synced across web and mobile.',
    },
    {
        q: 'How are Readiness Score and percentiles calculated?',
        a: 'Readiness combines your recent accuracy, curriculum coverage across the 19 subjects, mock exam performance, and spaced-repetition card clearance. Estimates are educational benchmarks, not exam score guarantees.',
    },
    {
        q: 'How do Flashcards and Spaced Repetition work?',
        a: 'Cards follow an SM-2 inspired scheduling algorithm. After revealing an answer, rating your confidence schedules the card sooner for tough items and further out for mastered items.',
    },
    {
        q: 'Can I switch between Grid view and List view for subjects?',
        a: 'Yes. On the By Subject directory, use the Grid/List toggle in the toolbar to browse either compact visual cards (with a quick Topics sheet) or full-width expandable topic lists.',
    },
    {
        q: 'How do I report a question error or request account deletion?',
        a: 'Visit the Contact Us page to submit a Clinical Question Query, technical issue, billing inquiry, or privacy/data deletion request. Our team responds within 24 hours.',
    },
];

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <LegalPageLayout
            title="FAQ & Help Center"
            description="Quick answers to common questions about exams, progress tracking, billing, and privacy."
            badge="Help Center"
            lastUpdated=""
            currentPath="/faq"
        >
            <div className="space-y-6">
                <div className="divide-y divide-border rounded-2xl border border-border">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div key={item.q}>
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40"
                                >
                                    <span className="text-sm font-bold text-foreground">{item.q}</span>
                                    <ChevronDown
                                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                                            isOpen ? 'rotate-180 text-[#0D7369] dark:text-teal-400' : ''
                                        }`}
                                    />
                                </button>
                                {isOpen && (
                                    <div className="px-5 pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="rounded-2xl border border-border bg-[#F4F8FB] p-5 text-center dark:bg-muted/40">
                    <p className="text-sm font-bold text-foreground">Still have a question?</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Our support team is happy to help with technical issues, clinical errata, or account inquiries.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-3 inline-flex items-center rounded-xl bg-[#0B2545] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#123561] dark:bg-teal-500 dark:text-slate-950"
                    >
                        Contact Support
                    </Link>
                </div>
            </div>
        </LegalPageLayout>
    );
}
