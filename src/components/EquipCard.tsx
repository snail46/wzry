import { Link } from 'react-router-dom';
import type { Equipment } from '../data/types';

export default function EquipCard({ equip }: { equip: Equipment }) {
  return (
    <Link
      to={`/equipment/${equip.id}`}
      className="group flex items-center gap-3 rounded-lg border border-line bg-card p-3 transition-all hover:border-gold/50 hover:bg-panel"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-panel text-2xl ring-1 ring-line transition group-hover:ring-gold/40">
        {equip.icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-medium text-fg group-hover:text-gold-light">{equip.name}</span>
          <span className="rounded bg-panel px-1.5 py-0.5 text-[10px] text-fg-muted">{equip.category}</span>
        </div>
        <div className="mt-0.5 truncate text-xs text-fg-muted">
          {equip.stats.map((s) => `${s.value} ${s.label}`).join(' · ')}
        </div>
      </div>
      <div className="shrink-0 text-sm font-medium text-gold-light">💰{equip.price}</div>
    </Link>
  );
}
