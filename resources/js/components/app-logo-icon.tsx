import type { ImgHTMLAttributes } from 'react';
import { useSettings } from '@/hooks/use-settings';

export default function AppLogoIcon({
    className = 'size-9',
    alt,
    ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
    const settings = useSettings();
    const logoSrc =
        settings.site_logo && !settings.site_logo.includes('medrank-logo.png') && !settings.site_logo.includes('cortex-logo.png')
            ? settings.site_logo
            : '/images/medrank-icon.png';
    const appName = alt || settings.app_name || 'MedRank';

    return (
        <img
            src={logoSrc}
            alt={appName}
            className={`rounded-lg object-cover ${className}`}
            {...props}
        />
    );
}
