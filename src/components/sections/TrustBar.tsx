'use client'

import { Container, Section, Text, Label } from '@/components/ui'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

// Placeholder company names (replace with actual logos)
const TRUSTED_COMPANIES = [
  { name: 'TechCorp', width: 120 },
  { name: 'StartupX', width: 100 },
  { name: 'InnovateCo', width: 110 },
  { name: 'ScaleUp', width: 90 },
  { name: 'DataFlow', width: 105 },
]

const PROOF_POINTS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '99%', label: 'Client Satisfaction' },
  { value: '< 24h', label: 'Response Time' },
]

/**
 * Trust bar section - social proof and credibility
 */
export function TrustBar() {
  return (
    <Section sectionId="trust" padding="compact" className="border-y border-border">
      <Container>
        <AnimatedSection>
          {/* Label */}
          <Text
            variant="small"
            color="muted"
            className="text-center mb-8"
          >
            Trusted by teams at
          </Text>

          {/* Logo row - placeholder */}
          <div className="flex items-center justify-center gap-8 md:gap-12 flex-wrap mb-8">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="h-8 flex items-center justify-center opacity-50 hover:opacity-80 transition-opacity"
                style={{ width: company.width }}
              >
                {/* Placeholder logo - replace with actual Image components */}
                <div className="text-text-muted font-medium text-lg">
                  {company.name}
                </div>
              </div>
            ))}
          </div>

          {/* Proof points */}
          <div className="flex justify-center gap-8 md:gap-12 pt-8 border-t border-border">
            {PROOF_POINTS.map((point) => (
              <div key={point.label} className="text-center">
                <span className="font-mono text-2xl md:text-3xl text-accent">
                  {point.value}
                </span>
                <Label as="div" className="mt-1">
                  {point.label}
                </Label>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  )
}
