'use client'

import { ArrowRight, Calendar, MessageSquare, FileCheck } from 'lucide-react'
import { Container, Section, Heading, Text, Button, Label } from '@/components/ui'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const NEXT_STEPS = [
  {
    icon: Calendar,
    title: 'Book a call',
    description: '30-minute strategy session to discuss your project',
  },
  {
    icon: MessageSquare,
    title: 'Share your challenge',
    description: 'Tell us about your goals, timeline, and constraints',
  },
  {
    icon: FileCheck,
    title: 'Get a proposal',
    description: 'Receive a detailed scope, timeline, and fixed-price quote',
  },
]

/**
 * Final CTA section - Call to action with next steps
 */
export function FinalCTA() {
  return (
    <Section sectionId="cta" id="contact" className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <Container size="narrow" className="relative">
        <AnimatedSection className="text-center">
          <Label className="text-accent mb-4">Get Started</Label>
          <Heading level={2} className="mb-4">
            Ready to build something that scales?
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto mb-8">
            Let&apos;s talk about your project. No sales pitch—just a
            conversation about what you're building and how we might help.
          </Text>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              href="mailto:hello@techbridge.dev"
            >
              Book a Strategy Call
            </Button>
            <Button variant="secondary" size="lg" href="mailto:hello@techbridge.dev">
              Send us a message
            </Button>
          </div>

          {/* What happens next */}
          <div className="pt-8 border-t border-border">
            <Text variant="small" color="muted" className="mb-6">
              What happens next
            </Text>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {NEXT_STEPS.map((step, index) => {
                const Icon = step.icon

                return (
                  <div key={step.title} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="font-mono text-accent text-sm mb-1">
                      {index + 1}
                    </div>
                    <Heading level={6} className="mb-1">
                      {step.title}
                    </Heading>
                    <Text variant="small" color="muted">
                      {step.description}
                    </Text>
                  </div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  )
}
