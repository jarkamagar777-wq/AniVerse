export default function SectionHeader({ title, subtitle, badge, action, onAction }) {
  return (
    <div className="flex items-end justify-between mb-7">
      <div className="flex items-start gap-4">
        {/* Accent bar */}
        <div
          className="w-1 rounded-full flex-shrink-0 mt-1"
          style={{
            height: 42,
            background: 'linear-gradient(180deg, #921CC0, #007CE8, #0FD3F2)',
          }}
        />
        <div>
          {badge && (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-2 tracking-wider"
              style={{
                background: 'rgba(146,28,192,0.15)',
                border: '1px solid rgba(146,28,192,0.3)',
                color: '#921CC0',
                fontFamily: 'Outfit, sans-serif',
              }}
            >
              {badge}
            </span>
          )}
          <h2
            className="font-display font-black leading-none"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.75) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.03em',
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm font-medium" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Outfit, sans-serif' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {action && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex-shrink-0"
          style={{
            background: 'rgba(8,36,149,0.2)',
            border: '1px solid rgba(0,124,232,0.3)',
            color: '#007CE8',
            fontFamily: 'Outfit, sans-serif',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(0,124,232,0.2)'
            e.currentTarget.style.borderColor = 'rgba(15,211,242,0.4)'
            e.currentTarget.style.color = '#0FD3F2'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(8,36,149,0.2)'
            e.currentTarget.style.borderColor = 'rgba(0,124,232,0.3)'
            e.currentTarget.style.color = '#007CE8'
          }}
        >
          {action}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      )}
    </div>
  )
}
