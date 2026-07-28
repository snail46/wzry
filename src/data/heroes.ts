import type { Hero, VersionInfo } from './types';

// 英雄数据库（8 个热门英雄示例数据，出装/铭文引用对应 id）
export const heroes: Hero[] = [
  {
    id: 'libai', name: '李白', title: '青莲剑仙', profession: ['刺客'], position: ['打野'],
    difficulty: 3, icon: '🍶', tier: 'T0',
    skills: [
      { type: '被动', name: '侠客行', desc: '李白释放技能命中目标会积累剑气，4 层后进入「侠客行」状态，提升攻击力并解除大招封印。' },
      { type: '1技能', name: '将进酒', desc: '李白向指定方向突进，对路径敌人造成伤害并晕眩，5 秒内可再次释放。', cooldown: '8s' },
      { type: '2技能', name: '神来之笔', desc: '李白以自身为中心画圈，对范围内敌人造成伤害并减速，身处剑圈边缘的目标减少护甲。', cooldown: '10s' },
      { type: '3技能', name: '青莲剑歌', desc: '李白化身剑气穿梭，对范围内敌人造成多段伤害，释放期间不可被选中。（需侠客行状态）', cooldown: '14s' },
    ],
    skillOrder: '主 1 技能「将进酒」，副 2 技能「神来之笔」，有大点大。',
    summonerSkills: ['惩击'],
    build: ['patrol-blade', 'resist-boots', 'shadow-axe', 'zong-shi', 'blood-blade', 'po-jun'],
    buildNote: '巡守利刃打野发育，暗影战斧+宗师之力提供穿透与爆发，泣血续航，破军收割残血。后期可换名刀保命。',
    inscriptions: [
      { id: 'red-moon', count: 10 },
      { id: 'shou-lie', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '李白依赖技能连招进场，利用 1 技能两段突进+2 技能减速消耗，叠满被动后大招爆发收割。注意进场时机，避免被控秒杀。',
  },
  {
    id: 'diaochan', name: '貂蝉', title: '绝世舞姬', profession: ['法师'], position: ['中路'],
    difficulty: 2, icon: '💃', tier: 'T0',
    skills: [
      { type: '被动', name: '语·花印', desc: '技能命中叠加印记，满 4 层触发爆炸回复自身生命并减速敌人。' },
      { type: '1技能', name: '缘·心结', desc: '貂蝉掷出花球对路径敌人造成法术伤害，返回时再次造成伤害。', cooldown: '5s' },
      { type: '2技能', name: '缘·神印', desc: '瞬间位移并散发三枚花球攻击附近敌人，命中减少冷却。', cooldown: '10s' },
      { type: '3技能', name: '蝶·幻舞', desc: '展开法阵，在范围内大幅缩短 1、2 技能冷却时间。', cooldown: '40s' },
    ],
    skillOrder: '主 2 技能「缘·神印」，副 1 技能「缘·心结」，有大点大。',
    summonerSkills: ['净化', '闪现'],
    build: ['calm-boots', 'echo-staff', 'pain-mask', 'blood-book', 'polar-storm', 'sages-book'],
    buildNote: '冷静之靴+极寒风暴满冷却，回响+痛苦面具高频消耗，噬神之书法术吸血续航，贤者之书提升法强与血量。',
    inscriptions: [
      { id: 'meng-yan', count: 10 },
      { id: 'tiao-he', count: 10 },
      { id: 'xin-yan', count: 10 },
    ],
    tips: '貂蝉核心在于 2 技能短 CD 位移与被动真实伤害回血。团战开启大招后频繁位移输出，注意蓝量与走位，净化保命。',
  },
  {
    id: 'houyi', name: '后羿', title: '半神之弓', profession: ['射手'], position: ['发育路'],
    difficulty: 1, icon: '🏹', tier: 'T1',
    skills: [
      { type: '被动', name: '迟缓之箭', desc: '普攻命中目标降低其移速，可叠加。' },
      { type: '1技能', name: '灼日之矢', desc: '强化普攻，对前方扇形区域造成额外伤害。', cooldown: '10s' },
      { type: '2技能', name: '多重箭矢', desc: '后羿向扇形区域射出多支箭矢，造成物理伤害与减速。', cooldown: '8s' },
      { type: '3技能', name: '灼日之矢', desc: '全图支援大招，射出巨箭晕眩目标，飞行距离越远晕眩越久。', cooldown: '50s' },
    ],
    skillOrder: '主 1 技能，副 2 技能，有大点大。',
    summonerSkills: ['闪现'],
    build: ['swift-boots', 'endless-blade', 'lightning-dagger', 'blood-blade', 'star-breaker', 'ming-dao'],
    buildNote: '急速战靴+闪电匕首+无尽战刃组成暴击攻速核心，泣血续航，碎星锤打肉，名刀保命。',
    inscriptions: [
      { id: 'wu-shuang', count: 10 },
      { id: 'shou-lie', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '后羿前期安稳发育，依靠大招全图支援开团。团战站后排持续普攻输出，注意走位规避刺客切入。',
  },
  {
    id: 'kai', name: '铠', title: '不灭魔躯', profession: ['战士', '坦克'], position: ['对抗路'],
    difficulty: 2, icon: '🛡️', tier: 'T1',
    skills: [
      { type: '被动', name: '修罗之魂', desc: '铠普攻和 2 技能只命中一个目标时额外造成 50% 伤害。' },
      { type: '1技能', name: '回旋之刃', desc: '投掷刀刃造成伤害与减速，命中回复生命与移速。', cooldown: '8s' },
      { type: '2技能', name: '拔刀斩', desc: '向前挥砍造成伤害并击飞，下一次普攻冲砍。', cooldown: '7s' },
      { type: '3技能', name: '不灭魔躯', desc: '化身魔躯，提升攻击力与格挡，对周围造成持续法术伤害。', cooldown: '50s' },
    ],
    skillOrder: '主 1 技能，副 2 技能，有大点大。',
    summonerSkills: ['闪现', '终结'],
    build: ['resist-boots', 'red-lotus', 'shadow-axe', 'polar-storm', 'overlord-armor', 'po-jun'],
    buildNote: '抵抗之靴+红莲斗篷抗压，暗影战斧+极寒风暴满冷却输出，霸者重装撑血，破军提升爆发。',
    inscriptions: [
      { id: 'yi-bian', count: 10 },
      { id: 'tiao-he', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '铠单挑能力强，利用被动单挑加成。1 技能消耗回血，开大招后格挡与爆发提升，配合闪现切后排。',
  },
  {
    id: 'daji', name: '妲己', title: '魅力之狐', profession: ['法师'], position: ['中路'],
    difficulty: 1, icon: '🦊', tier: 'T2',
    skills: [
      { type: '被动', name: '失心', desc: '技能命中减少目标法术防御，可叠加 3 层。' },
      { type: '1技能', name: '灵魂冲击', desc: '妲己向指定方向释放冲击波，造成法术伤害。', cooldown: '6s' },
      { type: '2技能', name: '偶像魅力', desc: '锁定目标造成伤害并晕眩 1.5 秒。', cooldown: '10s' },
      { type: '3技能', name: '女王崇拜', desc: '释放 5 团狐火攻击附近敌人，造成法术伤害。', cooldown: '18s' },
    ],
    skillOrder: '主 1 技能，副 2 技能，有大点大。',
    summonerSkills: ['闪现'],
    build: ['arcane-boots', 'echo-staff', 'scholars-anger', 'void-staff', 'nightmare-tooth', 'hui-yue'],
    buildNote: '秘法之靴+回响之杖爆发流，博学者之怒+虚无法杖堆法强穿透，梦魇之牙克制回血，辉月保命。',
    inscriptions: [
      { id: 'meng-yan', count: 10 },
      { id: 'lun-hui', count: 10 },
      { id: 'xian-ji', count: 10 },
    ],
    tips: '妲己草丛蹲人，2 技能晕住接 1+大招一套秒杀脆皮。注意走位避免被开，辉月关键时刻保命。',
  },
  {
    id: 'luban', name: '鲁班七号', title: '无脑射手', profession: ['射手'], position: ['发育路'],
    difficulty: 1, icon: '🤖', tier: 'T1',
    skills: [
      { type: '被动', name: '火力压制', desc: '连续普攻第 5 次扫射，造成范围物理伤害（附带最大生命百分比）。' },
      { type: '1技能', name: '河豚炸弹', desc: '投掷炸弹对范围内敌人造成物理伤害与减速。', cooldown: '10s' },
      { type: '2技能', name: '无敌鲨嘴炮', desc: '向指定方向发射激光炮，击退近身敌人。', cooldown: '12s' },
      { type: '3技能', name: '空中支援', desc: '召唤飞艇轰炸目标区域，造成持续物理伤害。', cooldown: '40s' },
    ],
    skillOrder: '主 2 技能，副 1 技能，有大点大。',
    summonerSkills: ['闪现'],
    build: ['swift-boots', 'endless-blade', 'lightning-dagger', 'blood-blade', 'star-breaker', 'ming-dao'],
    buildNote: '攻速暴击流，无尽+闪电匕首为核心，泣血续航，碎星锤打坦，名刀防切。',
    inscriptions: [
      { id: 'wu-shuang', count: 10 },
      { id: 'shou-lie', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '鲁班腿短易被切，2 技能击退保命，团战靠被动扫射打坦能力强。注意站位，大招封路或消耗。',
  },
  {
    id: 'hanxin', name: '韩信', title: '国士无双', profession: ['刺客'], position: ['打野'],
    difficulty: 3, icon: '⚔️', tier: 'T1',
    skills: [
      { type: '被动', name: '杀意之枪', desc: '第 4 次普攻击飞目标，释放技能获得攻击速度提升。' },
      { type: '1技能', name: '无情冲锋', desc: '向前冲锋造成伤害并击飞，5 秒内可再次释放。', cooldown: '9s' },
      { type: '2技能', name: '背水一战', desc: '向后跳跃，下一次普攻横扫造成范围伤害。', cooldown: '9s' },
      { type: '3技能', name: '国士无双', desc: '乱舞长枪多段伤害，最后一击击飞，释放期间霸体。', cooldown: '30s' },
    ],
    skillOrder: '主 1 技能，副 2 技能，有大点大。',
    summonerSkills: ['惩击'],
    build: ['patrol-blade', 'resist-boots', 'shadow-axe', 'zong-shi', 'ming-dao', 'po-jun'],
    buildNote: '巡守利刃打野，暗影战斧+宗师之力爆发，名刀保命，破军收割。灵活出装可换泣血续航。',
    inscriptions: [
      { id: 'red-moon', count: 10 },
      { id: 'shou-lie', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '韩信机动性极强，利用 1 技能两段+2 技能位移频繁 Gank 与带线。团战切后排脆皮，大招霸体规避控制。',
  },
  {
    id: 'sunshangxiang', name: '孙尚香', title: '千金重弩', profession: ['射手'], position: ['发育路'],
    difficulty: 2, icon: '💥', tier: 'T0',
    skills: [
      { type: '被动', name: '活力迸发', desc: '每次普攻减少 1 技能冷却 0.5 秒。' },
      { type: '1技能', name: '翻滚突袭', desc: '向指定方向翻滚，强化下一次普攻为直线穿透射击，附近有敌人时增加移速。', cooldown: '5s' },
      { type: '2技能', name: '红莲爆弹', desc: '投掷爆弹造成伤害与减速，命中后标记目标，普攻附加额外伤害。', cooldown: '10s' },
      { type: '3技能', name: '究极弩炮', desc: '蓄力发射超远距离弩炮，对范围内敌人造成高额物理伤害。', cooldown: '30s' },
    ],
    skillOrder: '主 1 技能，副 2 技能，有大点大。',
    summonerSkills: ['闪现'],
    build: ['swift-boots', 'endless-blade', 'lightning-dagger', 'blood-blade', 'star-breaker', 'po-jun'],
    buildNote: '翻滚流核心：无尽+闪电匕首暴击爆发，泣血续航，碎星锤+破军打肉收割。',
    inscriptions: [
      { id: 'wu-shuang', count: 10 },
      { id: 'shou-lie', count: 10 },
      { id: 'ying-yan', count: 10 },
    ],
    tips: '孙尚香靠 1 技能翻滚强化普攻消耗，2 技能标记爆发，大招收割残血。注意翻滚方向，保持安全距离输出。',
  },
];

export const heroMap: Record<string, Hero> = Object.fromEntries(
  heroes.map((h) => [h.id, h]),
);

// 当前版本信息（示例）
export const versionInfo: VersionInfo = {
  version: 'S37 赛季更新',
  date: '2025-01',
  highlights: [
    '李白大招伤害小幅提升，打野 T0 回归',
    '孙尚香 1 技能冷却回调，发育路一姐',
    '貂蝉法术加成调整，中单持续强势',
    '部分防御装备价格调整，坦克前期更平滑',
  ],
};
