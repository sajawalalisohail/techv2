'use client'

import { Github, Linkedin, Twitter } from 'lucide-react'
import { Container, Text, Label } from '@/components/ui'
import type { NavigationColumn, SocialLink } from '@/types'

const NAVIGATION: NavigationColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Product Development', href: '#services' },
      { label: 'AI & Machine Learning', href: '#services' },
      { label: 'Mobile Apps', href: '#services' },
      { label: 'UI/UX Design', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Case Studies', href: '#work' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Support', href: '#contact' },
    ],
  },
]

const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'GitHub', href: 'https://github.com', icon: 'Github' },
  { platform: 'LinkedIn', href: 'https://linkedin.com', icon: 'Linkedin' },
  { platform: 'Twitter', href: 'https://twitter.com', icon: 'Twitter' },
]

const ICON_MAP = {
  Github,
  Linkedin,
  Twitter,
}

/**
 * Footer section - Sitemap and legal
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      data-section="footer"
      className="bg-base-50 border-t border-border"
    >
      <Container>
        {/* Main footer content */}
        <div className="py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-white font-bold text-sm">TB</span>
              </div>
              <span className="font-semibold text-lg text-text-primary">
                TechBridge
              </span>
            </div>

            {/* Tagline */}
            <Text color="secondary" className="max-w-sm mb-6">
              The senior engineering partner for startup founders and CTOs—
              architecting and building production-ready systems that scale.
            </Text>

            {/* Social links */}
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => {
                const Icon = ICON_MAP[social.icon as keyof typeof ICON_MAP]

                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-base-200 flex items-center justify-center hover:bg-base-300 transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon className="w-4 h-4 text-text-secondary" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Navigation columns */}
          {NAVIGATION.map((column) => (
            <div key={column.title}>
              <Label className="text-text-primary mb-4">{column.title}</Label>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-text-secondary hover:text-text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <Text variant="small" color="muted">
            © {currentYear} TechBridge LLC. All rights reserved.
          </Text>

          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-text-muted hover:text-text-secondary transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-text-muted hover:text-text-secondary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
