import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ShieldCheck,
    FileText,
    AlertTriangle,
    RotateCcw,
    Cookie,
    Headset,
    Info,
    HelpCircle,
    ArrowLeft,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { useSettings } from '@/hooks/use-settings';

export interface LegalNavItem {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

export const LEGAL_NAV_ITEMS: LegalNavItem[] = [
    { href: '/privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
    { href: '/terms', label: 'Terms & Conditions', icon: FileText },
    { href: '/medical-disclaimer', label: 'Medical Disclaimer', icon: AlertTriangle },
    { href: '/refund-policy', label: 'Refund Policy', icon: RotateCcw },
    { href: '/cookie-policy', label: 'Cookie Policy', icon: Cookie },
    { href: '/contact', label: 'Contact Us', icon: Headset },
    { href: '/about', label: 'About Us', icon: Info },
    { href: '/faq', label: 'FAQ & Help', icon: HelpCircle },
];

interface LegalPageLayoutProps {
    title: string;
    description: string;
    badge?: string;
    lastUpdated?: string;
    currentPath: string;
    children: React.ReactNode;
}

export function LegalPageLayout({
    title,
    description,
    badge = 'Legal & Trust Center',
    lastUpdated = 'December 28, 2026',
    currentPath,
    children,
}: LegalPageLayoutProps) {
    const { auth } = usePage().props as any;
    const settings = useSettings();

    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-teal-500/20">
            <Head title={`${title} — ${settings.app_name}`}>
                <meta name="description" content={description} />
            </Head>

            {/* Sticky Header */}
            <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-2">
                        <AppLogo />
                    </Link>

                    <nav className="hidden items-center gap-6 text-xs font-semibold md:flex">
                        <Link
                            href="/subjects"
                            className="text-muted-foreground transition-colors hover:text-teal-600 dark:hover:text-teal-400"
                        >
                            19 Subjects
                        </Link>
                        <Link
                            href="/about"
                            className="text-muted-foreground transition-colors hover:text-teal-600 dark:hover:text-teal-400"
                        >
                            About
                        </Link>
                        <Link
                            href="/faq"
                            className="text-muted-foreground transition-colors hover:text-teal-600 dark:hover:text-teal-400"
                        >
                            FAQ
                        </Link>
                        <Link
                            href="/contact"
                            className="text-muted-foreground transition-colors hover:text-teal-600 dark:hover:text-teal-400"
                        >
                            Contact
                        </Link>
                    </nav>

                    <div className="flex items-center gap-2.5">
                        <ThemeToggle />
                        {auth?.user ? (
                            <Link href={auth.user.is_admin ? '/admin' : '/dashboard'}>
                                <Button
                                    size="sm"
                                    className="h-9 rounded-xl bg-[#0B2545] px-4 text-xs font-bold text-white hover:bg-[#123561] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                                >
                                    {auth.user.is_admin ? 'Admin Console →' : 'Dashboard →'}
                                </Button>
                            </Link>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm" className="text-xs font-semibold">
                                        Log In
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button
                                        size="sm"
                                        className="h-9 rounded-xl bg-[#0D7369] px-4 text-xs font-bold text-white hover:bg-[#0B5D55]"
                                    >
                                        Get Started
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Header */}
            <section className="border-b border-border bg-gradient-to-br from-[#F4F8FB] via-background to-[#E6F8F6]/60 py-10 dark:from-[#071A33] dark:via-background dark:to-[#0B2545]/60">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-[#0D7369] dark:hover:text-teal-400"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Home
                    </Link>
                    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                        <div className="space-y-2">
                            <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0D7369] dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-300">
                                {badge}
                            </span>
                            <h1 className="text-3xl font-extrabold tracking-tight text-[#0B2545] dark:text-white sm:text-4xl">
                                {title}
                            </h1>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                                {description}
                            </p>
                        </div>
                        {lastUpdated && (
                            <div className="shrink-0 rounded-xl border border-border bg-card px-3.5 py-2 text-xs text-muted-foreground shadow-xs">
                                <span className="font-semibold text-foreground">Last updated:</span> {lastUpdated}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Main Content + Sidebar Navigation */}
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Sidebar */}
                    <aside className="lg:col-span-3">
                        <div className="sticky top-24 rounded-2xl border border-border bg-card p-3 shadow-xs">
                            <div className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                                Information &amp; Legal
                            </div>
                            <nav className="flex flex-col gap-1">
                                {LEGAL_NAV_ITEMS.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = currentPath === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                                                isActive
                                                    ? 'bg-[#E6F8F6] text-[#0D7369] dark:bg-teal-950/60 dark:text-teal-300'
                                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                            }`}
                                        >
                                            <Icon className="h-4 w-4 shrink-0" />
                                            <span>{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Content */}
                    <article className="lg:col-span-9">
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:p-10">
                            {children}
                        </div>
                    </article>
                </div>
            </main>

            {/* Shared Footer */}
            <footer className="mt-auto border-t border-border bg-card/80 py-10 text-xs text-muted-foreground">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                        <div className="col-span-2 space-y-3 md:col-span-1">
                            <div className="flex items-center gap-2.5 font-bold text-foreground">
                                <img
                                    src={settings.site_logo || '/images/cortex-logo.png'}
                                    alt={settings.app_name}
                                    className="size-6 object-contain"
                                />
                                <span>{settings.app_name}</span>
                            </div>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                                High-stakes postgraduate medical entrance preparation for MECEE-PG, INI-CET, NEET-PG, and USMLE candidates.
                            </p>
                        </div>

                        <div className="space-y-2.5">
                            <h4 className="font-bold text-foreground">Platform</h4>
                            <ul className="space-y-2">
                                <li><Link href="/subjects" className="hover:text-[#0D7369] dark:hover:text-teal-400">19 Subjects</Link></li>
                                <li><Link href="/flashcards" className="hover:text-[#0D7369] dark:hover:text-teal-400">Flashcards</Link></li>
                                <li><Link href="/play" className="hover:text-[#0D7369] dark:hover:text-teal-400">Clinical Games</Link></li>
                                <li><Link href="/about-medai" className="hover:text-[#0D7369] dark:hover:text-teal-400">About MedAI</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-2.5">
                            <h4 className="font-bold text-foreground">Support</h4>
                            <ul className="space-y-2">
                                <li><Link href="/about" className="hover:text-[#0D7369] dark:hover:text-teal-400">About Us</Link></li>
                                <li><Link href="/contact" className="hover:text-[#0D7369] dark:hover:text-teal-400">Contact Us</Link></li>
                                <li><Link href="/faq" className="hover:text-[#0D7369] dark:hover:text-teal-400">FAQ &amp; Help</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-2.5">
                            <h4 className="font-bold text-foreground">Legal</h4>
                            <ul className="space-y-2">
                                <li><Link href="/privacy-policy" className="hover:text-[#0D7369] dark:hover:text-teal-400">Privacy Policy</Link></li>
                                <li><Link href="/terms" className="hover:text-[#0D7369] dark:hover:text-teal-400">Terms &amp; Conditions</Link></li>
                                <li><Link href="/medical-disclaimer" className="hover:text-[#0D7369] dark:hover:text-teal-400">Medical Disclaimer</Link></li>
                                <li><Link href="/refund-policy" className="hover:text-[#0D7369] dark:hover:text-teal-400">Refund Policy</Link></li>
                                <li><Link href="/cookie-policy" className="hover:text-[#0D7369] dark:hover:text-teal-400">Cookie Policy</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
                        <span>{settings.footer_text}</span>
                        <span>Academic Preparation Tool — Not for Direct Patient Care</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
