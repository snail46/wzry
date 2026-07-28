import type { Inscription } from './types';

// 铭文数据库（五级为主，示例数据）
export const inscriptions: Inscription[] = [
  // ===== 红色（攻击向） =====
  { id: 'red-moon', name: '红月', color: '红', tier: 5, icon: '🔴',
    stats: [{ label: '暴击率', value: '+0.5%' }, { label: '攻击速度', value: '+0.6%' }] },
  { id: 'yi-bian', name: '异变', color: '红', tier: 5, icon: '🔴',
    stats: [{ label: '物理攻击', value: '+2' }, { label: '物理穿透', value: '+3.6' }] },
  { id: 'wu-shuang', name: '无双', color: '红', tier: 5, icon: '🔴',
    stats: [{ label: '暴击率', value: '+0.7%' }, { label: '暴击效果', value: '+3.6%' }] },
  { id: 'meng-yan', name: '梦魇', color: '红', tier: 5, icon: '🔴',
    stats: [{ label: '法术攻击', value: '+4.2' }, { label: '法术穿透', value: '+2.4' }] },
  { id: 'huo-yuan', name: '祸源', color: '红', tier: 5, icon: '🔴',
    stats: [{ label: '暴击率', value: '+1.6%' }] },

  // ===== 蓝色（防御/功能向） =====
  { id: 'shou-lie', name: '狩猎', color: '蓝', tier: 5, icon: '🔵',
    stats: [{ label: '移动速度', value: '+1%' }, { label: '攻击速度', value: '+1%' }] },
  { id: 'tiao-he', name: '调和', color: '蓝', tier: 5, icon: '🔵',
    stats: [{ label: '生命', value: '+45' }, { label: '生命回复', value: '+5.2' }, { label: '移速', value: '+0.4%' }] },
  { id: 'lun-hui', name: '轮回', color: '蓝', tier: 5, icon: '🔵',
    stats: [{ label: '法术攻击', value: '+2.4' }, { label: '法术吸血', value: '+1%' }] },
  { id: 'yin-ni', name: '隐匿', color: '蓝', tier: 5, icon: '🔵',
    stats: [{ label: '物理攻击', value: '+1.6' }, { label: '移速', value: '+1%' }] },

  // ===== 绿色（穿甲/冷却向） =====
  { id: 'ying-yan', name: '鹰眼', color: '绿', tier: 5, icon: '🟢',
    stats: [{ label: '物理攻击', value: '+0.9' }, { label: '物理穿透', value: '+6.4' }] },
  { id: 'xin-yan', name: '心眼', color: '绿', tier: 5, icon: '🟢',
    stats: [{ label: '攻击速度', value: '+0.6%' }, { label: '法术穿透', value: '+6.4' }] },
  { id: 'lian-min', name: '怜悯', color: '绿', tier: 5, icon: '🟢',
    stats: [{ label: '冷却缩减', value: '+1%' }] },
  { id: 'xian-ji', name: '献祭', color: '绿', tier: 5, icon: '🟢',
    stats: [{ label: '法术攻击', value: '+2.4' }, { label: '冷却缩减', value: '+0.7%' }] },
];

export const inscriptionMap: Record<string, Inscription> = Object.fromEntries(
  inscriptions.map((i) => [i.id, i]),
);
