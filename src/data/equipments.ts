import type { Equipment } from './types';

// 装备数据库（示例占位数据，结构与真实王者一致，便于后续替换）
export const equipments: Equipment[] = [
  // ===== 移动类 =====
  {
    id: 'resist-boots', name: '抵抗之靴', category: '移动', price: 710, icon: '👢',
    stats: [{ label: '韧性', value: '+35%' }, { label: '法术防御', value: '+110' }],
    passive: { name: '坚韧', desc: '受到控制效果时间减少35%。' },
    suitableFor: ['战士', '刺客', '法师', '射手'],
  },
  {
    id: 'shadow-boots', name: '影忍之足', category: '移动', price: 710, icon: '🥾',
    stats: [{ label: '物理防御', value: '+110' }, { label: '移速', value: '+60' }],
    passive: { name: '影忍', desc: '受到普通攻击伤害减少15%。' },
    suitableFor: ['坦克', '战士'],
  },
  {
    id: 'swift-boots', name: '急速战靴', category: '移动', price: 710, icon: '👟',
    stats: [{ label: '攻击速度', value: '+30%' }, { label: '移速', value: '+60' }],
    suitableFor: ['射手', '刺客'],
  },
  {
    id: 'calm-boots', name: '冷静之靴', category: '移动', price: 710, icon: '👢',
    stats: [{ label: '冷却缩减', value: '+15%' }, { label: '移速', value: '+60' }],
    passive: { name: '静谧', desc: '技能冷却时间减少15%。' },
    suitableFor: ['法师', '辅助'],
  },
  {
    id: 'arcane-boots', name: '秘法之靴', category: '移动', price: 710, icon: '👢',
    stats: [{ label: '法术穿透', value: '+75' }, { label: '移速', value: '+60' }],
    suitableFor: ['法师'],
  },

  // ===== 攻击类 =====
  {
    id: 'shadow-axe', name: '暗影战斧', category: '攻击', price: 2090, icon: '🪓',
    stats: [{ label: '物理攻击', value: '+85' }, { label: '冷却缩减', value: '+15%' }, { label: '生命', value: '+500' }],
    passive: { name: '切割', desc: '增加(50+英雄等级×8)点物理穿透。' },
    recipe: ['日冕', '力量腰带'],
    suitableFor: ['战士', '刺客'],
  },
  {
    id: 'po-jun', name: '破军', category: '攻击', price: 2950, icon: '⚔️',
    stats: [{ label: '物理攻击', value: '+180' }],
    passive: { name: '破军', desc: '对生命值低于50%的敌人造成额外30%伤害。' },
    suitableFor: ['刺客', '战士'],
  },
  {
    id: 'endless-blade', name: '无尽战刃', category: '攻击', price: 2520, icon: '🗡️',
    stats: [{ label: '物理攻击', value: '+110' }, { label: '暴击率', value: '+25%' }, { label: '暴击效果', value: '+40%' }],
    suitableFor: ['射手', '刺客'],
  },
  {
    id: 'lightning-dagger', name: '闪电匕首', category: '攻击', price: 1840, icon: '⚡',
    stats: [{ label: '攻击速度', value: '+40%' }, { label: '暴击率', value: '+25%' }, { label: '移速', value: '+5%' }],
    passive: { name: '电弧', desc: '普攻有30%几率释放连锁闪电，造成法术伤害。' },
    suitableFor: ['射手'],
  },
  {
    id: 'blood-blade', name: '泣血之刃', category: '攻击', price: 1740, icon: '🩸',
    stats: [{ label: '物理攻击', value: '+100' }],
    passive: { name: '吸血', desc: '物理吸血+25%。' },
    suitableFor: ['射手', '刺客'],
  },
  {
    id: 'ming-dao', name: '名刀·司命', category: '攻击', price: 1900, icon: '🔪',
    stats: [{ label: '物理攻击', value: '+60' }, { label: '冷却缩减', value: '+5%' }],
    passive: { name: '不屈', desc: '受到致命伤害时免疫死亡，保留1点生命，冷却90秒。' },
    suitableFor: ['刺客', '射手', '战士'],
  },
  {
    id: 'star-breaker', name: '碎星锤', category: '攻击', price: 2100, icon: '🔨',
    stats: [{ label: '物理攻击', value: '+80' }, { label: '物理穿透', value: '+40%' }],
    suitableFor: ['射手', '刺客'],
  },
  {
    id: 'zong-shi', name: '宗师之力', category: '攻击', price: 2100, icon: '🔶',
    stats: [{ label: '物理攻击', value: '+80' }, { label: '暴击率', value: '+20%' }, { label: '生命', value: '+500' }, { label: '法力', value: '+400' }],
    passive: { name: '强击', desc: '使用技能后下一次普攻额外造成物理伤害。' },
    suitableFor: ['刺客', '战士'],
  },
  {
    id: 'mo-shi', name: '末世', category: '攻击', price: 2160, icon: '🏹',
    stats: [{ label: '物理攻击', value: '+60' }, { label: '攻击速度', value: '+30%' }, { label: '物理吸血', value: '+10%' }],
    passive: { name: '破败', desc: '普攻附带目标8%当前生命值的物理伤害。' },
    suitableFor: ['射手'],
  },

  // ===== 法术类 =====
  {
    id: 'echo-staff', name: '回响之杖', category: '法术', price: 2120, icon: '🎵',
    stats: [{ label: '法术攻击', value: '+240' }, { label: '移速', value: '+7%' }],
    passive: { name: '回响', desc: '技能命中触发小范围爆炸，造成法术伤害，冷却5秒。' },
    suitableFor: ['法师'],
  },
  {
    id: 'scholars-anger', name: '博学者之怒', category: '法术', price: 2300, icon: '📕',
    stats: [{ label: '法术攻击', value: '+240' }],
    passive: { name: '毁灭', desc: '法术攻击提升35%。' },
    suitableFor: ['法师'],
  },
  {
    id: 'pain-mask', name: '痛苦面具', category: '法术', price: 2040, icon: '🎭',
    stats: [{ label: '法术攻击', value: '+140' }, { label: '冷却缩减', value: '+5%' }, { label: '生命', value: '+500' }],
    passive: { name: '折磨', desc: '技能命中造成目标当前生命8%的法术伤害，冷却3秒。' },
    suitableFor: ['法师'],
  },
  {
    id: 'void-staff', name: '虚无法杖', category: '法术', price: 2110, icon: '🪄',
    stats: [{ label: '法术攻击', value: '+240' }, { label: '法术穿透', value: '+45%' }],
    suitableFor: ['法师'],
  },
  {
    id: 'blood-book', name: '噬神之书', category: '法术', price: 2090, icon: '📗',
    stats: [{ label: '法术攻击', value: '+180' }, { label: '冷却缩减', value: '+10%' }, { label: '生命', value: '+500' }],
    passive: { name: '嗜神', desc: '法术吸血+25%。' },
    suitableFor: ['法师'],
  },
  {
    id: 'hui-yue', name: '辉月', category: '法术', price: 1990, icon: '🌙',
    stats: [{ label: '法术攻击', value: '+160' }, { label: '冷却缩减', value: '+10%' }],
    active: { name: '月之守护', desc: '主动：1.5秒内免疫所有效果，无法移动攻击，冷却90秒。' },
    suitableFor: ['法师'],
  },
  {
    id: 'nightmare-tooth', name: '梦魇之牙', category: '法术', price: 2050, icon: '🦷',
    stats: [{ label: '法术攻击', value: '+240' }, { label: '移速', value: '+5%' }],
    passive: { name: '重伤', desc: '技能命中使目标生命回复效果减少50%，持续1.5秒。' },
    suitableFor: ['法师', '辅助'],
  },
  {
    id: 'sages-book', name: '贤者之书', category: '法术', price: 2990, icon: '📖',
    stats: [{ label: '法术攻击', value: '+400' }, { label: '生命', value: '+800' }],
    passive: { name: '刻印', desc: '获得额外生命值加成。' },
    suitableFor: ['法师'],
  },

  // ===== 防御类 =====
  {
    id: 'red-lotus', name: '红莲斗篷', category: '防御', price: 1830, icon: '🔥',
    stats: [{ label: '物理防御', value: '+240' }, { label: '生命', value: '+1000' }],
    passive: { name: '献祭', desc: '每秒对周围敌人造成法术伤害。' },
    suitableFor: ['坦克', '战士'],
  },
  {
    id: 'omen', name: '不祥征兆', category: '防御', price: 2180, icon: '🛡️',
    stats: [{ label: '物理防御', value: '+270' }, { label: '生命', value: '+1200' }],
    passive: { name: '寒铁', desc: '受到攻击减少攻击者30%攻速与15%移速，持续3秒。' },
    suitableFor: ['坦克', '战士', '辅助'],
  },
  {
    id: 'witch-cloak', name: '魔女斗篷', category: '防御', price: 2090, icon: '🧥',
    stats: [{ label: '法术防御', value: '+300' }, { label: '生命', value: '+1000' }],
    passive: { name: '迷雾', desc: '脱战后获得一个吸收法术伤害的护盾。' },
    suitableFor: ['坦克', '战士', '射手'],
  },
  {
    id: 'overlord-armor', name: '霸者重装', category: '防御', price: 2370, icon: '🦾',
    stats: [{ label: '生命', value: '+2000' }],
    passive: { name: '复苏', desc: '脱战后每秒回复3%最大生命。' },
    suitableFor: ['坦克', '战士'],
  },
  {
    id: 'polar-storm', name: '极寒风暴', category: '防御', price: 1970, icon: '❄️',
    stats: [{ label: '法术防御', value: '+240' }, { label: '冷却缩减', value: '+20%' }, { label: '法力', value: '+500' }],
    passive: { name: '冰心', desc: '受到单次伤害超过当前生命10%时触发寒冰冲击，降低周围敌人攻速与移速。' },
    suitableFor: ['法师', '坦克', '辅助'],
  },
  {
    id: 'thorn-armor', name: '反伤刺甲', category: '防御', price: 1910, icon: '🌵',
    stats: [{ label: '物理防御', value: '+420' }],
    passive: { name: '荆棘', desc: '受到物理伤害时将15%伤害以法术伤害反伤给攻击者。' },
    suitableFor: ['坦克', '战士'],
  },

  // ===== 打野类 =====
  {
    id: 'patrol-blade', name: '巡守利刃', category: '打野', price: 750, icon: '🗡️',
    stats: [{ label: '对野怪伤害', value: '+25%' }, { label: '经验获取', value: '+20%' }],
    passive: { name: '狩猎', desc: '击杀野怪获得层数，提升对野怪伤害与生命。必须携带惩击购买。' },
    suitableFor: ['刺客', '战士', '坦克'],
  },
  {
    id: 'giant-grip', name: '巨人之握', category: '打野', price: 1500, icon: '✊',
    stats: [{ label: '生命', value: '+800' }, { label: '对野怪伤害', value: '+30%' }],
    passive: { name: '献祭', desc: '每秒对周围敌人造成法术伤害，击杀野怪叠加生命。' },
    suitableFor: ['坦克', '战士'],
  },
];

export const equipmentMap: Record<string, Equipment> = Object.fromEntries(
  equipments.map((e) => [e.id, e]),
);
