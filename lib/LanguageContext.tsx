'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { ja, en } from '@/lib/i18n'
import type { Translations } from '@/lib/i18n'

type Lang = 'ja' | 'en'

interface LanguageContextValue {
    lang: Lang
    t: Translations
    toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>('ja') // Japanese by default

    useEffect(() => {
        const stored = localStorage.getItem('lang') as Lang | null
        if (stored === 'en' || stored === 'ja') {
            setLang(stored)
        }
    }, [])

    const toggleLang = () => {
        setLang(prev => {
            const next: Lang = prev === 'ja' ? 'en' : 'ja'
            localStorage.setItem('lang', next)
            return next
        })
    }

    const t: Translations = lang === 'ja' ? ja : en

    return (
        <LanguageContext.Provider value={{ lang, t, toggleLang }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage(): LanguageContextValue {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
    return ctx
}
