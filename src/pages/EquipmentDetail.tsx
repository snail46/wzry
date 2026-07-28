import { useParams, Link } from 'react-router-dom';
import { equipmentMap, heroes } from '../data';
import { BackLink, SectionTitle, StatList } from '../components/ui';

export default function EquipmentDetail() {
  const { id } = useParams();
  const equip = id ? equipmentMap[id] : undefined;

  if (!equip) {
    return (
      <div className="py-16 text-center">
        <p className="text-fg-muted">装备不存在</p>
        <Link to="/equipment" className="mt-4 inline-block text-gold hover:underline">
          ← 返回装备列表
        </Link>
      </div>
    );
  }

  // 查找出装中包含该装备的英雄
  const suitableHeroes = heroes.filter((h) => h.build.includes(equip.id));

  return (
    <div>
      <div className="mb-4">
        <BackLink to="/equipment" label="返回装备列表" />
      </div>

      {/* 装备头部 */}
      <div className="flex items-center gap-4 rounded-xl border border-line bg-card p-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-panel text-4xl ring-2 ring-gold/30">
          {equip.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gold-light">{equip.name}</h1>
            <span className="rounded bg-panel px-2 py-0.5 text-xs text-fg-muted border border-line">
              {equip.category}
            </span>
          </div>
          <div className="mt-2 text-lg font-medium text-gold">💰 {equip.price} 金币</div>
        </div>
      </div>

      {/* 属性 */}
      <div className="mt-6 rounded-xl border border-line bg-card p-5">
        <SectionTitle>装备属性</SectionTitle>
        <StatList stats={equip.stats} />
      </div>

      {/* 被动 / 主动 */}
      {(equip.passive || equip.active) && (
        <div className="mt-4 space-y-3">
          {equip.passive && (
            <div className="rounded-xl border border-gold/30 bg-gold/5 p-5">
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded bg-gold/20 px-2 py-0.5 text-xs font-medium text-gold-light">被动</span>
                <span className="font-semibold text-fg">{equip.passive.name}</span>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{equip.passive.desc}</p>
            </div>
          )}
          {equip.active && (
            <div className="rounded-xl border border-gold/30 bg-gold/5 p-5">
              <div className="mb-1 flex items-center gap-2">
                <span className="rounded bg-gold/20 px-2 py-0.5 text-xs font-medium text-gold-light">主动</span>
                <span className="font-semibold text-fg">{equip.active.name}</span>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{equip.active.desc}</p>
            </div>
          )}
        </div>
      )}

      {/* 合成路径 */}
      {equip.recipe && equip.recipe.length > 0 && (
        <div className="mt-4 rounded-xl border border-line bg-card p-5">
          <SectionTitle>合成路径</SectionTitle>
          <div className="flex flex-wrap items-center gap-2">
            {equip.recipe.map((r, i) => (
              <span key={r} className="flex items-center gap-2">
                <span className="rounded bg-panel px-3 py-1 text-sm text-fg border border-line">{r}</span>
                {i < equip.recipe!.length - 1 && <span className="text-gold">+</span>}
              </span>
            ))}
            <span className="text-gold">→</span>
            <span className="rounded bg-gold/15 px-3 py-1 text-sm font-medium text-gold-light border border-gold/40">
              {equip.name}
            </span>
          </div>
        </div>
      )}

      {/* 适用英雄 */}
      {suitableHeroes.length > 0 && (
        <div className="mt-4 rounded-xl border border-line bg-card p-5">
          <SectionTitle subtitle="以下英雄的推荐出装中包含此装备">适用英雄</SectionTitle>
          <div className="flex flex-wrap gap-3">
            {suitableHeroes.map((h) => (
              <Link
                key={h.id}
                to={`/heroes/${h.id}`}
                className="flex items-center gap-2 rounded-lg bg-panel px-3 py-2 transition hover:bg-gold/10"
              >
                <span className="text-xl">{h.icon}</span>
                <span className="text-sm text-fg">{h.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
