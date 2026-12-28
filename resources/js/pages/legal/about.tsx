import React from 'react';
import { Link } from '@inertiajs/react';
import { Target, Layers, Repeat, Stethoscope, ArrowRight } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { Button } from '@/components/ui/button';
import { useSettings } from '@/hooks/use-settings';

export default function About() {
    const settings = useSettings();

    const pillars = [
        {
            icon: Target,
            title: 'Multi-Exam Blueprints',
            text: 'Tailored scoring schemes and negative-marking simulations for Nepal MECEE-PG, India INI-CET, NEET-PG, and USMLE.',
        },
        {
            icon: Layers,
            title: '19-Subject Structured Q-Bank',
            text: 'Pre-clinical, para-clinical, and clinical disciplines organized with high-yield tags, PYQ vaults, and topic filters.',
        },
        {
            icon: Repeat,
            title: 'Spaced Repetition (SM-2)',
            text: 'Active-recall flashcards that reschedule reviews based on your confidence so high-yield facts stick until exam day.',
        },
        {
            icon: Stethoscope,
            title: 'Clinical Scenario Stations',
            text: 'Interactive case simulations featuring vitals, ECGs, labs, and linked timed sub-questions.',
        },
    ];

    return (
        <LegalPageLayout
            title="About Us"
            description={`Built for postgraduate doctors preparing for high-stakes medical entrance and licensing exams.`}
            badge="Our Mission"
            lastUpdated=""
            currentPath="/about"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <section className="space-y-3">
                    <h2 className="text-xl font-bold text-foreground">
                        Helping Doctors Study Smarter, Not Just Longer
                    </h2>
                    <p>
                        {settings.app_name} brings together clinical question practice, past-year exam vaults, spaced-repetition flashcards, interactive medical recall games, and predictive readiness analytics into one clean, focused platform across web and mobile.
                    </p>
                    <p>
                        Every study session tracks accuracy, pacing, and confidence so you know exactly which subjects are strengths, where guessing costs marks, and which topics deserve attention before your exam date.
                    </p>
                </section>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {pillars.map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                            <div
                                key={pillar.title}
                                className="rounded-2xl border border-border bg-[#F4F8FB] p-5 dark:bg-muted/40"
                            >
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F8F6] text-[#0D7369] dark:bg-teal-950/70 dark:text-teal-400">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="text-sm font-bold text-foreground">{pillar.title}</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{pillar.text}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal-200 bg-gradient-to-r from-[#E6F8F6] to-[#F4F8FB] p-6 dark:border-teal-900 dark:from-teal-950/50 dark:to-[#0B2545]/50 sm:flex-row sm:items-center">
                    <div>
                        <h3 className="text-base font-bold text-[#0B2545] dark:text-white">
                            Ready to start your exam prep?
                        </h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Explore the 19-subject curriculum or create your free candidate account.
                        </p>
                    </div>
                    <Link href="/register">
                        <Button className="rounded-xl bg-[#0D7369] px-5 text-xs font-bold text-white hover:bg-[#0B5D55]">
                            Get Started
                            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Button>
                    </Link>
                </div>
            </div>
        </LegalPageLayout>
    );
}
