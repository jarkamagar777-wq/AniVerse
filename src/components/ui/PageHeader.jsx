export default function PageHeader({ title, subtitle, icon, color = '#921CC0' }) {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10 relative">
      {/* Background glow */}
      <div
        className="absolute left-0 top-0 w-80 h-40 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at left, ${color}15 0%, transparent 70%)`,
          filter: 'blur(30px)',
        }}
      />

      <div className="relative flex items-center gap-5">
        {/* Icon circle */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${color}25, rgba(8,36,149,0.2))`,
            border: `1px solid ${color}35`,
            boxShadow: `0 0 30px ${color}20`,
          }}
        >
          {icon}
        </div>

        <div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-2 tracking-widest uppercase"
            style={{
              background: `${color}15`,
              border: `1px solid ${color}30`,
              color,
              fontFamily: 'Orbitron, sans-serif',
            }}
          >
            AniList Live Data
          </div>
          <h1
            className="font-display font-black leading-none"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              letterSpacing: '0.03em',
              background: `linear-gradient(135deg, #ffffff, rgba(255,255,255,0.7), ${color})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="mt-1.5 text-sm"
              style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Outfit, sans-serif' }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Horizontal divider */}
      <div
        className="mt-8 h-px"
        style={{
          background: `linear-gradient(90deg, ${color}40, rgba(0,124,232,0.2), transparent)`,
        }}
      />
    </div>
  )
}
