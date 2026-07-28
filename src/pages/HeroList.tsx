import { useState } from 'react';
import { heroes } from '../data';
import type { Profession, Position } from '../data/types';
import HeroCard from '../components/HeroCard';

const professions: (Profession | '全部')[] = ['全部', '坦克', '战士', '刺客', '法师', '射手', '辅助'];
const positions: (Position | '全部')[] = ['全部', '对抗路', '中路', '发育路', '打野', '游走'];

export default function HeroList() {
  const [prof, setProf] = useState<Profession | '全部'>('全部');
  const [pos, setPos] = useState<Position | '全部'>('全部');
  const [keyword, setKeyword] = useState('');

  const filtered = heroes.filter((h) => {
    const matchProf = prof === '全部' || h.profession.includes(prof);
    const matchPos = pos === '全部' || h.position.includes(pos);
    const matchKw = !keyword || h.name.includes(keyword) || h.title.includes(keyword);
    return matchProf && matchPos && matchKw;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gold-light">英雄出装</h1>
        <p className="mt-1 text-sm text-fg-muted">共 {heroes.length} 位英雄，查看推荐出装、铭文搭配与打法</p>
      </div>

      {/* 搜索框 */}
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索英雄名称或称号…"
        className="mb-4 w-full rounded-lg border border-line bg-card px-4 py-2 text-fg outline-none transition focus:border-gold/50"
      />

      {/* 职业筛选 */}
      <div className="mb-3">
        <div className="mb-1 text-xs text-fg-muted">职业</div>
        <div className="flex flex-wrap gap-2">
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
      </div>

      {/* 位置筛选 */}
      <div className="mb-6">
        <div className="mb-1 text-xs text-fg-muted">位置</div>
        <div className="flex flex-wrap gap-2">
          {positions.map((p) => (
            <button
              key={p}
              onClick={() => setPos(p)}
              className={`rounded-full px-3 py-1 text-sm transition-colors ${
                pos === p ? 'bg-gold text-ink font-medium' : 'bg-card text-fg-muted border border-line hover:text-fg'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* 英雄网格 */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-fg-muted">未找到匹配的英雄</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filtered.map((h) => (
            <HeroCard key={h.id} hero={h} />
          ))}
        </div>
      )}
    </div>
  );
}
