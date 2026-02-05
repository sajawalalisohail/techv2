'use client'

import { ArrowUpRight } from 'lucide-react'
import { Container, Section, Heading, Text, Card, Label, Badge } from '@/components/ui'
import { AnimatedSection, AnimatedGrid } from '@/components/ui/AnimatedSection'
import type { CaseStudy } from '@/types'

const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'AI-Powered Analytics Platform',
    client: 'FinTech Startup',
    description:
      'Built a real-time analytics dashboard with ML-driven insights, reducing decision latency by 60% and enabling data-driven growth strategies.',
    metrics: [
      { value: '60%', label: 'Faster Insights' },
      { value: '3x', label: 'User Adoption' },
      { value: '$2M', label: 'Revenue Impact' },
    ],
    tags: ['React', 'Python', 'PostgreSQL', 'ML'],
  },
  {
    title: 'E-Commerce Platform Rebuild',
    client: 'Retail Brand',
    description:
      'Migrated a legacy monolith to a modern microservices architecture, improving page load times by 70% and enabling global scale.',
    metrics: [
      { value: '70%', label: 'Faster Load' },
      { value: '99.9%', label: 'Uptime' },
      { value: '45%', label: 'Conv. Increase' },
    ],
    tags: ['Next.js', 'Node.js', 'AWS', 'Stripe'],
  },
  {
    title: 'Healthcare Data Pipeline',
    client: 'Health Tech',
    description:
      'Designed and implemented a HIPAA-compliant data pipeline processing 10M+ records daily with automated quality checks and reporting.',
    metrics: [
      { value: '10M+', label: 'Daily Records' },
      { value: '100%', label: 'Compliant' },
      { value: '8hrs', label: 'Saved/Week' },
    ],
    tags: ['Python', 'Airflow', 'GCP', 'BigQuery'],
  },
]

/**
 * Selected Work section - Case studies with metrics
 */
export function SelectedWork() {
  return (
    <Section sectionId="work" id="work" className="bg-base-50/50">
      <Container>
        {/* Section header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <Label className="text-accent mb-4">Selected Work</Label>
          <Heading level={2} className="mb-4">
            Outcomes, not just outputs
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto">
            Real results from real projects. Here&apos;s what happens when senior
            engineers focus on your success.
          </Text>
        </AnimatedSection>

        {/* Case study cards */}
        <AnimatedGrid className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <Card
              key={study.title}
              variant="interactive"
              padding="none"
              className="group overflow-hidden"
            >
              {/* Placeholder image area */}
              <div className="aspect-video relative overflow-hidden bg-base-200">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-500/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-text-muted text-sm">Project Preview</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex gap-2 flex-wrap mb-4">
                  {study.tags?.map((tag) => (
                    <Badge key={tag} size="sm" variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Client */}
                <Label className="text-text-muted mb-2">{study.client}</Label>

                {/* Title with arrow */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <Heading level={4}>{study.title}</Heading>
                  <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors flex-shrink-0 mt-1" />
                </div>

                {/* Description */}
                <Text color="secondary" variant="small" className="mb-6">
                  {study.description}
                </Text>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="font-mono text-xl text-accent">
                        {metric.value}
                      </span>
                      <Label as="div" size="xs" className="mt-1">
                        {metric.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </AnimatedGrid>
      </Container>
    </Section>
  )
}
