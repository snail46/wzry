import type { ReactNode } from 'react';
import type { Tier, StatEntry, Profession, Position } from '../data/types';

/** 带金色左竖线的区块标题 */
export function SectionTitle({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
        <span className="inline-block h-5 w-1 rounded bg-gold" />
        {children}
      </h2>
      {subtitle && <p className="mt-1 pl-3 text-sm text-fg-muted">{subtitle}</p>}
    </div>
  );
}

/** T 度徽章 */
export function TierBadge({ tier }: { tier: Tier }) {
  const styles: Record<Tier, string> = {
    T0: 'bg-gold/20 text-gold-light border-gold/50',
    T1: 'bg-gold/10 text-gold border-gold/30',
    T2: 'bg-card text-fg-muted border-line',
    T3: 'bg-card text-fg-muted/60 border-line',
  };
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-bold ${styles[tier]}`}>
      {tier}
    </span>
  );
}

/** 职业徽章 */
export function ProfessionBadge({ prof }: { prof: Profession }) {
  return (
    <span className="inline-flex items-center rounded bg-panel px-2 py-0.5 text-xs text-fg-muted border border-line">
      {prof}
    </span>
  );
}

/** 位置徽章 */
export function PositionBadge({ pos }: { pos: Position }) {
  return (
    <span className="inline-flex items-center rounded bg-panel px-2 py-0.5 text-xs text-gold-light/90 border border-line">
      {pos}
    </span>
  );
}

/** 难度星级 */
export function Difficulty({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span className="text-xs text-fg-muted">
      难度 {'★'.repeat(level)}
      <span className="text-line">{'★'.repeat(3 - level)}</span>
    </span>
  );
}

/** 属性条目列表 */
export function StatList({ stats }: { stats: StatEntry[] }) {
  return (
    <ul className="space-y-1">
      {stats.map((s) => (
        <li key={s.label} className="flex items-center justify-between text-sm">
          <span className="text-fg-muted">{s.label}</span>
          <span className="font-medium text-gold-light">{s.value}</span>
        </li>
      ))}
    </ul>
  );
}

/** 返回按钮 */
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <a
      href={to}
      className="inline-flex items-center gap-1 text-sm text-fg-muted transition-colors hover:text-gold"
    >
      ← {label}
    </a>
  );
}
