import { Link } from 'react-router-dom';
import { heroes, equipments, inscriptions, versionInfo } from '../data';
import HeroCard from '../components/HeroCard';

const features = [
  { to: '/equipment', icon: '🛡️', title: '装备图鉴', desc: `${equipments.length} 件装备详情、属性与合成路径` },
  { to: '/heroes', icon: '⚔️', title: '英雄出装', desc: `${heroes.length} 位英雄的出装、铭文与打法推荐` },
  { to: '/tier-list', icon: '🏆', title: '版本推荐', desc: '当前版本 T 度榜，上分英雄一目了然' },
];

export default function Home() {
  const topHeroes = heroes.filter((h) => h.tier === 'T0');

  return (
    <div className="space-y-8">
      {/* Hero 区 */}
      <section className="rounded-2xl border border-line bg-gradient-to-br from-panel via-card to-panel p-8 text-center">
        <div className="text-5xl">⚔️</div>
        <h1 className="mt-3 text-3xl font-bold tracking-wide text-gold-light sm:text-4xl">
          王者荣耀辅助平台
        </h1>
        <p className="mt-2 text-fg-muted">装备详情 · 版本推荐 · 英雄出装铭文</p>
        <p className="mt-4 inline-block rounded-full bg-gold/15 px-4 py-1 text-sm text-gold-light border border-gold/30">
          当前版本：{versionInfo.version}
        </p>
      </section>

      {/* 三大功能入口 */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.to}
            to={f.to}
            className="group rounded-xl border border-line bg-card p-5 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10"
          >
            <div className="text-3xl">{f.icon}</div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-lg font-semibold text-fg group-hover:text-gold-light">{f.title}</span>
              <span className="text-gold opacity-0 transition group-hover:opacity-100">→</span>
            </div>
            <p className="mt-1 text-sm text-fg-muted">{f.desc}</p>
          </Link>
        ))}
      </section>

      {/* 版本要点 */}
      <section className="rounded-xl border border-gold/20 bg-gold/5 p-5">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-fg">
          <span className="inline-block h-5 w-1 rounded bg-gold" />
          版本要点
        </h2>
        <ul className="space-y-1.5">
          {versionInfo.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-fg">
              <span className="mt-1 text-gold">◆</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* T0 推荐英雄 */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-fg">
            <span className="inline-block h-5 w-1 rounded bg-gold" />
            版本之子 · T0 推荐
          </h2>
          <Link to="/tier-list" className="text-sm text-gold hover:underline">
            查看完整榜单 →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {topHeroes.map((h) => (
            <HeroCard key={h.id} hero={h} />
          ))}
        </div>
      </section>

      {/* 数据统计 */}
      <section className="grid grid-cols-3 gap-3 text-center">
        {[
          { num: heroes.length, label: '位英雄' },
          { num: equipments.length, label: '件装备' },
          { num: inscriptions.length, label: '种铭文' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-card p-4">
            <div className="text-2xl font-bold text-gold-light">{s.num}</div>
            <div className="text-xs text-fg-muted">{s.label}</div>
          </div>
        ))}
      </section>
    </div>
  );
}
