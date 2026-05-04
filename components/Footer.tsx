'use client'

import { Heart, ArrowUp } from 'lucide-react'
import { contactInfo } from '@/lib/data'
import { useLanguage } from '@/lib/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.contact, href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700">
      <div className="container-width section-padding">
        <div className="py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="mb-4">
                <h3 className="text-2xl font-bold">
                  <div style={{ position: 'relative', display: 'inline-block', height: 'auto' }}>
                    <span style={{ visibility: 'hidden', display: 'inline-block', paddingBottom: '4px' }}
                      className="gradient-text text-2xl font-bold">
                      窪田徹也
                    </span>
                    <span className="gradient-text name-glow-subtle"
                      style={{ position: 'absolute', top: 0, left: 0, display: 'inline-block', paddingBottom: '4px', whiteSpace: 'nowrap' }}>
                      窪田徹也
                    </span>
                  </div>
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{t.footer.tagline}</p>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">{t.footer.bio}</p>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <p className="mb-1">📍 {contactInfo.location}</p>
                <p className="mb-1">📧 {contactInfo.email}</p>
                <p>📱 {contactInfo.phone}</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.footer.quickLinks}</h4>
              <ul className="space-y-2">
                {quickLinks.map((link, i) => (
                  <li key={i}>
                    <button onClick={() => scrollToSection(link.href)}
                      className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm">
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="md:col-span-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.footer.letsConnect}</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{t.footer.connectDescription}</p>
              <div className="space-y-2">
                <a href={`mailto:${contactInfo.email}`}
                  className="inline-block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  {t.footer.emailLink}
                </a>
                <br />
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer"
                  className="inline-block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  {t.footer.linkedinLink}
                </a>
                {contactInfo.github && (
                  <>
                    <br />
                    <a href={contactInfo.github} target="_blank" rel="noopener noreferrer"
                      className="inline-block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                      {t.footer.githubLink}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-200 dark:border-dark-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <span>© {currentYear} 窪田徹也.</span>
              <Heart className="w-4 h-4 text-red-500 fill-current mx-1" />
              <span>{t.footer.madeWith}</span>
            </div>
            <button onClick={scrollToTop}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors group"
              aria-label={t.footer.backToTop}>
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="text-center py-4 border-t border-gray-100 dark:border-dark-800">
          <p className="text-xs text-gray-500 dark:text-gray-500">{t.footer.footerNote}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
