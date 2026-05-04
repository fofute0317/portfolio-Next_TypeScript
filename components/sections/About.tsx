'use client'

import { useState } from 'react'
import { GraduationCap, Award, Code2, Globe, Users, Zap, FileCheck } from 'lucide-react'
import Card from '@/components/ui/Card'
import { skills, education, awards, certifications } from '@/lib/data'
import { useLanguage } from '@/lib/LanguageContext'

const About = () => {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'education' | 'awards' | 'certifications'>('overview')

  const stats = [
    { icon: <Code2 className="w-6 h-6" />, label: t.about.stats.experience, value: '5+' },
    { icon: <Globe className="w-6 h-6" />, label: t.about.stats.projects, value: '30+' },
    { icon: <Users className="w-6 h-6" />, label: t.about.stats.clients, value: '50+' },
    { icon: <Zap className="w-6 h-6" />, label: t.about.stats.technologies, value: '60+' },
  ]

  const tabs = [
    { id: 'overview', label: t.about.tabs.overview, icon: <Users className="w-4 h-4" /> },
    { id: 'skills', label: t.about.tabs.skills, icon: <Code2 className="w-4 h-4" /> },
    { id: 'education', label: t.about.tabs.education, icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'awards', label: t.about.tabs.awards, icon: <Award className="w-4 h-4" /> },
    { id: 'certifications', label: t.about.tabs.certifications, icon: <FileCheck className="w-4 h-4" /> },
  ]

  const skillCategories = [
    { key: 'frontend', label: t.about.skillCategories.frontend, skills: skills.filter(s => s.category === 'frontend') },
    { key: 'backend', label: t.about.skillCategories.backend, skills: skills.filter(s => s.category === 'backend') },
    { key: 'cloud', label: t.about.skillCategories.cloud, skills: skills.filter(s => s.category === 'cloud') },
    { key: 'tools', label: t.about.skillCategories.tools, skills: skills.filter(s => s.category === 'tools') },
    { key: 'soft', label: t.about.skillCategories.soft, skills: skills.filter(s => s.category === 'soft') },
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-dark-900">
      <div className="container-width section-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <div style={{ position: 'relative', display: 'inline-block', height: 'auto' }}>
              <span style={{ visibility: 'hidden', display: 'inline-block', paddingBottom: '8px' }}
                className="gradient-text text-4xl md:text-5xl font-bold">
                {t.about.sectionTitle}
              </span>
              <span className="gradient-text section-title-glow"
                style={{ position: 'absolute', top: 0, left: 0, animationDelay: '0s' }}>
                {t.about.sectionTitle}
              </span>
            </div>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t.about.sectionSubtitle}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} variant="glass" className="card-stats text-center p-6 transition-transform">
              <div className="text-primary-600 dark:text-primary-400 mb-3 flex justify-center">{stat.icon}</div>
              <div className="stat-number text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap justify-center bg-white dark:bg-dark-800 rounded-lg p-1 shadow-lg gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto">
          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="card-overview p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {t.about.overview.journeyTitle}
                </h3>
                <div className="content space-y-4 text-gray-600 dark:text-gray-300">
                  <p>{t.about.overview.journeyText1}</p>
                  <p>{t.about.overview.journeyText2}</p>
                  <p>{t.about.overview.journeyText3}</p>
                </div>
              </Card>

              <Card className="card-overview p-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {t.about.overview.drivesTitle}
                </h3>
                <div className="content space-y-4">
                  {[
                    { icon: <Zap className="w-4 h-4 text-primary-600 dark:text-primary-400" />, item: t.about.overview.innovation },
                    { icon: <Users className="w-4 h-4 text-primary-600 dark:text-primary-400" />, item: t.about.overview.collaboration },
                    { icon: <Globe className="w-4 h-4 text-primary-600 dark:text-primary-400" />, item: t.about.overview.impact },
                  ].map(({ icon, item }) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        {icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* Skills */}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              {skillCategories.map((category) => (
                <Card key={category.key} className={`card-skills ${category.key} p-6`}>
                  <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">{category.label}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {category.skills.map((skill) => (
                      <Card key={skill.name} variant="glass" hover
                        className="skill-tag p-4 flex flex-col items-center justify-center text-center min-h-[120px] group cursor-pointer">
                        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{skill.icon}</div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">{skill.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {t.about.levelLabel} {skill.level}/5
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Education */}
          {activeTab === 'education' && (
            <div className="space-y-6">
              {education.map((edu) => (
                <Card key={edu.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{edu.duration}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                        {edu.institution} • {edu.location}
                      </p>
                      {edu.gpa && (
                        <p className="text-gray-600 dark:text-gray-300 mb-3">
                          GPA: <span className="font-semibold">{edu.gpa}</span>
                        </p>
                      )}
                      {edu.achievements && (
                        <div className="mb-3">
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{t.about.tabs.awards}:</h4>
                          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                            {edu.achievements.map((a, i) => <li key={i}>{a}</li>)}
                          </ul>
                        </div>
                      )}
                      {edu.coursework && (
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{t.about.tabs.overview}:</h4>
                          <div className="flex flex-wrap gap-2">
                            {edu.coursework.map((course, i) => (
                              <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 rounded text-sm">
                                {course}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Awards */}
          {activeTab === 'awards' && (
            <div className="space-y-6">
              {awards.map((award) => (
                <Card key={award.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{award.title}</h3>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{award.date}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                        {award.organization} • {award.location}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{award.description}</p>
                      {award.imageUrl && (
                        <div className="mt-4">
                          <img src={award.imageUrl} alt={award.title}
                            className="max-w-xs rounded-lg shadow-md hover:shadow-lg transition-shadow" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Certifications */}
          {activeTab === 'certifications' && (
            <div className="space-y-6">
              {certifications.map((cert) => (
                <Card key={cert.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{cert.title}</h3>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{cert.date}</span>
                      </div>
                      <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">{cert.organization}</p>
                      {cert.credentialId && (
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                      <p className="text-gray-600 dark:text-gray-300 mb-4">{cert.description}</p>
                      {cert.imageUrl && (
                        <div className="mt-4">
                          <img src={cert.imageUrl} alt={cert.title}
                            className="max-w-xs rounded-lg shadow-md hover:shadow-lg transition-shadow" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default About
