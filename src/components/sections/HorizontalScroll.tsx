'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { Heading, Text, Badge, Label } from '@/components/ui'
import { useReducedMotion } from '@/hooks'
import { useBackgroundStore } from '@/stores/backgroundStore'
import type { CaseStudy } from '@/types'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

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
  {
    title: 'Mobile Banking Experience',
    client: 'Digital Bank',
    description:
      'Redesigned and rebuilt the mobile banking app from scratch, achieving a 4.8 star rating and 2M+ downloads in the first year.',
    metrics: [
      { value: '4.8★', label: 'App Rating' },
      { value: '2M+', label: 'Downloads' },
      { value: '50%', label: 'Cost Reduction' },
    ],
    tags: ['React Native', 'TypeScript', 'GraphQL', 'AWS'],
  },
]

/**
 * Horizontal Scroll Section - Portfolio showcase with GSAP ScrollTrigger
 * - Pins section for 400vh scroll progress
 * - Inner container translates X from 0% to -66%
 * - Contains 4 case study cards (80vw wide, 4vw gap)
 * - Parallax within cards: images move relative to card frame
 * - Mobile: Stacks cards vertically with fade-in
 */
export function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const setSceneMode = useBackgroundStore((state) => state.setSceneMode)

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    // Skip horizontal scroll on mobile or reduced motion
    if (isMobile || prefersReducedMotion) return
    if (!triggerRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      // Create horizontal scroll animation using GSAP tween
      const horizontalTween = gsap.to(trackRef.current, {
        x: '-66%',
        ease: 'none',
      })

      // Main horizontal scroll ScrollTrigger
      const scrollTrigger = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: '+=400%',
        pin: true,
        scrub: 1,
        animation: horizontalTween,
        onEnter: () => setSceneMode('FOCUS_MODE'),
        onLeave: () => setSceneMode('DEFAULT'),
        onEnterBack: () => setSceneMode('FOCUS_MODE'),
        onLeaveBack: () => setSceneMode('DEFAULT'),
        onUpdate: (self) => {
          // Parallax for images inside cards
          imageRefs.current.forEach((img, index) => {
            if (img) {
              // Images move slower than cards, creating depth
              const offset = (self.progress - index * 0.25) * 50
              img.style.transform = `translate3d(${offset}px, 0, 0)`
            }
          })
        },
      })

      // Animate cards on enter
      cardRefs.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0.5, scale: 0.95 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left center',
                end: 'center center',
                scrub: true,
              },
            }
          )
        }
      })

      return () => {
        scrollTrigger.kill()
        horizontalTween.kill()
      }
    })

    return () => ctx.revert()
  }, [isMobile, prefersReducedMotion, setSceneMode])

  // Mobile layout: vertical stack with fade-in
  if (isMobile || prefersReducedMotion) {
    return (
      <section
        ref={sectionRef}
        className="py-16 md:py-24 bg-base-50/50"
        data-section="work"
      >
        <div className="px-4 md:px-8 mb-12">
          <Label className="text-accent mb-4">Selected Work</Label>
          <Heading level={2} className="mb-4">
            Outcomes, not just outputs
          </Heading>
          <Text variant="lead" color="secondary" className="max-w-2xl">
            Real results from real projects. Here&apos;s what happens when senior
            engineers focus on your success.
          </Text>
        </div>

        <div className="px-4 md:px-8 space-y-8">
          {CASE_STUDIES.map((study) => (
            <MobileCard key={study.title} study={study} />
          ))}
        </div>
      </section>
    )
  }

  // Desktop layout: horizontal scroll
  return (
    <section
      ref={sectionRef}
      className="relative"
      data-section="work"
    >
      {/* Pin wrapper */}
      <div
        ref={triggerRef}
        className="relative h-screen overflow-hidden"
      >
        {/* Section header - fixed during scroll */}
        <div className="absolute top-8 left-8 z-10">
          <Label className="text-accent mb-2">Selected Work</Label>
          <Heading level={2} className="text-3xl md:text-4xl">
            Outcomes, not outputs
          </Heading>
        </div>

        {/* Scroll progress indicator */}
        <div className="absolute bottom-8 left-8 right-8 z-10">
          <div className="h-0.5 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-100"
              style={{ width: '0%' }}
              id="scroll-progress"
            />
          </div>
          <div className="flex justify-between mt-2">
            <Text variant="small" color="muted">Scroll to explore</Text>
            <Text variant="small" color="muted">
              {CASE_STUDIES.length} Projects
            </Text>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex items-center h-full will-change-transform"
          style={{
            width: '300vw',
            paddingLeft: '8vw',
            paddingRight: '8vw',
            gap: '4vw',
          }}
        >
          {CASE_STUDIES.map((study, index) => (
            <HorizontalCard
              key={study.title}
              study={study}
              index={index}
              cardRef={(el) => (cardRefs.current[index] = el)}
              imageRef={(el) => (imageRefs.current[index] = el)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * Horizontal scroll card component
 */
function HorizontalCard({
  study,
  index,
  cardRef,
  imageRef,
}: {
  study: CaseStudy
  index: number
  cardRef: (el: HTMLDivElement | null) => void
  imageRef: (el: HTMLDivElement | null) => void
}) {
  return (
    <div
      ref={cardRef}
      className="flex-shrink-0 group"
      style={{ width: '80vw', maxWidth: '1000px' }}
    >
      <div className="bg-base-100/80 backdrop-blur-sm border border-border rounded-2xl overflow-hidden h-[70vh] max-h-[600px] flex">
        {/* Left: Typography */}
        <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
          <div>
            {/* Tags */}
            <div className="flex gap-2 flex-wrap mb-6">
              {study.tags?.map((tag) => (
                <Badge key={tag} size="sm" variant="default">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Client */}
            <Label className="text-text-muted mb-3 text-sm">
              {study.client}
            </Label>

            {/* Title */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <Heading level={3} className="text-2xl md:text-3xl lg:text-4xl">
                {study.title}
              </Heading>
              <ArrowUpRight className="w-6 h-6 text-text-muted group-hover:text-accent transition-colors flex-shrink-0 mt-1" />
            </div>

            {/* Description */}
            <Text color="secondary" className="text-base md:text-lg leading-relaxed">
              {study.description}
            </Text>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border mt-8">
            {study.metrics.map((metric) => (
              <div key={metric.label}>
                <span className="font-mono text-2xl md:text-3xl text-accent">
                  {metric.value}
                </span>
                <Label as="div" size="sm" className="mt-1 text-text-muted">
                  {metric.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Device mockup with parallax image */}
        <div className="flex-1 relative overflow-hidden bg-base-200">
          {/* Parallax image container */}
          <div
            ref={imageRef}
            className="absolute inset-0 will-change-transform"
            style={{ width: '120%', left: '-10%' }}
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-purple-500/20 z-10" />

            {/* Placeholder for project image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3/4 h-3/4 bg-base-100/50 rounded-xl border border-border flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="font-mono text-2xl text-accent">
                      0{index + 1}
                    </span>
                  </div>
                  <Text color="muted" variant="small">
                    Project Preview
                  </Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Mobile card component - simpler vertical layout
 */
function MobileCard({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-base-100/80 backdrop-blur-sm border border-border rounded-xl overflow-hidden">
      {/* Image area */}
      <div className="aspect-video relative bg-base-200">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-500/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Text color="muted" variant="small">Project Preview</Text>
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

        {/* Title */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <Heading level={4}>{study.title}</Heading>
          <ArrowUpRight className="w-5 h-5 text-text-muted flex-shrink-0 mt-1" />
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
    </div>
  )
}
