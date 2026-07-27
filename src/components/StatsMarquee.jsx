const STATS = [
  '48 HRS TOTAL', '500+ HACKERS', '$25,000 IN PRIZES', '6 TRACKS',
  '80+ MENTORS', 'HYBRID: ON-CAMPUS + REMOTE', '30 UNIVERSITIES', 'FREE TO ENTER',
]

export default function StatsMarquee() {
  const loop = [...STATS, ...STATS]
  return (
    <div className="marquee mono" role="presentation">
      <div className="marquee__track">
        {loop.map((s, i) => (
          <span className="marquee__item" key={i}>{s} <span aria-hidden="true">✦</span></span>
        ))}
      </div>
    </div>
  )
}
