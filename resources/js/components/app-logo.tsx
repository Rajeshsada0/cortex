import { useSettings } from '@/hooks/use-settings';

export default function AppLogo() {
    const settings = useSettings();
    const appName = settings.app_name || 'MedRank';
    const isDefaultMedRank =
        !settings.site_logo ||
        settings.site_logo.includes('medrank-logo.png') ||
        settings.site_logo.includes('cortex-logo.png');

    if (isDefaultMedRank && appName.toLowerCase().includes('medrank')) {
        return (
            <div className="flex items-center gap-2.5">
                {/* Light mode: crisp official horizontal MedRank wordmark */}
                <img
                    src="/images/medrank-logo.png"
                    alt={appName}
                    className="h-7 w-auto object-contain dark:hidden"
                />
                {/* Dark mode: square MedRank icon + high-contrast wordmark */}
                <div className="hidden items-center gap-2.5 dark:flex">
                    <img
                        src="/images/medrank-icon.png"
                        alt={appName}
                        className="size-8 rounded-lg object-cover shadow-xs"
                    />
                    <span className="text-lg font-extrabold tracking-tight leading-none">
                        <span className="text-white">Med</span>
                        <span className="text-[#2EC4B6]">Rank</span>
                    </span>
                </div>
            </div>
        );
    }

    const version = settings.app_version || 'v4.2';
    const tagline = settings.app_tagline || 'Medical Exam Prep & Ranking';
    const logoSrc = settings.site_logo || '/images/medrank-icon.png';

    return (
        <>
            <div className="flex aspect-square size-9 items-center justify-center overflow-hidden rounded-xl border border-teal-500/20 bg-[#0B2545] shadow-xs">
                <img
                    src={logoSrc}
                    alt={appName}
                    className="size-full object-cover"
                />
            </div>
            <div className="ml-2.5 grid flex-1 text-left leading-none">
                <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black tracking-wider text-[#0B2545] dark:text-white">
                        {appName}
                    </span>
                    {version && (
                        <span className="rounded border border-teal-500/30 bg-teal-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#0D7369] dark:border-teal-500/40 dark:bg-teal-950/60 dark:text-teal-400">
                            {version}
                        </span>
                    )}
                </div>
                {tagline && (
                    <span className="mt-1 truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {tagline}
                    </span>
                )}
            </div>
        </>
    );
}
