'use client'

/**
 * Static fallback for Tier 0 / reduced motion
 * Shows a premium static background when WebGL is not available
 *
 * Uses CSS-only effects for maximum compatibility
 */
export function StaticFallback() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -5 }}
      aria-hidden="true"
    >
      {/* Static star pattern using radial gradients */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(1px 1px at 20% 30%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 40% 70%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 50% 40%, rgba(255, 255, 255, 0.5), transparent),
            radial-gradient(1px 1px at 60% 20%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 70% 60%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 80% 50%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 90% 80%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 10% 90%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 30% 10%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 85% 15%, rgba(255, 255, 255, 0.5), transparent),
            radial-gradient(1px 1px at 15% 55%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 45% 85%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 75% 35%, rgba(255, 255, 255, 0.4), transparent),
            radial-gradient(1px 1px at 25% 75%, rgba(255, 255, 255, 0.3), transparent),
            radial-gradient(1px 1px at 55% 25%, rgba(255, 255, 255, 0.5), transparent),
            radial-gradient(1px 1px at 95% 45%, rgba(255, 255, 255, 0.3), transparent)
          `,
          backgroundSize: '100% 100%',
        }}
      />

      {/* Abstract bridge silhouette */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bridgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Bridge arch */}
        <path
          d="M0 300 Q 250 150 500 200 Q 750 250 1000 300"
          fill="none"
          stroke="url(#bridgeGradient)"
          strokeWidth="2"
        />

        {/* Network nodes */}
        <circle cx="150" cy="260" r="3" fill="#3B82F6" opacity="0.4" />
        <circle cx="300" cy="200" r="2" fill="#3B82F6" opacity="0.3" />
        <circle cx="400" cy="180" r="4" fill="#3B82F6" opacity="0.5" />
        <circle cx="500" cy="200" r="3" fill="#3B82F6" opacity="0.4" />
        <circle cx="600" cy="190" r="2" fill="#3B82F6" opacity="0.3" />
        <circle cx="700" cy="220" r="4" fill="#3B82F6" opacity="0.5" />
        <circle cx="850" cy="270" r="3" fill="#3B82F6" opacity="0.4" />

        {/* Connection lines */}
        <line
          x1="150"
          y1="260"
          x2="300"
          y2="200"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="300"
          y1="200"
          x2="400"
          y2="180"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="400"
          y1="180"
          x2="500"
          y2="200"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="500"
          y1="200"
          x2="600"
          y2="190"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="600"
          y1="190"
          x2="700"
          y2="220"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
        <line
          x1="700"
          y1="220"
          x2="850"
          y2="270"
          stroke="#3B82F6"
          strokeWidth="1"
          opacity="0.2"
        />
      </svg>
    </div>
  )
}
