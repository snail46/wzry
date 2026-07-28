import { Link } from 'react-router-dom';
import type { Hero } from '../data/types';
import { TierBadge } from './ui';

export default function HeroCard({ hero }: { hero: Hero }) {
  return (
    <Link
      to={`/heroes/${hero.id}`}
      className="group flex flex-col items-center rounded-lg border border-line bg-card p-4 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-panel text-3xl ring-2 ring-line transition group-hover:ring-gold/50">
        {hero.icon}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="font-semibold text-fg">{hero.name}</span>
        <TierBadge tier={hero.tier} />
      </div>
      <div className="mt-1 text-xs text-fg-muted">{hero.title}</div>
      <div className="mt-2 flex flex-wrap justify-center gap-1">
        {hero.profession.map((p) => (
          <span key={p} className="rounded bg-panel px-1.5 py-0.5 text-[10px] text-fg-muted">
            {p}
          </span>
        ))}
        {hero.position.map((p) => (
          <span key={p} className="rounded bg-gold/10 px-1.5 py-0.5 text-[10px] text-gold-light">
            {p}
          </span>
        ))}
      </div>
    </Link>
  );
}
