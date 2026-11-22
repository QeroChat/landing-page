import { useEffect, useState } from 'react';

export const LAUNCH_DATE = new Date('2026-11-28T18:00:00+01:00');

export const APP_URL: string = import.meta.env.VITE_APP_URL || 'https://app.qero.chat';

export const isLaunched = () => Date.now() >= LAUNCH_DATE.getTime();

export function useLaunched() {
    const [launched, setLaunched] = useState(isLaunched);
    useEffect(() => {
        if (launched) return;
        const timer = setInterval(() => {
            if (isLaunched()) setLaunched(true);
        }, 1000);
        return () => clearInterval(timer);
    }, [launched]);
    return launched;
}
