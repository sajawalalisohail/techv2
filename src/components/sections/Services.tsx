'use client'

import {
  Code2,
  Briefcase,
  Smartphone,
  Globe,
  Brain,
  Palette,
} from 'lucide-react'
import { Container, Section, Heading, Text, Card, Label } from '@/components/ui'
import { AnimatedSection, AnimatedGrid } from '@/components/ui/AnimatedSection'
import type { ServiceItem } from '@/types'

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Product Design & Development',
    description:
      'Full-stack engineering for custom web applications built to scale.',
    bullets: [
      'Full-Stack Engineering (Front-end & Back-end)',
      'Custom Web Applications Built to Scale',
      'Secure Payment Gateway Integration',
    ],
    icon: 'Code2',
    featured: true,
  },
  {
    number: '02',
    title: 'Business Consultation',
    description:
      'Strategic guidance to transform your digital presence and optimize revenue.',
    bullets: [
      'Digital Transformation Strategy',
      'Customer-Centric Experience Design',
      'Revenue & Monetization Optimization',
    ],
    icon: 'Briefcase',
  },
  {
    number: '03',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile solutions for iOS and Android.',
    bullets: [
      'Android (Custom Solutions)',
      'iOS (Innovative Apps)',
      'Cross-Platform (Flutter & React Native)',
    ],
    icon: 'Smartphone',
  },
  {
    number: '04',
    title: 'Progressive Web Apps',
    description:
      'Fast, reliable web apps that work offline and feel native.',
    bullets: [
      'Cross-Platform Compatibility',
      'Performance-Driven Progressive Enhancement',
      'Fully Responsive Design',
    ],
    icon: 'Globe',
  },
  {
    number: '05',
    title: 'AI & Machine Learning',
    description:
      'Intelligent systems that automate operations and drive efficiency.',
    bullets: [
      'AI Automation & Intelligent Systems',
      'Applied ML for Operational Efficiency',
      'Production Integrations (RAG/LLMs)',
    ],
    icon: 'Brain',
    featured: true,
  },
  {
    number: '06',
    title: 'UI/UX Design',
    description:
      'Research-driven design that delights users and drives conversions.',
    bullets: [
      'User Research & Flow Mapping',
      'Wireframes & Interactive Prototypes',
      'Usability Testing & Refinement',
    ],
    icon: 'Palette',
  },
]

const ICON_MAP = {
  Code2,
  Briefcase,
  Smartphone,
  Globe,
  Brain,
  Palette,
}

/**
 * Services section - Bento grid with 6 service cards
 */
export function Services() {
  return (
    <Section sectionId="services" id="services">
      <Container>
        {/* Section header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <Label className="text-accent mb-4">What We Do</Label>
          <Heading level={2} className="mb-4">
            End-to-end systems, not piecework
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto">
            From architecture to deployment, we build complete solutions that
            your team can maintain and scale.
          </Text>
        </AnimatedSection>

        {/* Bento grid */}
        <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon as keyof typeof ICON_MAP]

            return (
              <Card
                key={service.number}
                variant="interactive"
                padding="lg"
                className={service.featured ? 'md:col-span-2 lg:col-span-1' : ''}
              >
                <div className="flex items-start justify-between mb-4">
                  <Label className="text-accent">{service.number}</Label>
                  {Icon && (
                    <Icon className="w-5 h-5 text-text-muted" />
                  )}
                </div>

                <Heading level={4} className="mb-3">
                  {service.title}
                </Heading>

                <Text color="secondary" variant="small" className="mb-4">
                  {service.description}
                </Text>

                {service.bullets && (
                  <ul className="space-y-2">
                    {service.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-text-muted"
                      >
                        <span className="text-accent mt-1">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            )
          })}
        </AnimatedGrid>
      </Container>
    </Section>
  )
}
