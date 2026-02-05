'use client'

import { ArrowRight, Play } from 'lucide-react'
import { Container, Section, Button, Heading, Text, Badge } from '@/components/ui'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

/**
 * Hero section - cinematic first impression
 * Full viewport height with centered content
 */
export function Hero() {
  return (
    <Section
      sectionId="hero"
      padding="none"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      <Container className="relative z-10">
        <div className="max-w-4xl py-32 md:py-40">
          {/* Accent badge */}
          <AnimatedSection delay={0}>
            <Badge variant="accent" className="mb-6">
              Now accepting Q2 2025 projects
            </Badge>
          </AnimatedSection>

          {/* Main headline */}
          <AnimatedSection delay={0.1}>
            <Heading level={1} className="mb-6">
              Senior Engineering for{' '}
              <span className="text-gradient-accent">Founders Who Ship</span>
            </Heading>
          </AnimatedSection>

          {/* Subheadline */}
          <AnimatedSection delay={0.2}>
            <Text
              variant="lead"
              color="secondary"
              className="max-w-prose mb-10"
            >
              TechBridge architects and builds production-ready web platforms,
              AI systems, and data infrastructure—for startups that need to move
              fast without breaking things.
            </Text>
          </AnimatedSection>

          {/* CTAs */}
          <AnimatedSection delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                href="#contact"
              >
                Book a Strategy Call
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={<Play className="w-4 h-4" />}
                iconPosition="left"
                href="#work"
              >
                View case studies
              </Button>
            </div>
          </AnimatedSection>

          {/* Quick proof points */}
          <AnimatedSection delay={0.4}>
            <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-border">
              <div className="flex items-center gap-2 text-text-secondary">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm">Available for new projects</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <span className="font-mono text-accent">50+</span>
                <span className="text-sm">Projects delivered</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <span className="font-mono text-accent">10+</span>
                <span className="text-sm">Years experience</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted">
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent" />
      </div>
    </Section>
  )
}
