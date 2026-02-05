'use client'

import {
  TestTube2,
  Activity,
  Shield,
  FileText,
  Accessibility,
  Gauge,
} from 'lucide-react'
import { Container, Section, Heading, Text, Label } from '@/components/ui'
import { AnimatedSection, AnimatedGrid } from '@/components/ui/AnimatedSection'

const STANDARDS = [
  {
    icon: TestTube2,
    title: 'Comprehensive Testing',
    description:
      'Unit, integration, and E2E tests. We ship with confidence, not crossed fingers.',
  },
  {
    icon: Activity,
    title: 'Observability Built-In',
    description:
      "Logging, monitoring, and alerting from day one. Know what's happening in production.",
  },
  {
    icon: Shield,
    title: 'Security First',
    description:
      'OWASP-aware development, dependency scanning, and secure-by-default configurations.',
  },
  {
    icon: FileText,
    title: 'Living Documentation',
    description:
      'Architecture decisions, API docs, and runbooks that stay current with the code.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility Standards',
    description:
      'WCAG 2.1 compliance. We build for everyone, not just the happy path.',
  },
  {
    icon: Gauge,
    title: 'Performance Budgets',
    description:
      'Core Web Vitals targets, bundle analysis, and lighthouse CI in every PR.',
  },
]

/**
 * Engineering Credibility section - Standards we build by
 */
export function EngineeringCredibility() {
  return (
    <Section sectionId="standards" id="standards">
      <Container>
        {/* Section header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <Label className="text-accent mb-4">Engineering Standards</Label>
          <Heading level={2} className="mb-4">
            Standards we build by
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto">
            These aren&apos;t nice-to-haves. They&apos;re table stakes for production
            software.
          </Text>
        </AnimatedSection>

        {/* Standards grid */}
        <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {STANDARDS.map((standard) => {
            const Icon = standard.icon

            return (
              <div key={standard.title} className="flex gap-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-accent" />
                </div>

                {/* Content */}
                <div>
                  <Heading level={5} className="mb-2">
                    {standard.title}
                  </Heading>
                  <Text color="secondary" variant="small">
                    {standard.description}
                  </Text>
                </div>
              </div>
            )
          })}
        </AnimatedGrid>
      </Container>
    </Section>
  )
}
