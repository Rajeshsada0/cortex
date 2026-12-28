import React from 'react';
import { Link } from '@inertiajs/react';
import { Cookie } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { useSettings } from '@/hooks/use-settings';

export default function CookiePolicy() {
    const settings = useSettings();

    return (
        <LegalPageLayout
            title="Cookie Policy"
            description={`How ${settings.app_name} uses cookies and local storage to keep your sessions secure and preferences saved.`}
            badge="Privacy & Storage"
            currentPath="/cookie-policy"
        >
            <div className="space-y-8 text-sm leading-relaxed text-muted-foreground">
                <div className="flex items-start gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4 text-[#0B2545] dark:border-teal-900/70 dark:bg-teal-950/40 dark:text-teal-100">
                    <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7369] dark:text-teal-400" />
                    <p className="text-xs leading-relaxed sm:text-sm">
                        Cookies and browser local storage help us keep you signed in, remember your light/dark theme and Grid/List view preferences, and load your medical question bank quickly.
                    </p>
                </div>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">1. Types of Cookies We Use</h2>
                    <div className="overflow-x-auto rounded-xl border border-border">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-muted/60 text-foreground">
                                <tr>
                                    <th className="px-4 py-3 font-bold">Category</th>
                                    <th className="px-4 py-3 font-bold">Purpose</th>
                                    <th className="px-4 py-3 font-bold">Required?</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-foreground">Essential</td>
                                    <td className="px-4 py-3">Authentication session cookies, CSRF security protection, and active test session continuity.</td>
                                    <td className="px-4 py-3 text-[#0D7369] font-semibold dark:text-teal-400">Always Active</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-foreground">Preferences</td>
                                    <td className="px-4 py-3">Theme mode (light/dark), sidebar state, active exam pathway cache, and Grid/List layout preference.</td>
                                    <td className="px-4 py-3">Optional</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-semibold text-foreground">Performance</td>
                                    <td className="px-4 py-3">Temporary caching of subject lists and flashcards to reduce loading delays on slower connections.</td>
                                    <td className="px-4 py-3">Optional</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">2. Managing Cookies</h2>
                    <p>
                        You can clear or block cookies in your browser settings at any time. Please note that disabling essential cookies may prevent you from staying logged in or completing timed mock exams.
                    </p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-lg font-bold text-foreground">3. Related Policies</h2>
                    <p>
                        Learn more in our{' '}
                        <Link href="/privacy-policy" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Privacy Policy
                        </Link>{' '}
                        and{' '}
                        <Link href="/terms" className="font-semibold text-[#0D7369] underline dark:text-teal-400">
                            Terms &amp; Conditions
                        </Link>
                        .
                    </p>
                </section>
            </div>
        </LegalPageLayout>
    );
}
