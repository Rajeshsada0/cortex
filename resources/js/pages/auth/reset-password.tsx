import { Form, Head } from '@inertiajs/react';
import { ArrowLeft, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { update } from '@/routes/password';

type Props = {
    token: string;
    email?: string | null;
    passwordRules: string;
};

export default function ResetPassword({ token, email, passwordRules }: Props) {
    const initialEmail = email ?? '';
    const hasPrefilledEmail = initialEmail.trim().length > 0;
    const isStrongRules = Boolean(
        passwordRules && /minlength:\s*12/i.test(passwordRules),
    );

    return (
        <>
            <Head title="Reset Password — MedRank" />

            <Form
                {...update.form()}
                transform={(data) => ({
                    ...data,
                    token,
                    email: (data.email as string) || initialEmail,
                })}
                resetOnSuccess={['password', 'password_confirmation']}
                className="flex flex-col gap-4"
            >
                {({ processing, errors }) => (
                    <div className="grid gap-4">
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
                                defaultValue={initialEmail}
                                placeholder="doctor@institution.org"
                                readOnly={hasPrefilledEmail}
                                className={`h-11 rounded-xl border border-sky-200/90 px-3.5 text-xs text-slate-900 transition-all dark:border-sky-200/90 dark:text-slate-900 ${
                                    hasPrefilledEmail
                                        ? 'bg-slate-100/80 dark:bg-slate-100/80'
                                        : 'bg-slate-50/80 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:bg-slate-50/80 dark:placeholder:text-slate-400'
                                }`}
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="password"
                                className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-900"
                            >
                                <Lock className="size-3.5 text-sky-600" />
                                <span>New Password</span>
                                <span className="font-bold text-rose-500">*</span>
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                autoComplete="new-password"
                                className="h-11 rounded-xl border border-sky-200/90 bg-slate-50/80 px-3.5 text-xs text-slate-900 placeholder:text-slate-400 transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-sky-200/90 dark:bg-slate-50/80 dark:text-slate-900 dark:placeholder:text-slate-400"
                                autoFocus
                                placeholder={
                                    isStrongRules
                                        ? 'Minimum 12 characters'
                                        : 'Minimum 8 characters'
                                }
                                passwordrules={passwordRules}
                            />
                            <InputError message={errors.password} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="password_confirmation"
                                className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-900"
                            >
                                <Lock className="size-3.5 text-sky-600" />
                                <span>Confirm New Password</span>
                                <span className="font-bold text-rose-500">*</span>
                            </Label>
                            <PasswordInput
                                id="password_confirmation"
                                name="password_confirmation"
                                required
                                autoComplete="new-password"
                                className="h-11 rounded-xl border border-sky-200/90 bg-slate-50/80 px-3.5 text-xs text-slate-900 placeholder:text-slate-400 transition-all focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100 dark:border-sky-200/90 dark:bg-slate-50/80 dark:text-slate-900 dark:placeholder:text-slate-400"
                                placeholder="Re-enter new password"
                                passwordrules={passwordRules}
                            />
                            <InputError message={errors.password_confirmation} />
                        </div>

                        <div className="flex items-start gap-2 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-[11px] text-slate-600">
                            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-sky-600" />
                            <span>
                                {isStrongRules
                                    ? 'Use at least 12 characters including uppercase, lowercase, a number, and a symbol. Resetting your password signs out active mobile app sessions.'
                                    : 'Use a strong password you do not use elsewhere. Resetting your password signs out active mobile app sessions.'}
                            </span>
                        </div>

                        <Button
                            type="submit"
                            className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284c7] via-[#0284c7] to-[#0ea5e9] text-xs font-bold text-white shadow-lg shadow-sky-500/25 transition-all hover:brightness-105 active:scale-[0.99]"
                            disabled={processing}
                            data-test="reset-password-button"
                        >
                            {processing ? (
                                <Spinner className="mr-1" />
                            ) : (
                                <KeyRound className="size-4" />
                            )}
                            <span>Reset Candidate Password</span>
                        </Button>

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
                )}
            </Form>
        </>
    );
}

ResetPassword.layout = {
    title: 'Reset Password',
    description: 'Create a new secure password for your candidate account',
};
