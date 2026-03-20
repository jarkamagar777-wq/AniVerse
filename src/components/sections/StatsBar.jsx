const STATS = [
  { icon: '🎌', value: '21,000+', label: 'Anime Listed',   color: '#921CC0' },
  { icon: '⭐', value: '5M+',     label: 'Reviews',         color: '#007CE8' },
  { icon: '🧑‍🎨', value: '150K+',  label: 'Characters',     color: '#4C128A' },
  { icon: '🌍', value: '10M+',    label: 'Community',       color: '#0FD3F2' },
]

export default function StatsBar() {
  return (
    <div
      className="relative py-10 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(8,36,149,0.08) 0%, rgba(76,18,138,0.08) 50%, rgba(0,124,232,0.08) 100%)',
        borderTop: '1px solid rgba(146,28,192,0.12)',
        borderBottom: '1px solid rgba(0,124,232,0.12)',
      }}
    >
      {/* Decorative line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #921CC0, #007CE8, #0FD3F2, transparent)' }}
      />

      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ icon, value, label, color }, i) => (
            <div
              key={label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-3xl mb-2">{icon}</div>
              <div
                className="font-display font-black text-3xl mb-1"
                style={{
                  background: `linear-gradient(135deg, ${color}, #0FD3F2)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '0.05em',
                }}
              >
                {value}
              </div>
              <div
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Outfit, sans-serif' }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #007CE8, #0FD3F2, transparent)' }}
      />
    </div>
  )
}
