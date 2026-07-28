// 王者荣耀辅助平台 - 数据类型定义

export type Profession = '坦克' | '战士' | '刺客' | '法师' | '射手' | '辅助';
export type Position = '对抗路' | '中路' | '发育路' | '打野' | '游走';
export type EquipCategory = '攻击' | '法术' | '防御' | '移动' | '打野';
export type Tier = 'T0' | 'T1' | 'T2' | 'T3';
export type InscriptionColor = '红' | '蓝' | '绿';
export type SkillType = '被动' | '1技能' | '2技能' | '3技能' | '4技能';

/** 英雄技能 */
export interface Skill {
  type: SkillType;
  name: string;
  desc: string;
  cooldown?: string;
}

/** 装备属性条目 */
export interface StatEntry {
  label: string;
  value: string;
}

/** 装备 */
export interface Equipment {
  id: string;
  name: string;
  category: EquipCategory;
  price: number;
  icon: string; // emoji 占位
  stats: StatEntry[];
  passive?: { name: string; desc: string };
  active?: { name: string; desc: string };
  recipe?: string[]; // 合成所需装备名称
  suitableFor?: Profession[]; // 适用职业
}

/** 铭文 */
export interface Inscription {
  id: string;
  name: string;
  color: InscriptionColor;
  tier: 1 | 2 | 3 | 4 | 5;
  icon?: string;
  stats: StatEntry[];
}

/** 推荐铭文槽（铭文页共 10 格） */
export interface InscriptionSlot {
  id: string;
  count: number;
}

/** 英雄 */
export interface Hero {
  id: string;
  name: string;
  title: string; // 称号
  profession: Profession[];
  position: Position[];
  difficulty: 1 | 2 | 3;
  icon: string; // emoji 占位
  tier: Tier;
  skills: Skill[];
  skillOrder: string; // 加点建议
  summonerSkills: string[]; // 推荐召唤师技能
  build: string[]; // 出装顺序（装备 id 数组，顺序即购买顺序）
  buildNote: string; // 出装说明
  inscriptions: InscriptionSlot[]; // 推荐铭文搭配
  tips: string; // 打法思路
}

/** 版本信息 */
export interface VersionInfo {
  version: string;
  date: string;
  highlights: string[];
}
