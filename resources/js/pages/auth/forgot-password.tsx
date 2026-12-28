import { Form, Head } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Mail,
    Send,
} from 'lucide-react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Forgot Password — MedRank" />

            {status && (
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                    <span className="leading-relaxed">{status}</span>
                </div>
            )}

            <div className="space-y-5">
                <Form {...email.form()} className="flex flex-col gap-4">
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-1.5">
                                <Label
                                    htmlFor="email"
                                    className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-900"
                                >
                                    <Mail className="size-3.5 text-sky-600" />
                                    <span>Medical Email Address</span>
                                    <span className="font-bold text-rose-500">*</span>
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoComplete="email"
                                    autoFocus
                                    placeholder="doctor@institution.org"
                                    className="h-11 rounded-xl border border-sky-200/90 bg-slate-50/80 px-3.5 text-xs text-slate-900 placeholder:text-slate-400 transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-sky-200/90 dark:bg-slate-50/80 dark:text-slate-900 dark:placeholder:text-slate-400"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <p className="text-[11px] leading-relaxed text-slate-500">
                                Enter the email address linked to your candidate account. We will send a secure link to reset your password. Check your spam or junk folder if it does not arrive within a minute.
                            </p>

                            <Button
                                type="submit"
                                className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0284c7] to-[#0ea5e9] text-xs font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
                                disabled={processing}
                                data-test="email-password-reset-link-button"
                            >
                                {processing ? (
                                    <Spinner className="mr-1" />
                                ) : (
                                    <Send className="size-4" />
                                )}
                                <span>Send Password Reset Link</span>
                            </Button>
                        </>
                    )}
                </Form>

                <div className="pt-2 text-center text-xs font-medium text-slate-600">
                    <TextLink
                        href={login()}
                        className="inline-flex items-center gap-1.5 font-bold text-sky-600 hover:text-sky-700 hover:underline"
                    >
                        <ArrowLeft className="size-3.5" />
                        <span>Back to Candidate Login</span>
                    </TextLink>
                </div>
            </div>
        </>
    );
}

ForgotPassword.layout = {
    title: 'Forgot Password',
    description: 'Enter your registered email to receive a password reset link',
};
