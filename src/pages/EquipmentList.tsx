import { useState } from 'react';
import { equipments } from '../data';
import type { EquipCategory } from '../data/types';
import EquipCard from '../components/EquipCard';

const categories: (EquipCategory | '全部')[] = ['全部', '攻击', '法术', '防御', '移动', '打野'];

export default function EquipmentList() {
  const [category, setCategory] = useState<EquipCategory | '全部'>('全部');
  const [keyword, setKeyword] = useState('');

  const filtered = equipments.filter((e) => {
    const matchCat = category === '全部' || e.category === category;
    const matchKw = !keyword || e.name.includes(keyword) || e.stats.some((s) => s.label.includes(keyword));
    return matchCat && matchKw;
  });

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gold-light">装备图鉴</h1>
        <p className="mt-1 text-sm text-fg-muted">共 {equipments.length} 件装备，点击查看详情、合成路径与适用英雄</p>
      </div>

      {/* 搜索框 */}
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索装备名称或属性…"
        className="mb-4 w-full rounded-lg border border-line bg-card px-4 py-2 text-fg outline-none transition focus:border-gold/50"
      />

      {/* 分类筛选 */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              category === c
                ? 'bg-gold text-ink font-medium'
                : 'bg-card text-fg-muted border border-line hover:text-fg'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* 装备列表 */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-fg-muted">未找到匹配的装备</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <EquipCard key={e.id} equip={e} />
          ))}
        </div>
      )}
    </div>
  );
}
