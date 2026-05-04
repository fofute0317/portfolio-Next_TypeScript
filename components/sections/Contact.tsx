'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { contactInfo, references } from '@/lib/data'
import { validateEmail, formatPhoneNumber } from '@/lib/utils'
import { useLanguage } from '@/lib/LanguageContext'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    const f = t.contact.form.errors
    if (!formData.name.trim()) newErrors.name = f.nameRequired
    if (!formData.email.trim()) newErrors.email = f.emailRequired
    else if (!validateEmail(formData.email)) newErrors.email = f.emailInvalid
    if (!formData.subject.trim()) newErrors.subject = f.subjectRequired
    if (!formData.message.trim()) newErrors.message = f.messageRequired
    else if (formData.message.length < 10) newErrors.message = f.messageTooShort
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)
    setSubmitStatus('idle')
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: t.contact.methods.email.label,
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      description: t.contact.methods.email.description,
      type: 'email',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: t.contact.methods.phone.label,
      value: formatPhoneNumber(contactInfo.phone),
      href: `tel:${contactInfo.phone}`,
      description: t.contact.methods.phone.description,
      type: 'phone',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: t.contact.methods.location.label,
      value: contactInfo.location,
      href: '#',
      description: t.contact.methods.location.description,
      type: 'location',
    },
  ]

  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', href: contactInfo.linkedin, color: 'hover:text-blue-600' },
    ...(contactInfo.github ? [{ icon: <Github className="w-5 h-5" />, label: 'GitHub', href: contactInfo.github, color: 'hover:text-gray-900 dark:hover:text-white' }] : []),
    { icon: <Mail className="w-5 h-5" />, label: 'Email', href: `mailto:${contactInfo.email}`, color: 'hover:text-red-600' },
  ]

  return (
    <section id="contact" className="py-20">
      <div className="container-width section-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <div style={{ position: 'relative', display: 'inline-block', height: 'auto' }}>
              <span style={{ visibility: 'hidden', display: 'inline-block', paddingBottom: '8px' }}
                className="gradient-text text-4xl md:text-5xl font-bold">
                {t.contact.sectionTitle}
              </span>
              <span className="gradient-text section-title-glow"
                style={{ position: 'absolute', top: 0, left: 0, animationDelay: '1.5s' }}>
                {t.contact.sectionTitle}
              </span>
            </div>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t.contact.sectionSubtitle}
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.contact.connectTitle}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8">{t.contact.connectText}</p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <Card key={method.type} className={`card-contact-method ${method.type} p-4 transition-shadow`}>
                    <div className="flex items-center gap-4">
                      <div className="contact-icon w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400">
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{method.label}</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">{method.description}</p>
                        {method.href !== '#' ? (
                          <a href={method.href} className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
                            {method.value}
                          </a>
                        ) : (
                          <span className="text-gray-700 dark:text-gray-300 font-medium">{method.value}</span>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.contact.followMe}</h4>
                <div className="flex gap-4">
                  {socialLinks.map((link, i) => (
                    <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
                      className={`p-3 bg-gray-100 dark:bg-dark-800 rounded-lg transition-colors ${link.color}`}
                      aria-label={link.label}>
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* References */}
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.contact.referencesTitle}</h4>
                <div className="space-y-3">
                  {references.slice(0, 2).map((ref, i) => (
                    <Card key={i} variant="bordered" className="card-reference p-4">
                      <div className="text-sm">
                        <p className="font-semibold text-gray-900 dark:text-white">{ref.name}</p>
                        <p className="text-primary-600 dark:text-primary-400 mb-1">
                          {ref.position} at {ref.company}
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 text-xs">{t.contact.referenceAvailable}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <Card className="card-form p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.contact.form.title}</h3>

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-lg flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" />
                    <span>{t.contact.form.successMessage}</span>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 rounded-lg flex items-center gap-3">
                    <AlertCircle className="w-5 h-5" />
                    <span>{t.contact.form.errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t.contact.form.nameLabel}
                      </label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800'}`}
                        placeholder={t.contact.form.namePlaceholder} />
                      {errors.name && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {t.contact.form.emailLabel}
                      </label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800'}`}
                        placeholder={t.contact.form.emailPlaceholder} />
                      {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t.contact.form.subjectLabel}
                    </label>
                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.subject ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800'}`}
                      placeholder={t.contact.form.subjectPlaceholder} />
                    {errors.subject && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subject}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea id="message" name="message" rows={6} value={formData.message} onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 resize-vertical ${errors.message ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800'}`}
                      placeholder={t.contact.form.messagePlaceholder} />
                    {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}
                    leftIcon={!isSubmitting ? <Send className="w-5 h-5" /> : undefined}>
                    {isSubmitting ? t.contact.form.submitting : t.contact.form.submit}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
