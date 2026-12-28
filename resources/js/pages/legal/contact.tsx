import React, { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { Mail, PhoneCall, MessageCircle, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { LegalPageLayout } from '@/components/cortex/legal-page-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSettings } from '@/hooks/use-settings';

export default function Contact() {
    const { auth } = usePage().props as any;
    const settings = useSettings();

    const supportEmail = settings.support_desk_email || settings.contact_email || 'support@cortexmedical.app';
    const supportPhone = settings.support_desk_phone || '+1 (800) 267-8391';
    const supportWhatsApp = settings.support_desk_whatsapp || '+977 9800000000';
    const supportHours = settings.support_desk_hours || '24/7 Clinical Advisory & Technical Support';

    const [name, setName] = useState(auth?.user?.name || '');
    const [email, setEmail] = useState(auth?.user?.email || '');
    const [category, setCategory] = useState('Clinical Question Query');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!name.trim() || !email.trim() || !message.trim()) {
            setError('Please fill in your name, email address, and message.');
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch('/api/v1/support/inquiries', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                body: JSON.stringify({ name, email, category, message }),
            });
            if (res.ok) {
                setSubmitted(true);
                setMessage('');
            } else {
                const err = await res.json().catch(() => ({}));
                setError(err.message || 'Could not send your message. Please try again.');
            }
        } catch {
            setError('Network error. Please try emailing us directly.');
        } finally {
            setSubmitting(false);
        }
    };

    const cleanWa = supportWhatsApp.replace(/[^+\d]/g, '').replace('+', '');
    const waUrl = supportWhatsApp.startsWith('http') ? supportWhatsApp : `https://wa.me/${cleanWa}`;

    return (
        <LegalPageLayout
            title="Contact Us"
            description="Reach our academic advisory and technical support team for errata, billing, or account assistance."
            badge="Support Helpdesk"
            lastUpdated=""
            currentPath="/contact"
        >
            <div className="space-y-8">
                {/* Support Channels */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <a
                        href={`mailto:${supportEmail}`}
                        className="rounded-2xl border border-border bg-[#F4F8FB] p-4 transition-colors hover:border-[#0D7369] dark:bg-muted/40"
                    >
                        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F8F6] text-[#0D7369] dark:bg-teal-950/70 dark:text-teal-400">
                            <Mail className="h-4 w-4" />
                        </div>
                        <div className="text-xs font-bold text-foreground">Email Support</div>
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">{supportEmail}</div>
                    </a>

                    <a
                        href={`tel:${supportPhone.replace(/[^+\d]/g, '')}`}
                        className="rounded-2xl border border-border bg-[#F4F8FB] p-4 transition-colors hover:border-[#0D7369] dark:bg-muted/40"
                    >
                        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6F8F6] text-[#0D7369] dark:bg-teal-950/70 dark:text-teal-400">
                            <PhoneCall className="h-4 w-4" />
                        </div>
                        <div className="text-xs font-bold text-foreground">Direct Phone</div>
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">{supportPhone}</div>
                    </a>

                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-2xl border border-border bg-[#F4F8FB] p-4 transition-colors hover:border-emerald-500 dark:bg-muted/40"
                    >
                        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400">
                            <MessageCircle className="h-4 w-4" />
                        </div>
                        <div className="text-xs font-bold text-foreground">WhatsApp</div>
                        <div className="mt-0.5 truncate text-xs text-muted-foreground">{supportWhatsApp}</div>
                    </a>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
                    <Clock className="h-4 w-4 text-[#0D7369] dark:text-teal-400" />
                    <span><strong className="text-foreground">Support Hours:</strong> {supportHours}</span>
                </div>

                {/* Inquiry Form */}
                {submitted ? (
                    <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 text-center dark:border-teal-900 dark:bg-teal-950/40">
                        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-[#0D7369] dark:text-teal-400" />
                        <h3 className="text-lg font-bold text-foreground">Message Received!</h3>
                        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                            Thank you for contacting {settings.app_name}. Our support team will get back to you within 24 hours.
                        </p>
                        <Button
                            onClick={() => setSubmitted(false)}
                            variant="outline"
                            size="sm"
                            className="mt-4 rounded-xl"
                        >
                            Send Another Inquiry
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <h2 className="text-lg font-bold text-foreground">Send Us a Message</h2>

                        {error && (
                            <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <Label htmlFor="name" className="text-xs font-semibold">Full Name</Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Dr. Full Name"
                                    className="rounded-xl"
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="email" className="text-xs font-semibold">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="rounded-xl"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="category" className="text-xs font-semibold">Topic</Label>
                            <select
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <option value="Clinical Question Query">Clinical Question Query (Errata / Vignette)</option>
                                <option value="Technical Support">Technical Support &amp; App Issues</option>
                                <option value="Course & Pathway Help">Course &amp; Exam Pathway Configuration</option>
                                <option value="Billing & License">Billing, Subscription &amp; License</option>
                                <option value="General Feedback">General Feedback &amp; Feature Ideas</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="message" className="text-xs font-semibold">Message</Label>
                            <Textarea
                                id="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Describe your question, issue, or feedback..."
                                className="min-h-[130px] rounded-xl"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={submitting}
                            className="h-11 rounded-xl bg-[#0B2545] px-6 text-xs font-bold text-white hover:bg-[#123561] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                        >
                            {submitting ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Send className="mr-2 h-4 w-4" />
                            )}
                            Submit Inquiry
                        </Button>
                    </form>
                )}
            </div>
        </LegalPageLayout>
    );
}
