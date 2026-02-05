'use client'

import { Search, PenTool, Hammer, Rocket } from 'lucide-react'
import { Container, Section, Heading, Text, Label } from '@/components/ui'
import { AnimatedSection, AnimatedGrid } from '@/components/ui/AnimatedSection'
import type { ProcessStep } from '@/types'

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Discover',
    description:
      'We dig into your business goals, technical constraints, and user needs to define the right scope.',
    icon: 'Search',
  },
  {
    number: 2,
    title: 'Architect',
    description:
      'We design systems that scale—choosing the right stack, patterns, and infrastructure from day one.',
    icon: 'PenTool',
  },
  {
    number: 3,
    title: 'Build',
    description:
      'We write clean, tested code in focused sprints with continuous deployment and transparent progress.',
    icon: 'Hammer',
  },
  {
    number: 4,
    title: 'Handoff & Scale',
    description:
      'We document everything, train your team, and stay available for support as you grow.',
    icon: 'Rocket',
  },
]

const ICON_MAP = {
  Search,
  PenTool,
  Hammer,
  Rocket,
}

/**
 * How We Work section - 4-step process
 */
export function HowWeWork() {
  return (
    <Section sectionId="process" id="process">
      <Container>
        {/* Section header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <Label className="text-accent mb-4">Our Process</Label>
          <Heading level={2} className="mb-4">
            Senior engineers, not account managers
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto">
            You work directly with the engineers building your product. No
            telephone game, no surprises.
          </Text>
        </AnimatedSection>

        {/* Desktop: Horizontal timeline */}
        <div className="hidden lg:block">
          <AnimatedGrid className="grid grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = ICON_MAP[step.icon as keyof typeof ICON_MAP]
              const isLast = index === PROCESS_STEPS.length - 1

              return (
                <div key={step.number} className="relative">
                  {/* Number circle */}
                  <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                    {Icon && <Icon className="w-6 h-6 text-accent" />}
                  </div>

                  {/* Connector line */}
                  {!isLast && (
                    <div className="absolute top-7 left-14 w-[calc(100%-3.5rem)] h-px bg-gradient-to-r from-accent/30 via-accent/20 to-transparent" />
                  )}

                  {/* Step number */}
                  <Label className="text-accent mb-2">Step {step.number}</Label>

                  {/* Title */}
                  <Heading level={4} className="mb-2">
                    {step.title}
                  </Heading>

                  {/* Description */}
                  <Text color="secondary" variant="small">
                    {step.description}
                  </Text>
                </div>
              )
            })}
          </AnimatedGrid>
        </div>

        {/* Mobile/Tablet: Vertical timeline */}
        <div className="lg:hidden">
          <AnimatedGrid className="space-y-8">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = ICON_MAP[step.icon as keyof typeof ICON_MAP]
              const isLast = index === PROCESS_STEPS.length - 1

              return (
                <div key={step.number} className="relative flex gap-6">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    {/* Number circle */}
                    <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      {Icon && <Icon className="w-5 h-5 text-accent" />}
                    </div>

                    {/* Connector line */}
                    {!isLast && (
                      <div className="w-px flex-1 bg-gradient-to-b from-accent/30 to-transparent mt-4" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8">
                    <Label className="text-accent mb-1">Step {step.number}</Label>
                    <Heading level={4} className="mb-2">
                      {step.title}
                    </Heading>
                    <Text color="secondary" variant="small">
                      {step.description}
                    </Text>
                  </div>
                </div>
              )
            })}
          </AnimatedGrid>
        </div>
      </Container>
    </Section>
  )
}
