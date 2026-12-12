/* GTCnName — 骨骼 / 动画 / 挂点 / 组件英文原名的中文显示翻译。
 * 汉化版新增模块（原站没有）。
 * 只改显示文字：所有 option.value、数据键、动画名参数一律保持英文原值，
 * 只有 textContent / label 这类给人看的文字走这里。
 * 用法：
 *   GTCnName.track(name, 'action' | 'emote' | 'sub')  动作 / 表情 / 子动画下拉
 *   GTCnName.skin(name)                                皮肤下拉
 *   GTCnName.slot(name)                                组件列表 / 挂点槽位
 *   GTCnName.bone(name)                                挂点骨骼
 *   GTCnName.mount(boneName, slotName)                 “骨骼 · 槽位”组合显示
 * 翻不出的段保留英文原文，不瞎猜。
 */
(function (global) {
  'use strict';

  /* 整名直译（先于分段翻译命中） */
  var WHOLE = {
    'sleep_deep': '熟睡',
    'dealwithit': '墨镜酷',
    'default': '默认',
    'empty': '空',
    'none': '无',
    'idle': '待机',
    'walk4legs': '爬行',
    'salute_china': '中国敬礼',
    'bow': '鞠躬' /* 仅表情语境下整名 bow 用；动作里的 bow 仍按弓处理 */
  };

  /* 分段词典：按 _ . / 空格切分后逐段查 */
  var SEG = {
    /* 动作 */
    idle: '待机', attack: '攻击', run: '奔跑', walk: '行走', jump: '跳跃',
    die: '死亡', dead: '死亡', hit: '受击', hurt: '受击', victory: '胜利',
    win: '胜利', lose: '失败', dance: '跳舞', sleep: '睡觉', cry: '哭',
    smile: '微笑', mad: '生气', angry: '生气', blush: '脸红', skill: '技能',
    ultimate: '大招', cast: '施法', charge: '蓄力', dash: '冲刺',
    roll: '翻滚', sit: '坐', stand: '站', talk: '说话', laugh: '笑',
    sad: '难过', happy: '开心', love: '爱心', cheer: '加油', wave: '挥手',
    clap: '鼓掌', point: '指', shrug: '耸肩', nod: '点头', shake: '摇头',
    spin: '旋转', flip: '翻转', crawl: '爬', swim: '游泳', fly: '飞',
    fall: '掉落', land: '落地', stun: '眩晕', dizzy: '眩晕', fear: '害怕',
    surprise: '惊讶', shock: '震惊', confuse: '困惑', sweat: '冒汗',
    tear: '流泪', wink: '眨眼', kiss: '亲吻', hug: '拥抱', wake: '醒来',
    eat: '吃', drink: '喝', read: '读书', write: '写字', play: '玩',
    sing: '唱歌', fishing: '钓鱼', cooking: '做饭', summon: '召唤',
    transform: '变身', mount: '坐骑', ride: '骑乘', heal: '治疗',
    buff: '增益', debuff: '减益', voodoo: '巫毒', dealwithit: '墨镜酷',
    /* 武器 / 道具 */
    sword: '剑', lance: '长枪', axe: '斧', gun: '枪',
    staff: '法杖', wand: '魔杖', dagger: '匕首', knife: '刀', blade: '刀',
    hammer: '锤', shield: '盾', whip: '鞭子', chain: '链条', rope: '绳子',
    bomb: '炸弹', grenade: '手雷', rocket: '火箭', laser: '激光',
    beam: '光束', arrow: '箭', bullet: '子弹', magic: '魔法', spell: '法术',
    curse: '诅咒', bless: '祝福', potion: '药水', food: '食物',
    coin: '金币', gem: '宝石', key: '钥匙', door: '门', chest: '宝箱',
    box: '箱子', book: '书', scroll: '卷轴', flag: '旗帜', banner: '横幅',
    torch: '火把', lantern: '灯笼', candle: '蜡烛', bell: '铃铛',
    drum: '鼓', horn: '号角', flute: '笛子', harp: '竖琴', guitar: '吉他',
    piano: '钢琴', violin: '小提琴', trumpet: '小号', camera: '相机',
    phone: '电话', bow: '弓', weapon: '武器', armor: '盔甲',
    /* 方向 */
    front: '正面', back: '背面', side: '侧面', left: '左', right: '右',
    up: '上', down: '下', top: '顶部', bottom: '底部', center: '中间',
    middle: '中间', tentacle: '触手',
    /* 身体 / 部位 */
    hair: '头发', eye: '眼睛', eyes: '眼睛', mouth: '嘴', nose: '鼻子',
    neck: '脖子', shoulder: '肩膀', chest: '胸', waist: '腰', hip: '髋部',
    thigh: '大腿', knee: '膝盖', ankle: '脚踝', toe: '脚趾',
    finger: '手指', thumb: '拇指', elbow: '手肘', wrist: '手腕',
    palm: '手掌', sole: '脚底', heel: '脚跟', skin: '皮肤',
    face: '脸', body: '身体', arm: '手臂', leg: '腿', foot: '脚',
    hand: '手', head: '头', ear: '耳朵', ears: '耳朵', fang: '獠牙',
    claw: '爪子', feather: '羽毛', scale: '鳞片', fur: '毛皮',
    horn: '角', horns: '角', wing: '翅膀', wings: '翅膀', tail: '尾巴',
    boob: '胸部',
    /* 穿戴 */
    helm: '头盔', helmet: '头盔', hat: '帽子', cap: '帽子', crown: '皇冠',
    mask: '面具', glass: '眼镜', glasses: '眼镜', earring: '耳环',
    necklace: '项链', ring: '戒指', belt: '腰带', scarf: '围巾',
    tie: '领带', ribbon: '丝带', bowtie: '蝴蝶结', glove: '手套',
    gloves: '手套', boot: '靴子', boots: '靴子', shoe: '鞋', shoes: '鞋',
    sock: '袜子', socks: '袜子', dress: '裙子', skirt: '裙子',
    pants: '裤子', shirt: '上衣', jacket: '夹克', coat: '外套',
    cape: '披风', cloak: '斗篷', robe: '长袍', apron: '围裙',
    uniform: '制服', swimsuit: '泳装', pajama: '睡衣', towel: '毛巾',
    bag: '背包', backpack: '背包', pouch: '小包', cloth: '衣服',
    clothes: '衣服',
    /* 元素 / 其他 */
    star: '星星', fire: '火', ice: '冰', light: '光', dark: '暗',
    water: '水', wind: '风', earth: '土', electric: '电', poison: '毒',
    heart: '心', flower: '花', leaf: '叶子', snow: '雪', rain: '雨',
    cloud: '云', sun: '太阳', moon: '月亮', thunder: '雷', storm: '风暴',
    ghost: '幽灵', soul: '灵魂', aura: '光环', sparkle: '闪光',
    glow: '发光', shadow: '影子', effect: '特效', fx: '特效',
    base: '基础', sub: '子', emo: '表情', all: '全部',
    /* 骨骼 */
    axis: '轴', root: '根',
    /* 第二批：动作 / 武器 / 表情 / 槽位（按骨骼实测补） */
    get: '拾取', hold: '抱', loop: '循环', ready: '准备', start: '开始',
    end: '结束', reload: '装弹', combo: '连击', kick: '踢击',
    handskill: '手技', batto: '拔刀', jap: '刺拳', cyclone: '旋风',
    china: '中国', sniper: '狙击', guard: '防御', stab: '突刺',
    prostrate: '匍匐', push: '推', question: '疑问', release: '释放',
    success: '成功', cross: '交叉', throw: '投掷', throwing: '投掷',
    shoot: '射击', taunt: '嘲讽', salute: '敬礼',
    embarrassed: '尴尬', frustration: '沮丧', meditation: '冥想',
    twohand: '双手', dualgun: '双枪', dualsword: '双剑',
    gauntlet: '臂铠', handgun: '手枪', katana: '武士刀', rifle: '步枪',
    basket: '篮子', spear: '长枪',
    awesome: '太棒了', blood: '流血', burning: '燃烧', confused: '困惑',
    damaged: '受伤', doyagao: '得意', eyelight: '眼放光', greed: '贪婪',
    scared: '害怕', tired: '疲惫', vr: 'VR',
    aim: '瞄准', bodydeco: '身体装饰', helmtail: '头盔尾', item: '物品'
  };

  var DIRECTION = { front: '正面', back: '背面', side: '侧面', tentacle: '触手' };
  var PREFIX = { '[base]': '[基础]', '[sub]': '[子]', '[emo]': '[表情]', '[down]': '[倒地]' };
  var CJK = /[\u3400-\u9fff]/;

  function hasCJK(s) { return CJK.test(s); }

  /* 剥掉开头的 [xxx] 标记，返回 {prefix, rest} */
  function stripMarkers(name) {
    var prefix = '', rest = String(name == null ? '' : name);
    var m;
    while ((m = /^\[([^\]]+)\]/.exec(rest))) {
      var key = '[' + m[1] + ']';
      prefix += PREFIX[key] || ('[' + m[1] + ']');
      rest = rest.slice(m[0].length);
    }
    return { prefix: prefix, rest: rest };
  }

  function splitSegments(rest) {
    return rest.split(/[_\.\/ ]+/).filter(function (s) { return s.length > 0; });
  }

  /* weapon1 / w1 / w2 … → 武器1 / 武器2 … */
  function weaponSegment(seg) {
    var m = /^weapon(\d+)$/i.exec(seg) || /^w(\d+)$/i.exec(seg);
    return m ? ('武器' + m[1]) : null;
  }

  function translateSegment(seg, context) {
    var low = seg.toLowerCase();
    var w = weaponSegment(seg);
    if (w) return w;
    if (/^\d+$/.test(seg)) return seg; /* 纯数字保留 */
    if (context === 'bone' && low === 'b') return '骨骼';
    if (Object.hasOwn(SEG, low)) {
      if (low === 'bow' && context === 'emote') return '鞠躬';
      return SEG[low];
    }
    /* 词段末尾带数字：attack2 → 攻击2，dead1 → 死亡1，item1 → 物品1 */
    var dm = /^([A-Za-z]+)(\d+)$/.exec(seg);
    if (dm) {
      var base = translateSegment(dm[1], context);
      if (base !== dm[1]) return base + dm[2];
    }
    /* 词段末尾 R/L：legR → 腿·右，armL → 手臂·左（仅当去掉 R/L 后能翻出中文） */
    var sm = /^([A-Za-z]{2,})([RL])$/.exec(seg);
    if (sm) {
      var base2 = translateSegment(sm[1], context);
      if (base2 !== sm[1]) return base2 + '·' + (sm[2] === 'R' ? '右' : '左');
    }
    return seg; /* 翻不出保留原文 */
  }

  /* 动作 / 表情 / 子动画：方向词提到最前，词段直接拼接。
   * dance 特殊处理：dance_voodoo → 巫毒舞（dance 作后缀“舞”）；单独 dance → 跳舞。 */
  function track(name, context) {
    if (name == null || name === '') return name;
    var raw = String(name);
    var stripped = stripMarkers(raw);
    var rest = stripped.rest;
    var low = rest.toLowerCase();
    if (context === 'emote' && low === 'bow') return stripped.prefix + '鞠躬';
    /* 整名 bow 只有表情语境才是鞠躬；动作里 bow 是弓，走分段翻译 */
    if (Object.hasOwn(WHOLE, low) && !(low === 'bow' && context !== 'emote')) return stripped.prefix + WHOLE[low];
    var segs = splitSegments(rest);
    if (!segs.length) return raw;
    var hasDance = false;
    var out = [];
    var orig = [];
    var dir = '';
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i].toLowerCase();
      if (Object.hasOwn(DIRECTION, s)) { dir = DIRECTION[s]; continue; }
      if (s === 'dance') { hasDance = true; continue; }
      orig.push(s);
      out.push(translateSegment(segs[i], context));
    }
    /* 整名直译（去掉方向词后）：walk4legs_front → 爬行，salute_china → 中国敬礼 */
    var wholeKey = orig.join('_');
    if (Object.hasOwn(WHOLE, wholeKey)) return stripped.prefix + (dir || '') + WHOLE[wholeKey];
    if (hasDance) {
      if (out.length === 0 && !dir) return stripped.prefix + '跳舞';
      out.push('舞');
    }
    var joined = (dir || '') + out.join('');
    if (!hasCJK(joined) && joined === rest) return raw;
    return stripped.prefix + joined;
  }

  /* 组件 / 挂点槽位：保持原顺序，词段之间用 · 连接，方向词不提前。
   * [base]weapon1_front → [基础]武器1·正面 */
  function slot(name) {
    if (name == null || name === '') return name;
    var raw = String(name);
    var stripped = stripMarkers(raw);
    var segs = splitSegments(stripped.rest);
    if (!segs.length) return raw;
    var out = segs.map(function (s) { return translateSegment(s, 'slot'); });
    var joined = out.join('·');
    if (!hasCJK(joined) && joined === stripped.rest) return raw;
    return stripped.prefix + joined;
  }

  /* 骨骼：同 slot，但单字母 b → 骨骼 */
  function bone(name) {
    if (name == null || name === '') return name;
    var raw = String(name);
    var stripped = stripMarkers(raw);
    var segs = splitSegments(stripped.rest);
    if (!segs.length) return raw;
    var out = segs.map(function (s) { return translateSegment(s, 'bone'); });
    var joined = out.join('·');
    if (!hasCJK(joined) && joined === stripped.rest) return raw;
    return stripped.prefix + joined;
  }

  /* 皮肤：优先用游戏中文名表（GTI18n），其次分段翻译。
   * adela_noble_3 → 阿黛拉·诺布尔·3星（若名表有该角色）；default → 默认 */
  function skin(name) {
    if (name == null || name === '') return name;
    var raw = String(name);
    var low = raw.toLowerCase();
    if (Object.hasOwn(WHOLE, low)) return WHOLE[low];
    var tier = null;
    var m = /_(\d{1,2})$/.exec(raw);
    var base = raw;
    if (m) { tier = m[1]; base = raw.slice(0, -m[0].length); }
    var i18n = global.GTI18n;
    if (i18n && typeof i18n.name === 'function') {
      try {
        var zh = i18n.name(base, '');
        if (zh && hasCJK(zh)) return tier ? (zh + '·' + tier + '星') : zh;
        var zhFull = i18n.name(raw, '');
        if (zhFull && hasCJK(zhFull)) return zhFull;
      } catch (e) { /* 名表未加载时走分段翻译 */ }
    }
    var label = slot(base);
    if (label === base && !hasCJK(label)) return raw;
    return tier ? (label + '·' + tier + '星') : label;
  }

  function mount(boneName, slotName) {
    return bone(boneName) + ' · ' + slot(slotName);
  }

  global.GTCnName = {
    track: track, skin: skin, slot: slot, bone: bone, mount: mount,
    /* 供调试：直接看翻译结果 */
    translate: function (name, context) {
      if (context === 'skin') return skin(name);
      if (context === 'slot') return slot(name);
      if (context === 'bone') return bone(name);
      return track(name, context || 'action');
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
