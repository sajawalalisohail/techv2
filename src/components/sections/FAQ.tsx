'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { Container, Section, Heading, Text, Label } from '@/components/ui'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils'
import type { FAQItem } from '@/types'

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How is TechBridge different from a typical dev agency?',
    answer:
      "We're not an agency—we're a senior engineering team that integrates with yours. You work directly with the engineers building your product. No project managers, no junior devs learning on your dime, no communication overhead. Just experienced engineers who've built and scaled systems before.",
  },
  {
    question: "What's your typical engagement model?",
    answer:
      "Most clients start with a 2-4 week discovery phase to define scope and architecture. From there, we move into build sprints (typically 2-week cycles) with weekly demos and continuous deployment. We can work as a dedicated team or on specific projects—whatever fits your needs.",
  },
  {
    question: 'Do you work with early-stage startups or just established companies?',
    answer:
      'Both. For early-stage startups, we focus on getting to MVP fast without cutting corners on architecture. For established companies, we often help modernize legacy systems, add new capabilities, or augment existing teams during critical growth phases.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      "We're pragmatic about tech choices—we pick what's right for the problem. That said, we have deep experience with React/Next.js, Node.js, Python, PostgreSQL, AWS/GCP, and modern AI/ML stacks. We're also comfortable inheriting and improving existing codebases in most languages.",
  },
  {
    question: 'How do you handle intellectual property and confidentiality?',
    answer:
      "All code we write belongs to you. We sign NDAs before any discovery work, and we're happy to work under your standard contractor agreements. We never reuse client code or share details without explicit permission.",
  },
  {
    question: 'What happens after the project is done?',
    answer:
      "We believe in clean handoffs. Every project includes comprehensive documentation, architecture diagrams, and knowledge transfer sessions. We offer ongoing support retainers if you want us available for questions or future work, but there's no lock-in.",
  },
]

/**
 * FAQ section - Collapsible accordion
 */
export function FAQ() {
  return (
    <Section sectionId="faq" id="faq" className="bg-base-50/50">
      <Container size="narrow">
        {/* Section header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <Label className="text-accent mb-4">FAQ</Label>
          <Heading level={2} className="mb-4">
            Common questions
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl mx-auto">
            Straight answers to the questions founders and CTOs ask most.
          </Text>
        </AnimatedSection>

        {/* Accordion */}
        <AnimatedSection>
          <Accordion.Root type="single" collapsible className="space-y-4">
            {FAQ_ITEMS.map((item, index) => (
              <Accordion.Item
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-2xl overflow-hidden bg-base-100"
              >
                <Accordion.Trigger className="flex items-center justify-between w-full p-6 text-left hover:bg-base-200/50 transition-colors group">
                  <span className="font-medium text-text-primary pr-4">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-text-muted flex-shrink-0 transition-transform duration-200',
                      'group-data-[state=open]:rotate-180'
                    )}
                  />
                </Accordion.Trigger>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="px-6 pb-6">
                    <Text color="secondary">{item.answer}</Text>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </AnimatedSection>
      </Container>
    </Section>
  )
}
