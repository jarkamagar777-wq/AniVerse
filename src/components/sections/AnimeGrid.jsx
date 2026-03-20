import AnimeCard from '../cards/AnimeCard'
import SectionHeader from '../ui/SectionHeader'

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: '#0d0a2a', border: '1px solid rgba(76,18,138,0.15)' }}>
      <div className="skeleton" style={{ paddingTop: '142%' }} />
      <div className="p-3 space-y-2">
        <div className="skeleton h-3 rounded w-4/5" />
        <div className="skeleton h-2.5 rounded w-2/5" />
      </div>
    </div>
  )
}

export default function AnimeGrid({
  title, subtitle, badge, animes, loading,
  showRank = false, columns = 'default', action, onAction,
}) {
  const colClass = {
    default: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
    wide:    'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
    tight:   'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7',
  }[columns] || 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'

  const skeletons = Array(12).fill(0)

  return (
    <section className="relative py-12">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(8,36,149,0.04) 0%, transparent 70%)',
          zIndex: -1,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-6">
        <SectionHeader
          title={title}
          subtitle={subtitle}
          badge={badge}
          action={action}
          onAction={onAction}
        />

        <div className={`grid gap-4 ${colClass}`}>
          {loading
            ? skeletons.map((_, i) => (
                <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 40}ms` }}>
                  <SkeletonCard />
                </div>
              ))
            : animes?.map((anime, i) => (
                <div key={anime.id} className="animate-fade-in" style={{ animationDelay: `${Math.min(i, 11) * 50}ms` }}>
                  <AnimeCard anime={anime} rank={showRank ? i + 1 : null} />
                </div>
              ))
          }
        </div>
      </div>
    </section>
  )
}
