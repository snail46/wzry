import { useState } from 'react';
import { Link } from 'react-router-dom';
import { heroes, versionInfo } from '../data';
import type { Tier, Profession } from '../data/types';
import { SectionTitle, TierBadge } from '../components/ui';

const tiers: Tier[] = ['T0', 'T1', 'T2', 'T3'];
const tierTitle: Record<Tier, string> = {
  T0: 'T0 · 版本之子',
  T1: 'T1 · 强势之选',
  T2: 'T2 · 中规中矩',
  T3: 'T3 · 冷门弱势',
};
const professions: (Profession | '全部')[] = ['全部', '坦克', '战士', '刺客', '法师', '射手', '辅助'];

export default function TierList() {
  const [prof, setProf] = useState<Profession | '全部'>('全部');

  const grouped = tiers.map((t) => ({
    tier: t,
    list: heroes.filter((h) => h.tier === t && (prof === '全部' || h.profession.includes(prof))),
  }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gold-light">版本英雄推荐</h1>
        <p className="mt-1 text-sm text-fg-muted">
          当前版本：{versionInfo.version}（{versionInfo.date}）
        </p>
      </div>

      {/* 版本要点 */}
      <div className="mb-6 rounded-xl border border-gold/20 bg-gold/5 p-5">
        <SectionTitle>版本要点</SectionTitle>
        <ul className="space-y-1.5">
          {versionInfo.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-fg">
              <span className="mt-1 text-gold">◆</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 职业筛选 */}
      <div className="mb-6 flex flex-wrap gap-2">
        {professions.map((p) => (
          <button
            key={p}
            onClick={() => setProf(p)}
            className={`rounded-full px-3 py-1 text-sm transition-colors ${
              prof === p ? 'bg-gold text-ink font-medium' : 'bg-card text-fg-muted border border-line hover:text-fg'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* 分组展示 */}
      <div className="space-y-6">
        {grouped.map((g) =>
          g.list.length === 0 ? null : (
            <div key={g.tier} className="rounded-xl border border-line bg-card p-5">
              <div className="mb-4 flex items-center gap-2">
                <TierBadge tier={g.tier} />
                <h2 className="text-lg font-semibold text-fg">{tierTitle[g.tier]}</h2>
                <span className="text-xs text-fg-muted">（{g.list.length} 位）</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {g.list.map((h) => (
                  <Link
                    key={h.id}
                    to={`/heroes/${h.id}`}
                    className="group flex flex-col items-center rounded-lg bg-panel p-3 transition hover:bg-gold/10"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-card text-2xl ring-1 ring-line group-hover:ring-gold/50">
                      {h.icon}
                    </span>
                    <span className="mt-2 text-sm font-medium text-fg">{h.name}</span>
                    <span className="text-[10px] text-fg-muted">{h.profession.join('/')}</span>
                  </Link>
                ))}
              </div>
            </div>
          ),
        )}
      </div>
    </div>
  );
}
