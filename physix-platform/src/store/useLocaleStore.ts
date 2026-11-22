import { create } from 'zustand';

export type Locale = 'vi' | 'en';
export const LOCALE_STORAGE_KEY = 'physix.locale';
function initialLocale(): Locale {
    try {
        return typeof localStorage !== 'undefined' &&
            localStorage.getItem(LOCALE_STORAGE_KEY) === 'en'
            ? 'en'
            : 'vi';
    } catch {
        return 'vi';
    }
}
export const useLocaleStore = create<{ locale: Locale; setLocale: (locale: Locale) => void }>(
    (set) => ({
        locale: initialLocale(),
        setLocale: (locale) => {
            if (locale !== 'vi' && locale !== 'en') return;
            try {
                localStorage.setItem(LOCALE_STORAGE_KEY, locale);
            } catch {
                /* Private browsing can deny preference storage. */
            }
            if (typeof document !== 'undefined') document.documentElement.lang = locale;
            set({ locale });
        },
    }),
);
