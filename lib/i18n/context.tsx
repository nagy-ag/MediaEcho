"use client";

import {
    createContext,
    useCallback,
    useContext,
    useState,
    type ReactNode,
} from "react";
import type { Dictionary, Locale } from "./types";
import { SUPPORTED_LOCALES } from "./types";
import { en } from "./dictionaries/en";
import { hu } from "./dictionaries/hu";
import { ro } from "./dictionaries/ro";

const dictionaries: Record<Locale, Dictionary> = { en, hu, ro };

interface I18nContextValue {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    t: (key: keyof Dictionary) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

const STORAGE_KEY = "mediaecho-locale";

function getInitialLocale(): Locale {
    if (typeof window === "undefined") return "en";

    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && SUPPORTED_LOCALES.includes(stored)) return stored;

    const browserLang = navigator.language.slice(0, 2) as Locale;
    if (SUPPORTED_LOCALES.includes(browserLang)) return browserLang;

    return "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY, newLocale);
        }
    }, []);

    const t = useCallback(
        (key: keyof Dictionary): string => {
            return dictionaries[locale][key] ?? key;
        },
        [locale]
    );

    return (
        <I18nContext.Provider value={{ locale, setLocale, t }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useTranslation(): I18nContextValue {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error("useTranslation must be used within an I18nProvider");
    }
    return context;
}
