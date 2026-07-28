import { useParams, Link } from 'react-router-dom';
import { heroMap, inscriptionMap, equipmentMap } from '../data';
import type { InscriptionColor } from '../data/types';
import {
  BackLink,
  SectionTitle,
  TierBadge,
  ProfessionBadge,
  PositionBadge,
  Difficulty,
  StatList,
} from '../components/ui';

const colorOrder: InscriptionColor[] = ['红', '蓝', '绿'];
const colorDot: Record<InscriptionColor, string> = {
  红: 'bg-red-500',
  蓝: 'bg-blue-500',
  绿: 'bg-green-500',
};

export default function HeroDetail() {
  const { id } = useParams();
  const hero = id ? heroMap[id] : undefined;

  if (!hero) {
    return (
      <div className="py-16 text-center">
        <p className="text-fg-muted">英雄不存在</p>
        <Link to="/heroes" className="mt-4 inline-block text-gold hover:underline">
          ← 返回英雄列表
        </Link>
      </div>
    );
  }

  // 铭文按颜色分组
  const inscriptionGroups = colorOrder.map((color) => ({
    color,
    items: hero.inscriptions
      .map((slot) => ({ ...inscriptionMap[slot.id], count: slot.count }))
      .filter((i) => i && i.color === color),
  }));

  // 出装列表
  const buildItems = hero.build.map((eid) => equipmentMap[eid]).filter(Boolean);

  return (
    <div>
      <div className="mb-4">
        <BackLink to="/heroes" label="返回英雄列表" />
      </div>

      {/* 英雄头部 */}
      <div className="flex flex-col gap-4 rounded-xl border border-line bg-gradient-to-br from-card to-panel p-5 sm:flex-row sm:items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-ink text-5xl ring-2 ring-gold/40">
          {hero.icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-gold-light">{hero.name}</h1>
            <span className="text-fg-muted">{hero.title}</span>
            <TierBadge tier={hero.tier} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {hero.profession.map((p) => (
              <ProfessionBadge key={p} prof={p} />
            ))}
            {hero.position.map((p) => (
              <PositionBadge key={p} pos={p} />
            ))}
            <Difficulty level={hero.difficulty} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-fg-muted">召唤师技能：</span>
            {hero.summonerSkills.map((s) => (
              <span key={s} className="rounded bg-gold/15 px-2 py-0.5 text-xs text-gold-light border border-gold/30">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 技能 */}
      <div className="mt-6">
        <SectionTitle subtitle={hero.skillOrder}>技能介绍 · 加点建议</SectionTitle>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {hero.skills.map((sk) => (
            <div key={sk.type} className="rounded-lg border border-line bg-card p-4">
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded bg-panel px-2 py-0.5 text-xs font-medium text-gold-light border border-line">
                  {sk.type}
                </span>
                <span className="font-semibold text-fg">{sk.name}</span>
                {sk.cooldown && <span className="text-xs text-fg-muted">CD {sk.cooldown}</span>}
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{sk.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 推荐出装 */}
      <div className="mt-6">
        <SectionTitle subtitle="按购买顺序排列">推荐出装</SectionTitle>
        <div className="rounded-xl border border-line bg-card p-5">
          <div className="flex flex-wrap items-center gap-2">
            {buildItems.map((e, idx) => (
              <div key={e.id} className="flex items-center gap-2">
                <Link
                  to={`/equipment/${e.id}`}
                  title={`${e.name} · ${e.price}金`}
                  className="group flex flex-col items-center"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded bg-panel text-2xl ring-1 ring-line transition group-hover:ring-gold/50">
                    {e.icon}
                  </span>
                  <span className="mt-1 max-w-[3.5rem] truncate text-[10px] text-fg-muted group-hover:text-gold-light">
                    {e.name}
                  </span>
                </Link>
                {idx < buildItems.length - 1 && <span className="text-gold/60">→</span>}
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-lg bg-panel/60 p-3 text-sm leading-relaxed text-fg-muted">
            {hero.buildNote}
          </p>
        </div>
      </div>

      {/* 推荐铭文 */}
      <div className="mt-6">
        <SectionTitle subtitle="铭文页共 10 格，红蓝绿各色搭配">推荐铭文</SectionTitle>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {inscriptionGroups.map((g) => (
            <div key={g.color} className="rounded-xl border border-line bg-card p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${colorDot[g.color]}`} />
                <span className="font-medium text-fg">
                  {g.color}色 · {g.items.reduce((n, i) => n + i.count, 0)} 格
                </span>
              </div>
              <div className="space-y-2">
                {g.items.length === 0 ? (
                  <p className="text-xs text-fg-muted">无</p>
                ) : (
                  g.items.map((i) => (
                    <div key={i.id} className="rounded-lg bg-panel/60 p-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-fg">
                          {i.name} <span className="text-gold-light">×{i.count}</span>
                        </span>
                        <span className="text-[10px] text-fg-muted">{i.tier}级</span>
                      </div>
                      <div className="mt-1">
                        <StatList stats={i.stats} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 打法思路 */}
      <div className="mt-6">
        <SectionTitle>打法思路</SectionTitle>
        <div className="rounded-xl border border-gold/20 bg-gold/5 p-5">
          <p className="leading-relaxed text-fg">{hero.tips}</p>
        </div>
      </div>
    </div>
  );
}
