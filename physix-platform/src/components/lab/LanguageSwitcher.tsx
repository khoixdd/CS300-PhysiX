import { Languages } from 'lucide-react';
import { useEffect } from 'react';

import { useLocaleStore } from '@/store/useLocaleStore';

export default function LanguageSwitcher({ disabled = false }: { disabled?: boolean }) {
    const locale = useLocaleStore((state) => state.locale);
    const setLocale = useLocaleStore((state) => state.setLocale);
    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);
    return (
        <label className="language-switcher">
            <Languages size={15} />
            <span className="sr-only">{locale === 'vi' ? 'Ngôn ngữ' : 'Language'}</span>
            <select
                aria-label={locale === 'vi' ? 'Ngôn ngữ' : 'Language'}
                value={locale}
                disabled={disabled}
                onChange={(event) => setLocale(event.target.value === 'en' ? 'en' : 'vi')}
            >
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
            </select>
        </label>
    );
}
