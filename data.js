window.FE_SYSTEMS = [
  {
    "id": "anna",
    "name": "安娜手帖榜（annasnotebook）",
    "short": "安娜",
    "desc": "annasnotebook.net 独立梯度榜（SS～D，含站内分）"
  },
  {
    "id": "game8",
    "name": "Game8 日版全程榜",
    "short": "Game8",
    "desc": "日本 Game8 全程综合强度榜（普通+困难，SS～D）"
  },
  {
    "id": "gamewith",
    "name": "GameWith 全程榜",
    "short": "GW",
    "desc": "日本 GameWith 全程强度榜（Tier 0～Tier 4）"
  },
  {
    "id": "altema",
    "name": "Altema 全程榜",
    "short": "Altema",
    "desc": "日本 Altema 全程强度榜（SSS～C）"
  },
  {
    "id": "appmedia",
    "name": "AppMedia 职能榜",
    "short": "AppMedia",
    "desc": "日本 AppMedia 角色职能综合榜（SS～C）"
  },
  {
    "id": "qiongyuan",
    "name": "穹渊全程榜（中文大佬）",
    "short": "穹渊",
    "desc": "中文社区「穹渊」全程强度榜（SS/S+/S/A/B/C）"
  },
  {
    "id": "enel",
    "name": "Enel 全程榜（欧美硬核）",
    "short": "Enel",
    "desc": "欧美硬核战棋评测者 Enel 全程榜（顶尖～不推荐）"
  },
  {
    "id": "hard_nobless",
    "name": "困难经典无加护榜（高难实测）",
    "short": "无加护",
    "desc": "高难限制玩法（困难经典不用加护）实战榜（S～D）"
  }
];

window.FE_DATA = [
  {
    "id": "chr-1",
    "name": "救世主",
    "sex": "男/女",
    "img": "images/1.webp",
    "faction": "救世主军",
    "startClass": "卫士",
    "skillsGood": [
      "枪术",
      "指挥术"
    ],
    "growthTotal": 390,
    "growth": {
      "hp": 50,
      "str": 45,
      "mag": 45,
      "spd": 45,
      "dex": 45,
      "def": 35,
      "res": 35,
      "lck": 40,
      "cha": 50
    },
    "personalSkill": {
      "name": "救世之光",
      "text": "使周围2格内敌人的「冥府加护」无效"
    },
    "bloodMarks": [
      "预言者之冠"
    ],
    "keyMagic": [
      "群体圣疗",
      "托隆"
    ],
    "recClasses": [
      "岚枪神将"
    ],
    "recruitText": "第3部（救世篇）主角，剧情自动加入。",
    "cat": "hidden",
    "tier": "SS",
    "recRoutes": [],
    "primary": "第3部",
    "costType": "剧情",
    "actionType": "free",
    "actionText": "第3部（救世篇）剧情自动加入",
    "reason": "第3部绝对真神（总成长390%，全属性均衡+双攻45），特技「救世之光」使周围2格敌人「冥府加护」无效，且自带群体圣疗与托隆。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部（救世篇）主角，剧情自动加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部（救世篇）主角，剧情自动加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部（救世篇）主角，剧情自动加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部（救世篇）主角，剧情自动加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 91,
    "annaNote": "个人特技让周围 2 格敌人的冥府加护失效，圣焰技对冥魔特攻，为第三部量身定做",
    "tiers": {
      "anna": "SS",
      "game8": "SS",
      "gamewith": "Tier 0",
      "altema": "SSS",
      "appmedia": "SS",
      "qiongyuan": "S+",
      "enel": "很强",
      "hard_nobless": "S"
    },
    "tierLevels": {
      "anna": 0,
      "game8": 0,
      "gamewith": 0,
      "altema": 0,
      "appmedia": 0,
      "qiongyuan": 0,
      "enel": 1,
      "hard_nobless": 0
    },
    "annaScore": 91,
    "weightedScore": 92,
    "weightedTier": "SS",
    "weightedLevel": 0,
    "boardCount": 8
  },
  {
    "id": "chr-4",
    "name": "凯伊",
    "sex": "男",
    "img": "images/4.webp",
    "faction": "利贝拉之风",
    "startClass": "平民",
    "skillsGood": [
      "剑术",
      "枪术",
      "马术",
      "白魔术"
    ],
    "growthTotal": 370,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 40,
      "spd": 45,
      "dex": 45,
      "def": 35,
      "res": 35,
      "lck": 40,
      "cha": 40
    },
    "personalSkill": {
      "name": "活泼",
      "text": "移动力+1"
    },
    "bloodMarks": [
      "使徒之天冠",
      "魂魄之天冠"
    ],
    "keyMagic": [
      "传送",
      "托隆"
    ],
    "recClasses": [
      "荣光骑士",
      "神鸵兵",
      "高阶墓志铭"
    ],
    "recruitText": "第1部四主角之一；选定其它主角时可在第1部通过招募加入。",
    "cat": "lord",
    "tier": "SS",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "主角",
    "actionType": "free",
    "actionText": "凯伊篇 1部1章 自动加入（他线不可招）",
    "reason": "总成长370%（力45/魔40/技45/速45）+ 双血印，特技移动力+1，还能学「传送」与托隆；GameWith Tier 1，走剑系/荣光骑士极强。",
    "routes": {
      "凯伊": {
        "type": "lord",
        "label": "本篇主角",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 81,
    "annaNote": "移动+1，三招按魔力算的范围圣焰技，第一部清场最强；第三部圣焰技被冥府加护压低伤害，改骑马拿枪剑，靠全队数一数二的机动抢位置。",
    "tiers": {
      "anna": "S",
      "game8": "SS",
      "gamewith": "Tier 1",
      "altema": "SS",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "A+"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 0,
      "gamewith": 0,
      "altema": 1,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 1
    },
    "annaScore": 81,
    "weightedScore": 86,
    "weightedTier": "SS",
    "weightedLevel": 0,
    "boardCount": 8
  },
  {
    "id": "chr-5",
    "name": "迪托利希",
    "sex": "男",
    "img": "images/5.webp",
    "faction": "拉弥努家族",
    "startClass": "平民",
    "skillsGood": [
      "剑术",
      "步兵术"
    ],
    "growthTotal": 415,
    "growth": {
      "hp": 50,
      "str": 45,
      "mag": 30,
      "spd": 50,
      "dex": 60,
      "def": 40,
      "res": 30,
      "lck": 50,
      "cha": 60
    },
    "personalSkill": {
      "name": "杀意",
      "text": "先攻战斗时，必杀+5"
    },
    "bloodMarks": [
      "永远之天冠"
    ],
    "keyMagic": [
      "沉默",
      "托隆"
    ],
    "recClasses": [
      "侍道",
      "锻造师",
      "刀剑将领"
    ],
    "recruitText": "第1部四主角之一；选定其它主角时可在第1部通过招募加入。",
    "cat": "lord",
    "tier": "SS",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "主角",
    "actionType": "free",
    "actionText": "迪托利希篇 1部1章 自动加入（他线不可招）",
    "reason": "全游戏最高总成长 415%（技60/速50/幸50/力45）+ 永远之天冠回血 + 魔剑安斯韦勒与瞬移，无争议 T0 物理单挑王。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "lord",
        "label": "本篇主角",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 91,
    "annaNote": "成长总和第一、技巧60，必杀稳，配必圣宝珠回血，单挑强。",
    "tiers": {
      "anna": "SS",
      "game8": "SS",
      "gamewith": "Tier 0",
      "altema": "SSS",
      "appmedia": "SS",
      "qiongyuan": "SS",
      "enel": "顶尖",
      "hard_nobless": "S"
    },
    "tierLevels": {
      "anna": 0,
      "game8": 0,
      "gamewith": 0,
      "altema": 0,
      "appmedia": 0,
      "qiongyuan": 0,
      "enel": 0,
      "hard_nobless": 0
    },
    "annaScore": 91,
    "weightedScore": 95,
    "weightedTier": "SS",
    "weightedLevel": 0,
    "boardCount": 8
  },
  {
    "id": "chr-6",
    "name": "赛奥朵拉",
    "sex": "女",
    "img": "images/6.webp",
    "faction": "",
    "startClass": "贵族",
    "skillsGood": [
      "枪术",
      "白魔术",
      "指挥术"
    ],
    "growthTotal": 380,
    "growth": {
      "hp": 70,
      "str": 50,
      "mag": 30,
      "spd": 40,
      "dex": 40,
      "def": 40,
      "res": 30,
      "lck": 30,
      "cha": 50
    },
    "personalSkill": {
      "name": "不退的觉悟",
      "text": "受到攻击时，有30%几率发动。受到的伤害减半"
    },
    "bloodMarks": [
      "魂魄之天冠"
    ],
    "keyMagic": [
      "远程圣疗",
      "托隆"
    ],
    "recClasses": [
      "荣光骑士",
      "卫士",
      "奥利哈铁骑"
    ],
    "recruitText": "第1部四主角之一；选定其它主角时可在第1部通过招募加入。",
    "cat": "lord",
    "tier": "S",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "主角",
    "actionType": "free",
    "actionText": "赛奥朵拉篇 1部1章 自动加入（他线不可招）",
    "reason": "总成长380%（HP70/力50/防40）+ 魂魄之天冠，特技30%受伤减半，还会远程圣疗；前排稳健、带军团兵机制（GameWith Tier 2）。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "lord",
        "label": "本篇主角",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 76,
    "annaNote": "生命成长70全员最高，有30%概率伤害减半、远程投掷圣焰战技，但初始能力差。",
    "tiers": {
      "anna": "S",
      "game8": "SS",
      "gamewith": "Tier 2",
      "altema": "SS",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 0,
      "gamewith": 1,
      "altema": 1,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 76,
    "weightedScore": 81,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-7",
    "name": "蕾达",
    "sex": "女",
    "img": "images/7.webp",
    "faction": "蔷薇风暴",
    "startClass": "平民",
    "skillsGood": [
      "剑术",
      "箭术",
      "白魔术",
      "步兵术"
    ],
    "growthTotal": 370,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 35,
      "spd": 65,
      "dex": 50,
      "def": 30,
      "res": 35,
      "lck": 25,
      "cha": 55
    },
    "personalSkill": {
      "name": "暗中袭击",
      "text": "先攻战斗时，有5%几率发动，不会受到反击"
    },
    "bloodMarks": [
      "大地之天冠"
    ],
    "keyMagic": [
      "群体圣疗"
    ],
    "recClasses": [
      "狙击手",
      "游侠",
      "森林骑士"
    ],
    "recruitText": "第1部四主角之一；选定其它主角时可在第1部通过招募加入。",
    "cat": "lord",
    "tier": "SS",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "主角",
    "actionType": "free",
    "actionText": "蕾达篇 1部1章 自动加入（他线不可招）",
    "reason": "全游最高速成长 65%（总370%/技50）+ 大地之天冠 + 群体圣疗，高闪避与多动/舞者辅助价值无可替代，无争议 T0。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [
          "他篇主角，第1部不可挖角"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "lord",
        "label": "本篇主角",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 91,
    "annaNote": "速度成长65全员最高，圣焰战技可群体加力量、一次范围再行动，是顶尖辅助。",
    "tiers": {
      "anna": "SS",
      "game8": "SS",
      "gamewith": "Tier 1",
      "altema": "SS",
      "appmedia": "SS",
      "qiongyuan": "S+",
      "enel": "顶尖",
      "hard_nobless": "S"
    },
    "tierLevels": {
      "anna": 0,
      "game8": 0,
      "gamewith": 0,
      "altema": 1,
      "appmedia": 0,
      "qiongyuan": 0,
      "enel": 0,
      "hard_nobless": 0
    },
    "annaScore": 91,
    "weightedScore": 91,
    "weightedTier": "SS",
    "weightedLevel": 0,
    "boardCount": 8
  },
  {
    "id": "chr-8",
    "name": "媞雅拉",
    "sex": "女",
    "img": "images/8.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "黑魔术",
      "白魔术",
      "指挥术"
    ],
    "growthTotal": 330,
    "growth": {
      "hp": 30,
      "str": 25,
      "mag": 45,
      "spd": 35,
      "dex": 40,
      "def": 20,
      "res": 40,
      "lck": 50,
      "cha": 45
    },
    "personalSkill": {
      "name": "军师之才",
      "text": "可对友军使用的战技射程+1"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "先知",
      "主教",
      "游唱诗人"
    ],
    "recruitText": "凯伊篇 1部1章 剧情加入；其它主角篇需招募。 凯伊外传「大逃亡」可达成其招募条件之一。",
    "cat": "home",
    "tier": "A",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "凯伊篇 1部1章免费（外线需凯伊外传+3000G）",
    "reason": "魔45/幸50，特技对友军战技射程+1，习得「远程圣疗+圣愈」的实用法系辅助。凯伊篇免费入队，外线要打外传+3000G跳过最省。",
    "routes": {
      "凯伊": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "先通关凯伊外传",
          "交涉时付 3000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "先通关凯伊外传",
          "交涉时付 3000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "先通关凯伊外传",
          "交涉时付 3000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 57,
    "annaNote": "对友军用的战技射程 +1，隔两格跳舞、远程治疗早；HP、防守很低",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "A",
      "enel": "强力",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 2,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 57,
    "weightedScore": 62,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-9",
    "name": "皮特鲁",
    "sex": "男",
    "img": "images/9.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "箭术",
      "步兵术"
    ],
    "growthTotal": 320,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 20,
      "spd": 45,
      "dex": 60,
      "def": 30,
      "res": 25,
      "lck": 35,
      "cha": 30
    },
    "personalSkill": {
      "name": "狙射",
      "text": "使用弓的战技时，射程+1"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "狙击手",
      "游侠",
      "森林骑士"
    ],
    "recruitText": "满足招募条件后完成支线「皮特鲁的要求」（艾癸娜山寻找幻之津吉）后加入。",
    "cat": "home",
    "tier": "A",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "凯伊篇 1部1章免费（外线需做「皮特鲁的要求」）",
    "reason": "技巧60/速45 + 特技「弓战技射程+1」，GameWith Tier 2 顶级狙击手/弓骑！凯伊篇开局免费入队，外线要做支线可跳过。",
    "routes": {
      "凯伊": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「皮特鲁的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「皮特鲁的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「皮特鲁的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 59,
    "annaNote": "技巧60、弓战技射程+1，凯伊篇初始可用，第一部强、第三部相对落后。",
    "tiers": {
      "anna": "A",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "可用",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 2,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 3,
      "hard_nobless": 2
    },
    "annaScore": 59,
    "weightedScore": 70,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-10",
    "name": "乌尔坦德",
    "sex": "女",
    "img": "images/10.webp",
    "faction": "",
    "startClass": "诅咒师",
    "skillsGood": [
      "枪术",
      "白魔术",
      "飞行术"
    ],
    "growthTotal": 385,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 40,
      "spd": 35,
      "dex": 40,
      "def": 35,
      "res": 45,
      "lck": 55,
      "cha": 50
    },
    "personalSkill": {
      "name": "急救",
      "text": "相邻的友军战斗后，少量回复该友军的HP"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "主教",
      "卫士",
      "圣枪师"
    ],
    "recruitText": "满足招募条件后完成支线「乌尔坦德的要求」（柯罗伊欧斯堡垒寻找装有礼物的盒子）后加入。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "凯伊篇 1部6章免费（外线需做「乌尔坦德的要求」）",
    "reason": "总成长虽高达385%，但输出与治疗均偏平庸（无远程圣疗，综合C·40分）。凯伊篇6章免费自动入队，外线要做支线直接跳过！",
    "routes": {
      "凯伊": {
        "type": "story",
        "label": "剧情免费 (1部6章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部6章",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「乌尔坦德的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「乌尔坦德的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「乌尔坦德的要求」"
        ],
        "when": "1部4章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 40,
    "annaNote": "擅长枪和白魔法，相邻队友战后回血；法术表弱，容易被其他法师替代。",
    "tiers": {
      "anna": "C",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 2,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 2
    },
    "annaScore": 40,
    "weightedScore": 54,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-11",
    "name": "法毕欧",
    "sex": "男",
    "img": "images/11.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "黑魔术",
      "指挥术"
    ],
    "growthTotal": 330,
    "growth": {
      "hp": 40,
      "str": 25,
      "mag": 50,
      "spd": 35,
      "dex": 40,
      "def": 30,
      "res": 45,
      "lck": 35,
      "cha": 30
    },
    "personalSkill": {
      "name": "唤暗",
      "text": "相邻的敌人必杀回避-5"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "先知",
      "德鲁伊"
    ],
    "recruitText": "迪托利希篇 1部1章 剧情加入；其它主角篇需招募。 迪托利希外传「被封印的过去」可达成其招募条件之一。 不可招募：凯伊篇、赛奥朵拉篇。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "迪托利希篇 1部1章免费（凯/赛不可，蕾达11章送武器）",
    "reason": "魔50/魔防45，高魔攻黑魔输出（会圣愈）。迪托利希篇开局免费加入；凯/赛不可招，蕾达篇太晚且要送达·米纳手甲，本家拿即可。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关迪托利希外传",
          "第 11 章迪托利希落败后，把他中意的武器送给他（达·米纳手甲可成功）"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [
      "达·米纳手甲"
    ],
    "consensusScore": 57,
    "annaNote": "魔力50、魔防45的黑魔法炮台，自带强力暗魔法；速度35难追击，辅助魔法少，第三部黑魔法被冥府加护压低伤害后作用变小。",
    "tiers": {
      "anna": "B",
      "game8": "S",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "强力",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 1,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 2,
      "hard_nobless": 4
    },
    "annaScore": 57,
    "weightedScore": 59,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-12",
    "name": "艾丝梅拉尔达",
    "sex": "女",
    "img": "images/12.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "枪术",
      "斧术",
      "重装术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 55,
      "str": 55,
      "mag": 20,
      "spd": 35,
      "dex": 35,
      "def": 45,
      "res": 25,
      "lck": 35,
      "cha": 30
    },
    "personalSkill": {
      "name": "怪力",
      "text": "自己装备的武器、装备品的重量降至80%"
    },
    "bloodMarks": [
      "勇气之天冠"
    ],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "铁甲骑兵",
      "要塞"
    ],
    "recruitText": "满足招募条件后接受支线「艾丝梅拉尔达的要求」（达玛森海角击败凶暴海兽）后加入。",
    "cat": "home",
    "tier": "S",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "迪托利希篇 1部2章免费（外线需做「艾丝梅拉尔达的要求」）",
    "reason": "多家榜单公认 S 级强力物理前排（综合分74，力量/HP 55 +「怪力」减重 + 勇气之天冠，投枪战技远近都能打；怕法师）。迪托利希篇2章自动入队；若蕾达篇(名6)缺前排也极推荐顺手挖！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声7 · 支援2",
        "rep": 7,
        "sup": 2,
        "diff": "高",
        "cond": [
          "先做完支线「艾丝梅拉尔达的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "story",
        "label": "剧情免费 (1部2章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部2章",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「艾丝梅拉尔达的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「艾丝梅拉尔达的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 74,
    "annaNote": "力量、HP 55 加「怪力」减重，投枪战技远近都能打；魔防低怕法师",
    "tiers": {
      "anna": "S",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 2
    },
    "annaScore": 74,
    "weightedScore": 79,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-13",
    "name": "米迦艾拉",
    "sex": "女",
    "img": "images/13.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "斧术",
      "箭术",
      "步兵术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 50,
      "str": 45,
      "mag": 30,
      "spd": 40,
      "dex": 35,
      "def": 40,
      "res": 25,
      "lck": 30,
      "cha": 40
    },
    "personalSkill": {
      "name": "身经百战的强者",
      "text": "与相邻的敌人战斗时，命中+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "群体圣疗",
      "救援"
    ],
    "recClasses": [
      "勇士",
      "战斗将领"
    ],
    "recruitText": "迪托利希篇 1部4章 剧情加入；其它主角篇需招募。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "迪托利希篇 1部4章免费（外线一律 3000G）",
    "reason": "力45/速40/防40偏中庸，会群体圣疗与救援但魔力仅30。迪托利希篇4章免费拿，外线一律要3000G，绝对别花冤枉钱。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "story",
        "label": "剧情免费 (1部4章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部4章",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 52,
    "annaNote": "HP 50、力量 45，和相邻敌人战斗命中 +10；技巧 35、魔防 25，迪托利希篇里最弱的一环",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 52,
    "weightedScore": 53,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-14",
    "name": "波拿帕尔特",
    "sex": "男",
    "img": "images/14.webp",
    "faction": "",
    "startClass": "贵族",
    "skillsGood": [
      "剑术",
      "黑魔术",
      "白魔术",
      "指挥术",
      "马术"
    ],
    "growthTotal": 350,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 45,
      "spd": 40,
      "dex": 50,
      "def": 30,
      "res": 40,
      "lck": 35,
      "cha": 40
    },
    "personalSkill": {
      "name": "出谋划策",
      "text": "相邻的友军技巧+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "沉默"
    ],
    "recClasses": [
      "先知",
      "神鸵兵",
      "德鲁伊"
    ],
    "recruitText": "赛奥朵拉篇 1部1章 剧情加入；其它主角篇需招募。 不可招募：凯伊篇、迪托利希篇、蕾达篇。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "本家限定",
    "actionType": "free",
    "actionText": "赛奥朵拉篇 1部1章专属免费（其余三线不可招）",
    "reason": "总成长350%（魔45/技50/魔防40），擅长剑/黑白魔/指挥/马术五项全能，会圣愈与沉默，特技相邻友军技巧+3。赛线专属免费。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 50,
    "annaNote": "魔力45、技巧50，命中稳，赛奥朵拉篇从1级就能养；相邻队友技巧+3，但黑白魔法都普通，队里有更强的法师时排不上。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 3,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 50,
    "weightedScore": 53,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-15",
    "name": "托比亚斯",
    "sex": "男",
    "img": "images/15.webp",
    "faction": "",
    "startClass": "贵族",
    "skillsGood": [
      "斧术",
      "马术",
      "重装术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 55,
      "str": 60,
      "mag": 15,
      "spd": 25,
      "dex": 30,
      "def": 45,
      "res": 20,
      "lck": 40,
      "cha": 35
    },
    "personalSkill": {
      "name": "大招",
      "text": "使用战技攻击时，攻击力+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "救援",
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "铁甲骑兵",
      "要塞"
    ],
    "recruitText": "赛奥朵拉篇 1部1章 剧情加入；其它主角篇需招募。 不可招募：凯伊篇、迪托利希篇、蕾达篇。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "本家限定",
    "actionType": "free",
    "actionText": "赛奥朵拉篇 1部1章专属免费（其余三线不可招）",
    "reason": "综合评 A（59分）：力60/HP55/防45，战技攻+3爆发极高且会救援（但速25偏慢）。赛奥朵拉篇1章剧情免费自带，其余三线不可招募。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 59,
    "annaNote": "力量60全员最高，战技攻击+3，35级起用战技还有30%几率伤害变1.5倍，是一击秒人最可靠的斧手；速度25、技巧30，要另外补命中。",
    "tiers": {
      "anna": "A",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "强力",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 59,
    "weightedScore": 59,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-16",
    "name": "莉利安",
    "sex": "女",
    "img": "images/16.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "箭术",
      "步兵术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 30,
      "spd": 40,
      "dex": 55,
      "def": 30,
      "res": 35,
      "lck": 50,
      "cha": 25
    },
    "personalSkill": {
      "name": "安全策略",
      "text": "战斗时，若敌人无法反击，命中+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗",
      "托隆"
    ],
    "recClasses": [
      "狙击手",
      "游侠",
      "森林骑士"
    ],
    "recruitText": "赛奥朵拉篇 1部4章 剧情加入；其它主角篇需招募。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "赛奥朵拉篇 1部4章免费（外线5000G，迪12章不在）",
    "reason": "技55/幸50 + 敌无法反击命中+10 + 远程圣疗，GameWith Tier 2 优秀弓手！赛线4章免费拿立省5000G，外线全部跳过。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援2",
        "rep": 8,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时付 5000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援2",
        "rep": 8,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时付 5000G",
          "迪托利希篇第 12 章不在，最晚第 11 章挖角（天馬騎士団（2026-11-05））"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "story",
        "label": "剧情免费 (1部4章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部4章",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援2",
        "rep": 7,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时付 5000G"
        ],
        "when": "1部5章4月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 48,
    "annaNote": "技巧55、幸运50，命中100%时攻击+5，打飞行兵和骑兵很准；弓手线练到60级能力和皮特鲁、哈尔温差不多，又没有射程加成，当补位弓手用。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "偏弱",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 1,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 4,
      "hard_nobless": 3
    },
    "annaScore": 48,
    "weightedScore": 61,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-17",
    "name": "莱桑达",
    "sex": "男",
    "img": "images/17.webp",
    "faction": "",
    "startClass": "飞驼兵",
    "skillsGood": [
      "枪术",
      "斧术",
      "马术",
      "飞行术"
    ],
    "growthTotal": 320,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 25,
      "spd": 50,
      "dex": 35,
      "def": 40,
      "res": 25,
      "lck": 30,
      "cha": 30
    },
    "personalSkill": {
      "name": "疾行攻击",
      "text": "先攻战斗时，回避+15"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "荣光骑士",
      "驭龙兵",
      "奥利哈铁骑"
    ],
    "recruitText": "赛奥朵拉篇 1部4章 剧情加入；其它主角篇需招募。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "赛奥朵拉篇 1部4章免费（外线需交铁枪×5，迪12章不在）",
    "reason": "速50/先攻回避+15，但力量40一般且骑兵降速略尴尬。赛线4章免费入队，外线要交5把铁枪(7500G)极坑，外三线必跳过！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 铁枪×5"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 铁枪×5",
          "迪托利希篇第 12 章不在，最晚第 11 章挖角（天馬騎士団（2026-11-05））"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "story",
        "label": "剧情免费 (1部4章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部4章",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 铁枪×5"
        ],
        "when": "1部5章4月",
        "hard": ""
      }
    },
    "needItems": [
      "铁枪"
    ],
    "consensusScore": 48,
    "annaNote": "先攻回避+15，35级起每打倒一人速度+2（最多+10），打顺了几乎都能追击；力量成长40，先当土匪补力量，再转驭龙兵、飞龙将领，比骑马合适。",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 2
    },
    "annaScore": 48,
    "weightedScore": 55,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-18",
    "name": "巴卡尼亚",
    "sex": "男",
    "img": "images/18.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "枪术",
      "斧术",
      "马术",
      "重装术"
    ],
    "growthTotal": 315,
    "growth": {
      "hp": 50,
      "str": 50,
      "mag": 20,
      "spd": 25,
      "dex": 40,
      "def": 45,
      "res": 20,
      "lck": 30,
      "cha": 35
    },
    "personalSkill": {
      "name": "守护骑士的职责",
      "text": "受到攻击时，将受到的伤害降至90%"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "铁甲骑兵",
      "要塞"
    ],
    "recruitText": "蕾达篇 1部1章 剧情加入；其它主角篇需招募。 蕾达外传「佯攻作战」可达成其招募条件之一。 不可招募：凯伊篇。",
    "cat": "home",
    "tier": "B",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "蕾达篇 1部1章免费（凯不可，赛/迪需蕾达外传）",
    "reason": "力50/防45、特技受伤害降至90%的硬盾，但速25偏慢且总成长315%。蕾达篇1章免费入队，外线不需折腾。",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关蕾达外传"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关蕾达外传"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 55,
    "annaNote": "受到伤害恒为 90%，重装移动 +1 能抢前线；速度、魔防低，克制关系鲜明",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "强力",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 2,
      "hard_nobless": 3
    },
    "annaScore": 55,
    "weightedScore": 58,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-19",
    "name": "西洛可",
    "sex": "男",
    "img": "images/19.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "剑术",
      "黑魔术",
      "白魔术",
      "指挥术"
    ],
    "growthTotal": 380,
    "growth": {
      "hp": 40,
      "str": 40,
      "mag": 40,
      "spd": 45,
      "dex": 50,
      "def": 35,
      "res": 35,
      "lck": 50,
      "cha": 45
    },
    "personalSkill": {
      "name": "女神的恩宠",
      "text": "战斗后，回复自己5点HP"
    },
    "bloodMarks": [
      "魂魄之天冠"
    ],
    "keyMagic": [
      "托隆",
      "群体圣疗",
      "传送"
    ],
    "recClasses": [
      "先知",
      "游唱诗人",
      "德鲁伊"
    ],
    "recruitText": "满足招募条件后完成支线「西洛可的要求」（交付诗人碑的抄本）后加入。",
    "cat": "multi",
    "tier": "S",
    "recRoutes": [
      "蕾达",
      "赛奥朵拉"
    ],
    "primary": "蕾达",
    "costType": "本家+委托",
    "actionType": "quest",
    "actionText": "蕾达1章免费；外线做支线「西洛可的要求」（赛线名5最早！）",
    "reason": "非主角 T0 顶配全能真神！总成长380%（力40/魔40/技50/速45/幸50）+ 魂魄之天冠 + 战后回5HP + 习得【传送/群体圣疗/托隆】！强烈推荐蕾+赛(名5)双线必招！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「西洛可的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「西洛可的要求」"
        ],
        "when": "1部5章4月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声5 · 支援1",
        "rep": 5,
        "sup": 1,
        "diff": "",
        "cond": [
          "先做完支线「西洛可的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 77,
    "annaNote": "剑和黑白魔法都能用，战后回复5点生命，战斗时还随机加回避，前两部怎么练都强；第三部当法师魔力偏低，60级德鲁伊约50，拿剑当前排或用全体圣疗、传送辅助更好。",
    "tiers": {
      "anna": "S",
      "game8": "SS",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 0,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 2
    },
    "annaScore": 77,
    "weightedScore": 79,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-20",
    "name": "奥琳琵娅",
    "sex": "女",
    "img": "images/20.webp",
    "faction": "",
    "startClass": "诅咒师",
    "skillsGood": [
      "斧术",
      "白魔术"
    ],
    "growthTotal": 340,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 50,
      "spd": 35,
      "dex": 35,
      "def": 30,
      "res": 40,
      "lck": 40,
      "cha": 40
    },
    "personalSkill": {
      "name": "争强好胜",
      "text": "装备魔法时，必杀+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆",
      "远程圣疗",
      "沉默",
      "雷暴"
    ],
    "recClasses": [
      "主教",
      "贤士"
    ],
    "recruitText": "满足招募条件后依次完成支线「奥琳琵娅的要求」1～3 后加入。",
    "cat": "multi",
    "tier": "A",
    "recRoutes": [
      "蕾达",
      "迪托利希"
    ],
    "primary": "蕾达",
    "costType": "本家+三连委托",
    "actionType": "quest",
    "actionText": "蕾达4章免费；外线做「奥琳琵娅的要求1～3」（迪线名6最早）",
    "reason": "魔50/魔防40 + 魔法必杀+10 + 习得【雷暴/托隆/远程圣疗/沉默】！GameWith Tier 2 超远程大炮兼奶妈。蕾达免费，想双线融合首选迪托利希篇(名6)。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「奥琳琵娅的要求1～3」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「奥琳琵娅的要求1～3」"
        ],
        "when": "1部5章4月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「奥琳琵娅的要求1～3」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "story",
        "label": "剧情免费 (1部4章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部4章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 68,
    "annaNote": "魔力50，装备魔法必杀+10，托隆、雷暴、远程圣疗、沉默、狂乱都能学，每回合都有事做；速度35、防守30，第二部起别指望靠圣吸硬扛。",
    "tiers": {
      "anna": "A",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 2,
      "gamewith": 1,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 4
    },
    "annaScore": 68,
    "weightedScore": 68,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-21",
    "name": "穆",
    "sex": "女",
    "img": "images/21.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "剑术",
      "斧术",
      "格斗术",
      "白魔术"
    ],
    "growthTotal": 365,
    "growth": {
      "hp": 50,
      "str": 50,
      "mag": 25,
      "spd": 50,
      "dex": 50,
      "def": 40,
      "res": 30,
      "lck": 30,
      "cha": 40
    },
    "personalSkill": {
      "name": "成长的预兆",
      "text": "升级时，基础能力更容易成长"
    },
    "bloodMarks": [],
    "keyMagic": [
      "传送"
    ],
    "recClasses": [
      "勇士",
      "战斗将领",
      "刃辉神将"
    ],
    "recruitText": "蕾达篇 1部1章 剧情加入；其它主角篇需招募。",
    "cat": "home",
    "tier": "A",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "本家免费",
    "actionType": "free",
    "actionText": "蕾达篇 1部1章免费（外线需交佳兰×3）",
    "reason": "总成长365%（HP50/力50/技50/速50）+ 升级更容易成长 + 甚至能学【传送】！GameWith Tier 2 顶级均衡菜刀，蕾达1章免费拿省佳兰。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 佳兰×3"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 佳兰×3"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 佳兰×3"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "story",
        "label": "剧情免费 (1部1章)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部1章",
        "hard": ""
      }
    },
    "needItems": [
      "佳兰"
    ],
    "consensusScore": 67,
    "annaNote": "个人特技让升级更容易长点，HP、力量、速度、技巧成长均为 50（防守 40、幸运 30）；初始低但大器晚成，适合多线不同职业再合并",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "S",
      "qiongyuan": "A",
      "enel": "很强",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 1,
      "qiongyuan": 2,
      "enel": 1,
      "hard_nobless": 2
    },
    "annaScore": 67,
    "weightedScore": 73,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-22",
    "name": "贝特兰",
    "sex": "男",
    "img": "images/22.webp",
    "faction": "炎之鬣",
    "startClass": "永霸神将",
    "skillsGood": [
      "剑术",
      "斧术",
      "格斗术",
      "指挥术"
    ],
    "growthTotal": 360,
    "growth": {
      "hp": 50,
      "str": 55,
      "mag": 15,
      "spd": 45,
      "dex": 50,
      "def": 45,
      "res": 20,
      "lck": 30,
      "cha": 50
    },
    "personalSkill": {
      "name": "铠葬流",
      "text": "战斗时，有5%几率发动。无视攻速进行追击"
    },
    "bloodMarks": [
      "魂魄之天冠",
      "胜者之天冠"
    ],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "勇士",
      "刀剑将领",
      "永霸神将"
    ],
    "recruitText": "隐藏角色：第1部完成「贝特兰外传」后，第3部1区分剧情加入。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部1区分",
    "costType": "隐藏(外传)",
    "actionType": "quest",
    "actionText": "第1部通关「贝特兰外传」→ 第3部1区分剧情加入",
    "reason": "GameWith Tier 1 猛男！力55/技50/速45/防45 + 双攻击血印(魂魄+胜者) + 5%无视攻速追击，第3部超强物理大核！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「贝特兰外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「贝特兰外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「贝特兰外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「贝特兰外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 68,
    "annaNote": "力量 55、技巧 50、防守 45 的全面前排，圣焰技按需加命中或回避；第三部才加入，魔防低",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 1",
      "altema": "SS",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "A+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 0,
      "altema": 1,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 1
    },
    "annaScore": 68,
    "weightedScore": 80,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-23",
    "name": "谭利穆恩",
    "sex": "男",
    "img": "images/23.webp",
    "faction": "月之谎言",
    "startClass": "",
    "skillsGood": [
      "剑术",
      "黑魔术",
      "指挥术"
    ],
    "growthTotal": 400,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 45,
      "spd": 40,
      "dex": 45,
      "def": 35,
      "res": 40,
      "lck": 60,
      "cha": 50
    },
    "personalSkill": {
      "name": "冒险王的英运",
      "text": "幸运+3"
    },
    "bloodMarks": [
      "魂魄之天冠"
    ],
    "keyMagic": [
      "远程圣疗",
      "托隆"
    ],
    "recClasses": [
      "先知",
      "神鸵兵",
      "德鲁伊"
    ],
    "recruitText": "隐藏角色：第1部完成「谭利穆恩外传」后，第3部1区分剧情加入。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部1区分",
    "costType": "隐藏(外传)",
    "actionType": "quest",
    "actionText": "第1部通关「谭利穆恩外传」→ 第3部1区分剧情加入",
    "reason": "总成长高达400%（力40/魔45/技45/速40/幸60/魔防40）+ 魂魄之天冠 + 远程圣疗/圣愈/托隆，极全面全能法师剑士！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「谭利穆恩外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「谭利穆恩外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「谭利穆恩外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「谭利穆恩外传」后，第3部1区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 76,
    "annaNote": "40级入队，圣焰战技能让一片敌人命中、攻速减半，或互换防守和魔防，不靠自身能力也好用，第三部每张图都值得带。",
    "tiers": {
      "anna": "S",
      "game8": "S",
      "gamewith": "Tier 3",
      "altema": "S",
      "appmedia": "A",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "S"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 1,
      "gamewith": 3,
      "altema": 2,
      "appmedia": 2,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 0
    },
    "annaScore": 76,
    "weightedScore": 75,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-24",
    "name": "欧露赫露",
    "sex": "女",
    "img": "images/24.webp",
    "faction": "姬金鱼草的朝露",
    "startClass": "诅咒师",
    "skillsGood": [
      "斧术",
      "黑魔术",
      "白魔术"
    ],
    "growthTotal": 365,
    "growth": {
      "hp": 30,
      "str": 60,
      "mag": 45,
      "spd": 10,
      "dex": 20,
      "def": 60,
      "res": 60,
      "lck": 20,
      "cha": 60
    },
    "personalSkill": {
      "name": "坚如磐石",
      "text": "防守+5，成为重装。无法成为骑兵、飞行兵种"
    },
    "bloodMarks": [
      "魂魄之天冠",
      "使徒之天冠"
    ],
    "keyMagic": [
      "远程圣疗",
      "群体圣疗"
    ],
    "recClasses": [
      "巨型重甲兵",
      "要塞"
    ],
    "recruitText": "隐藏角色：第1部完成「欧露赫露外传」后，第3部2区分剧情加入。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部2区分",
    "costType": "隐藏(外传)",
    "actionType": "quest",
    "actionText": "第1部通关「欧露赫露外传」→ 第3部2区分剧情加入",
    "reason": "真正的【双防天花板神坦奶】！力60/防60/魔防60/魔45 + 坚如磐石防守+5 + 双血印 + 远程圣疗/群体圣疗，GameWith Tier 1 怪物！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「欧露赫露外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「欧露赫露外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「欧露赫露外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「欧露赫露外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 76,
    "annaNote": "力量、防守、魔防成长都是 60，物魔都能扛还能自奶；速度 10 是硬伤",
    "tiers": {
      "anna": "S",
      "game8": "SS",
      "gamewith": "Tier 1",
      "altema": "SS",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 1,
      "game8": 0,
      "gamewith": 0,
      "altema": 1,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 2
    },
    "annaScore": 76,
    "weightedScore": 84,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-25",
    "name": "爱娜特莉亚",
    "sex": "女",
    "img": "images/25.webp",
    "faction": "白鸦新娘团",
    "startClass": "诅咒师",
    "skillsGood": [
      "格斗术",
      "黑魔术",
      "步兵术"
    ],
    "growthTotal": 385,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 50,
      "spd": 50,
      "dex": 45,
      "def": 35,
      "res": 40,
      "lck": 40,
      "cha": 50
    },
    "personalSkill": {
      "name": "气流功",
      "text": "回避+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆",
      "传送",
      "沉默"
    ],
    "recClasses": [
      "先知",
      "德鲁伊",
      "破拳神将"
    ],
    "recruitText": "隐藏角色：第1部完成「爱娜特莉亚外传」后，第3部2区分剧情加入。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部2区分",
    "costType": "隐藏(外传)",
    "actionType": "quest",
    "actionText": "第1部通关「爱娜特莉亚外传」→ 第3部2区分剧情加入",
    "reason": "总成长385%（魔50/速50/技45/魔防40）+ 习得【传送/托隆/沉默】，GameWith Tier 2 顶级高速法师/战术传送手！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「爱娜特莉亚外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「爱娜特莉亚外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「爱娜特莉亚外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第1部完成「爱娜特莉亚外传」后，第3部2区分剧情加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 72,
    "annaNote": "40级才入队，同转德鲁伊到60级魔力约52，比从头练的奥琳琵娅、法毕欧低6点左右；胜在速度快、裁决之剑连打两次，第三部越往后越强。",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "很强",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 1,
      "hard_nobless": 3
    },
    "annaScore": 72,
    "weightedScore": 76,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-31",
    "name": "盛托利翁",
    "sex": "男",
    "img": "images/31.webp",
    "faction": "欧若拉神殿",
    "startClass": "重装步兵",
    "skillsGood": [
      "枪术",
      "斧术",
      "重装术"
    ],
    "growthTotal": 345,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 25,
      "spd": 40,
      "dex": 50,
      "def": 50,
      "res": 30,
      "lck": 30,
      "cha": 30
    },
    "personalSkill": {
      "name": "刚玉",
      "text": "敌方阶段中，仅第1次战斗时受到攻击的伤害减半"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "要塞"
    ],
    "recruitText": "隐藏角色：第3部2区分完成支线「盛托利翁的救援请求」后，在帝都与其对话加入。",
    "cat": "hidden",
    "tier": "C",
    "recRoutes": [],
    "primary": "第3部2区分",
    "costType": "隐藏(支线)",
    "actionType": "quest",
    "actionText": "通关凯伊篇 → 第3部2区分完成支线「盛托利翁的救援请求」帝都对话加入",
    "reason": "力45/技50/防50 + 敌方阶段首战伤害减半，稳健的重装前排；也是开启 DLC 欧若拉的前置支线！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第3部2区分完成支线「盛托利翁的救援请求」后，在帝都与其对话加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第3部2区分完成支线「盛托利翁的救援请求」后，在帝都与其对话加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第3部2区分完成支线「盛托利翁的救援请求」后，在帝都与其对话加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "隐藏角色：第3部2区分完成支线「盛托利翁的救援请求」后，在帝都与其对话加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 42,
    "annaNote": "防守、技巧 50，敌方阶段第一次战斗伤害减半，开怪卡位很稳；第三部中途才来",
    "tiers": {
      "anna": "C",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 5
    },
    "annaScore": 42,
    "weightedScore": 47,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-34",
    "name": "特洛伊亚",
    "sex": "女",
    "img": "images/34.webp",
    "faction": "",
    "startClass": "武僧",
    "skillsGood": [
      "格斗术",
      "白魔术",
      "黑魔术"
    ],
    "growthTotal": 340,
    "growth": {
      "hp": 40,
      "str": 45,
      "mag": 45,
      "spd": 50,
      "dex": 40,
      "def": 30,
      "res": 30,
      "lck": 30,
      "cha": 30
    },
    "personalSkill": {
      "name": "云手",
      "text": "装备手甲时，命中+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗",
      "托隆"
    ],
    "recClasses": [
      "武僧",
      "破拳神将"
    ],
    "recruitText": "序幕1章剧情加入；第1部不可招募，第3部重新加入。",
    "cat": "hidden",
    "tier": "A",
    "recRoutes": [],
    "primary": "序幕/第3部",
    "costType": "剧情",
    "actionType": "free",
    "actionText": "序幕1章加入，第1部离队，第3部自动重归",
    "reason": "力45/魔45/速50双修高机动（习得远程圣疗/圣愈/托隆），GameWith Tier 2 强力剧情同伴。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 67,
    "annaNote": "力量、魔力都 45、速度 50 的手甲双修，专属武器对飞行特攻；只有序章和第三部能用",
    "tiers": {
      "anna": "A",
      "game8": "B",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "可用",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 3,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 3,
      "hard_nobless": 2
    },
    "annaScore": 67,
    "weightedScore": 69,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-35",
    "name": "红花",
    "sex": "女",
    "img": "images/35.webp",
    "faction": "",
    "startClass": "先知",
    "skillsGood": [
      "白魔术",
      "黑魔术"
    ],
    "growthTotal": 350,
    "growth": {
      "hp": 40,
      "str": 30,
      "mag": 45,
      "spd": 45,
      "dex": 45,
      "def": 30,
      "res": 45,
      "lck": 30,
      "cha": 40
    },
    "personalSkill": {
      "name": "朱明",
      "text": "装备魔法时，命中+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆",
      "传送",
      "雷暴"
    ],
    "recClasses": [
      "先知",
      "德鲁伊"
    ],
    "recruitText": "序幕1章剧情加入；第1部不可招募，第3部重新加入。",
    "cat": "hidden",
    "tier": "B",
    "recRoutes": [],
    "primary": "序幕/第3部",
    "costType": "剧情",
    "actionType": "free",
    "actionText": "序幕1章加入，第1部离队，第3部自动重归",
    "reason": "总成长350%（魔45/技45/速45/魔防45）+ 习得【传送+雷暴+托隆】，第3部极具战略价值的超远程传送法师！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "序幕1章剧情加入；第1部不可招募，第3部重新加入。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 58,
    "annaNote": "魔力、技巧、速度全 45、装备魔法命中 +10，黑白魔法都擅长；只有序章和第三部能用",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 4
    },
    "annaScore": 58,
    "weightedScore": 61,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-36",
    "name": "盖茨",
    "sex": "男",
    "img": "images/36.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "枪术",
      "斧术",
      "马术"
    ],
    "growthTotal": 360,
    "growth": {
      "hp": 50,
      "str": 50,
      "mag": 20,
      "spd": 40,
      "dex": 45,
      "def": 45,
      "res": 25,
      "lck": 40,
      "cha": 45
    },
    "personalSkill": {
      "name": "帮手",
      "text": "相邻的友军防守+3"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "荣光骑士",
      "铁甲骑兵",
      "奥利哈铁骑"
    ],
    "recruitText": "仅迪托利希篇可挖角：第1部 9月17日当天完成贝特兰外传「布里吉特王的亲善赛」，且贝特兰的队伍在大剑斗祭本战被淘汰（第 11 章主线迪托利希击败贝特兰，剧情自动发生），支援LV3、名声LV10，第12章（11月4日起）可挖角。 不可招募：凯伊篇、赛奥朵拉篇、蕾达篇。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "路线限定",
    "actionType": "quest",
    "actionText": "【仅迪托利希篇！】9/17贝特兰外传 → 11章主线赢贝特兰 → 12章挖",
    "reason": "全游戏唯一仅限迪托利希篇招募！总成长360%（力50/技45/防45/速40）+ 相邻友军防守+3，扎实的骑兵前排。务必盯紧9/17外传别漏！",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关贝特兰外传，且贝特兰的队伍在大剑斗祭本战被淘汰（第 11 章主线迪托利希击败贝特兰，剧情自动发生）"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 33,
    "annaNote": "力量、HP 50 的骑兵前排，相邻队友防守 +3；只能在迪托利希篇第 12 章挖，来得太晚",
    "tiers": {
      "anna": "C",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "偏弱",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 3,
      "gamewith": 3,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 4,
      "hard_nobless": 3
    },
    "annaScore": 33,
    "weightedScore": 48,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-37",
    "name": "乌修拉",
    "sex": "女",
    "img": "images/37.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "剑术",
      "箭术",
      "格斗术"
    ],
    "growthTotal": 360,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 35,
      "spd": 50,
      "dex": 50,
      "def": 35,
      "res": 30,
      "lck": 40,
      "cha": 45
    },
    "personalSkill": {
      "name": "商会理事",
      "text": "包括自己在内，周围2格内的友军可使用道具袋"
    },
    "bloodMarks": [
      "束缚之天冠"
    ],
    "keyMagic": [
      "群体圣疗"
    ],
    "recClasses": [
      "游侠",
      "探影者",
      "绝祸神将"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。 谭利穆恩外传「消失马车的秘密」可达成其招募条件之一。 不可招募：蕾达篇。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "外传+限定",
    "actionType": "quest",
    "actionText": "蕾达不可；通关「谭利穆恩外传」+ 交涉全答【是】（迪名7最早）",
    "reason": "总成长高达360%（技50/速50/幸40）+ 束缚之天冠(1.2倍伤) + 群体圣疗 + 2格开道具袋，相当实用！迪线名7最早承包（凯/赛零成本也可顺手）。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关谭利穆恩外传",
          "每个问题都答「是」"
        ],
        "when": "1部6章4月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关谭利穆恩外传",
          "每个问题都答「是」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关谭利穆恩外传",
          "每个问题都答「是」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 40,
    "annaNote": "周围 2 格队友能直接用道具袋，剑弓都擅长；力量 35，要先打谭利穆恩外传，蕾达篇挖不到",
    "tiers": {
      "anna": "C",
      "game8": "B",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "A",
      "enel": "偏弱",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 3,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 2,
      "enel": 4,
      "hard_nobless": 2
    },
    "annaScore": 40,
    "weightedScore": 45,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-38",
    "name": "迪雅各",
    "sex": "男",
    "img": "images/38.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "剑术",
      "箭术",
      "步兵术"
    ],
    "growthTotal": 330,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 20,
      "spd": 45,
      "dex": 60,
      "def": 35,
      "res": 20,
      "lck": 35,
      "cha": 30
    },
    "personalSkill": {
      "name": "保镖",
      "text": "相邻的友军战斗时，有5%几率发动，该友军不会被追击"
    },
    "bloodMarks": [],
    "keyMagic": [
      "沉默"
    ],
    "recClasses": [
      "狙击手",
      "游侠",
      "宗师射手"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。 欧露赫露外传「欧露赫露的牵挂」可达成其招募条件之一。",
    "cat": "free4",
    "tier": "B",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "赛奥朵拉",
    "costType": "通关外传",
    "actionType": "quest",
    "actionText": "外传：通关必打的「欧露赫露外传」即可零消耗招募",
    "reason": "技巧60/速45优秀狙击手（特技相邻友军防追击），只要清了必打的欧露赫露外传就能零钱零素材直接招，赛8/蕾8最早！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关欧露赫露外传"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关欧露赫露外传"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援2",
        "rep": 8,
        "sup": 2,
        "diff": "",
        "cond": [
          "先通关欧露赫露外传"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关欧露赫露外传"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 32,
    "annaNote": "技巧 60 的弓剑手，追击时命中必杀 +10；要先打欧露赫露外传才能挖，加入晚",
    "tiers": {
      "anna": "C",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "偏弱",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 2,
      "gamewith": 3,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 4,
      "hard_nobless": 2
    },
    "annaScore": 32,
    "weightedScore": 51,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-39",
    "name": "沙兰",
    "sex": "女",
    "img": "images/39.webp",
    "faction": "",
    "startClass": "平民",
    "skillsGood": [
      "枪术",
      "白魔术",
      "指挥术"
    ],
    "growthTotal": 345,
    "growth": {
      "hp": 35,
      "str": 30,
      "mag": 45,
      "spd": 35,
      "dex": 50,
      "def": 30,
      "res": 45,
      "lck": 35,
      "cha": 40
    },
    "personalSkill": {
      "name": "挽留者",
      "text": "使用「拉近」后，可使用辅助魔法"
    },
    "bloodMarks": [],
    "keyMagic": [
      "群体圣疗"
    ],
    "recClasses": [
      "主教",
      "卫士",
      "贤士"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。 爱娜特莉亚外传「被抹消者们的女王」可达成其招募条件之一。 不可招募：凯伊篇、赛奥朵拉篇。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "路线限定",
    "actionType": "quiz",
    "actionText": "【仅迪/蕾！】10章爱娜特莉亚外传 + 选：明白了→萨拉米斯国→达·米纳→搁浅的巨船",
    "reason": "凯/赛不可招募！总成长345%（魔45/技50/魔防45）+ 圣愈/群体圣疗 +「拉近」后再用辅助魔法的独特战术奶。蕾达名8比迪(10)早，蕾线承包！",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关爱娜特莉亚外传",
          "四个选项依次选「明白了」「萨拉米斯国」「达·米纳」「搁浅的巨船」",
          "爱娜特莉亚外传要到第 10 章才能完成，实际第 10 章起才能挖（迪托利希篇、蕾达篇同时期）"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "先通关爱娜特莉亚外传",
          "四个选项依次选「明白了」「萨拉米斯国」「达·米纳」「搁浅的巨船」",
          "爱娜特莉亚外传要到第 10 章才能完成，实际第 10 章起才能挖（迪托利希篇、蕾达篇同时期）"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 51,
    "annaNote": "拉近队友后还能再放辅助魔法，35级起相邻队友速度+4，会救援和全体圣疗，第三部很顶用的辅助；要先打爱娜特莉亚外传，只在两条线能挖。",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "强力",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 51,
    "weightedScore": 50,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-40",
    "name": "丹提",
    "sex": "女",
    "img": "images/40.webp",
    "faction": "",
    "startClass": "诅咒师",
    "skillsGood": [
      "白魔术",
      "指挥术",
      "黑魔术"
    ],
    "growthTotal": 320,
    "growth": {
      "hp": 30,
      "str": 30,
      "mag": 45,
      "spd": 40,
      "dex": 40,
      "def": 20,
      "res": 40,
      "lck": 45,
      "cha": 30
    },
    "personalSkill": {
      "name": "战场剧作家",
      "text": "周围2格内的友军战斗时，有该友军（魅力÷2）%几率发动，该友军必杀回避+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆",
      "雷暴"
    ],
    "recClasses": [
      "主教",
      "游唱诗人",
      "贤士"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "高额金币",
    "actionType": "gold",
    "actionText": "四线均付 8000G 全游最贵（只在最有钱的赛奥朵拉篇名6买一次）",
    "reason": "魔45、会超远程【雷暴/托隆/圣愈】，但总成长仅320且特技偏冷门；8000G买断太贵，只在名6最早且最不缺钱的赛奥朵拉篇招一次！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时付 8000G"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援2",
        "rep": 8,
        "sup": 2,
        "diff": "高",
        "cond": [
          "交涉时付 8000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时付 8000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时付 8000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 49,
    "annaNote": "周围2格队友按魅力一半的几率必避+10，35级起再加命中和必杀，还会托隆、雷暴；生命30、防守20极脆，白魔法只有治疗和冰封。",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "B",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 3,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 49,
    "weightedScore": 51,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-41",
    "name": "希蒙",
    "sex": "男",
    "img": "images/41.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "斧术",
      "步兵术"
    ],
    "growthTotal": 345,
    "growth": {
      "hp": 50,
      "str": 50,
      "mag": 20,
      "spd": 35,
      "dex": 40,
      "def": 40,
      "res": 25,
      "lck": 50,
      "cha": 35
    },
    "personalSkill": {
      "name": "死里逃生",
      "text": "自己的HP在2以上时，若受到会使HP归0的伤害，有幸运%几率发动，保留1点HP"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "勇士",
      "战斗将领"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "C",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "纯问答",
    "actionType": "quiz",
    "actionText": "交涉问答：掷硬币时选择【反面】即可零成本加入",
    "reason": "总成长345%（力50/幸50/防40，速35偏慢），特技幸运%锁1HP前排容错不错；纯选硬币反面零成本，四线顺手白嫖。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "掷硬币时选反面"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "低",
        "cond": [
          "掷硬币时选反面"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "低",
        "cond": [
          "掷硬币时选反面"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "低",
        "cond": [
          "掷硬币时选反面"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 46,
    "annaNote": "生命、力量、幸运都是50，致死伤害按幸运几率留1点HP，35级起每打倒一人幸运+2，剑和斧都擅长；速度35、魔防25，怕法师。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 3
    },
    "annaScore": 46,
    "weightedScore": 47,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-42",
    "name": "妮涅",
    "sex": "女",
    "img": "images/42.webp",
    "faction": "",
    "startClass": "士兵",
    "skillsGood": [
      "枪术",
      "白魔术",
      "马术"
    ],
    "growthTotal": 375,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 35,
      "spd": 35,
      "dex": 45,
      "def": 35,
      "res": 45,
      "lck": 50,
      "cha": 40
    },
    "personalSkill": {
      "name": "精灵之声",
      "text": "战斗时，若敌人使用魔法，命中、回避+10"
    },
    "bloodMarks": [
      "孤高之天冠"
    ],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "卫士",
      "游唱诗人",
      "圣枪师"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "A",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "素材(低)",
    "actionType": "item",
    "actionText": "辉光鱼×1：布隆提斯湖探索采集（其余三线鱼留给海都商会换巨人戒指！）",
    "reason": "总成长375%但偏水桶（速35/魔35/防35，对魔法敌+10命中回避），会远程圣疗，主流评价中游(B～A)。只在凯伊篇(名6)招一次，另外三线辉光鱼换巨人戒指更香！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 辉光鱼×1"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 辉光鱼×1"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 辉光鱼×1"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 辉光鱼×1"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [
      "辉光鱼"
    ],
    "consensusScore": 52,
    "annaNote": "魔防成长45，重装术练到B再加10点魔防，走重装线物理、魔法都扛得住；走法师线到45级防守只有17左右，一碰就倒。力量、速度平平，别当主攻。",
    "tiers": {
      "anna": "B",
      "game8": "S",
      "gamewith": "Tier 3",
      "altema": "S",
      "appmedia": "A",
      "qiongyuan": "S",
      "enel": "偏弱",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 1,
      "gamewith": 3,
      "altema": 2,
      "appmedia": 2,
      "qiongyuan": 1,
      "enel": 4,
      "hard_nobless": 3
    },
    "annaScore": 52,
    "weightedScore": 62,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-43",
    "name": "哪吒",
    "sex": "男",
    "img": "images/43.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "格斗术",
      "步兵术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 25,
      "spd": 45,
      "dex": 50,
      "def": 35,
      "res": 25,
      "lck": 30,
      "cha": 25
    },
    "personalSkill": {
      "name": "先发制人",
      "text": "先攻战斗时，有50%几率发动，攻击力+3"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "侍道",
      "探影者"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "multi",
    "tier": "B",
    "recRoutes": [
      "凯伊",
      "赛奥朵拉"
    ],
    "primary": "凯伊",
    "costType": "素材(便宜)",
    "actionType": "item",
    "actionText": "沙虫肉×3：基拉之村商店买(300G×3=900G) / 异教徒洞窟刷",
    "reason": "综合评 B（55分）：力45/技50/速45 + 先攻50%攻+3，前中期实用近战，后期略缺爆发。基拉之村900G即可买齐沙虫肉×3，凯6/赛6早挖很省事（或单选凯6一次）。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 沙虫肉×3"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 沙虫肉×3"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援2",
        "rep": 6,
        "sup": 2,
        "diff": "高",
        "cond": [
          "交涉时交出 沙虫肉×3"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 沙虫肉×3"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [
      "沙虫肉"
    ],
    "consensusScore": 55,
    "annaNote": "力量、速度45，技巧50，先攻时一半几率攻击+3，擅长剑和拳；防守35、魔防25不算耐打，挖角交涉难。",
    "tiers": {
      "anna": "B",
      "game8": "S",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "B",
      "qiongyuan": "B",
      "enel": "—",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 1,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 3,
      "qiongyuan": 3,
      "enel": 5,
      "hard_nobless": 2
    },
    "annaScore": 55,
    "weightedScore": 58,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 7
  },
  {
    "id": "chr-44",
    "name": "古扎岚",
    "sex": "男",
    "img": "images/44.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "格斗术",
      "步兵术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 20,
      "spd": 50,
      "dex": 45,
      "def": 35,
      "res": 20,
      "lck": 45,
      "cha": 30
    },
    "personalSkill": {
      "name": "随心所欲",
      "text": "战斗时，命中、回避、必杀中的一项+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "侍道",
      "刀剑将领",
      "刃辉神将"
    ],
    "recruitText": "凯伊篇 1部3章2月 剧情加入；其它主角篇需招募。",
    "cat": "free4",
    "tier": "S",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "凯伊",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "凯伊3章自动加入；其余三线零消耗直接招募",
    "reason": "HP45/力45/技45/速50/幸45 + 随心所欲(命中/回避/必杀+10)，GameWith Tier 2 / Game8 S 级近战大核！蕾达名3就能白嫖救场，四线必招！",
    "routes": {
      "凯伊": {
        "type": "story",
        "label": "剧情免费 (1部3章2月)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声3 · 支援1",
        "rep": 3,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 70,
    "annaNote": "速度50，生命、力量、技巧、幸运成长都是45，战斗时随机加命中、回避或必杀，早挖早顶用；魔防20，没有一项特别突出，第三部容易被专精的人比下去。",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 70,
    "weightedScore": 76,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-45",
    "name": "努蒂奴",
    "sex": "女",
    "img": "images/45.webp",
    "faction": "",
    "startClass": "飞驼兵",
    "skillsGood": [
      "斧术",
      "黑魔术",
      "飞行术",
      "马术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 30,
      "spd": 45,
      "dex": 40,
      "def": 30,
      "res": 25,
      "lck": 35,
      "cha": 35
    },
    "personalSkill": {
      "name": "强行突破",
      "text": "【骑兵】可穿过敌人所在的格子移动（自己为大型单位时无效）"
    },
    "bloodMarks": [],
    "keyMagic": [
      "救援",
      "托隆"
    ],
    "recClasses": [
      "驭龙兵",
      "神鸵兵",
      "游唱诗人"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "武器差价",
    "actionType": "item",
    "actionText": "青铜斧×2(迪/凯)：武器店买500G×2（避开赛/蕾线的铁斧×3！）",
    "reason": "骑兵可穿敌格+会救援，但总325%且偏斧/黑魔不够突出。只在迪托利希篇(名5)交便宜的青铜斧×2收一次，绝不给赛/蕾交铁斧×3！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声6 · 支援1",
        "rep": 6,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时交出 青铜斧×2"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声5 · 支援2",
        "rep": 5,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时交出 青铜斧×2"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁斧×3"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁斧×3"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [
      "青铜斧",
      "铁斧"
    ],
    "consensusScore": 34,
    "annaNote": "骑马时能从敌人中间穿过去，35级起地形消耗再减2，绕后突袭很灵活；力量40、防守30、魔防25，正面硬拼不如别的骑兵。",
    "tiers": {
      "anna": "C",
      "game8": "D",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 5,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 34,
    "weightedScore": 36,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-46",
    "name": "伊欧",
    "sex": "男",
    "img": "images/46.webp",
    "faction": "",
    "startClass": "轻骑兵",
    "skillsGood": [
      "枪术",
      "斧术",
      "马术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 45,
      "str": 40,
      "mag": 25,
      "spd": 35,
      "dex": 45,
      "def": 40,
      "res": 25,
      "lck": 35,
      "cha": 35
    },
    "personalSkill": {
      "name": "与爱马连携",
      "text": "【骑兵】先攻战斗时，防御力+3，必杀回避+30"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "荣光骑士",
      "奥利哈铁骑"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "金币差价",
    "actionType": "gold",
    "actionText": "巨额差价：迪托利希篇仅 800G（蕾1500G / 凯与赛高达 4000G！）",
    "reason": "力40/技45/防40/速35常规骑兵，中后期略显平庸。只在最便宜的【迪托利希篇(名3，800G)】花小钱招一次，立省3200G！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 4000G"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声3 · 支援2",
        "rep": 3,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时付 800G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 4000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声6 · 支援1",
        "rep": 6,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时付 1500G"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 38,
    "annaNote": "20级骑着罗西南入队，迪托利希篇、蕾达篇早挖转战车兵，第一部又硬又能射；力量、速度成长只有40和35，同练战车到45级力量比穆低10点左右，第三部掉队。",
    "tiers": {
      "anna": "C",
      "game8": "D",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 5,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 38,
    "weightedScore": 40,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-47",
    "name": "卡塔妮雅",
    "sex": "女",
    "img": "images/47.webp",
    "faction": "无所属",
    "startClass": "士兵",
    "skillsGood": [
      "剑术",
      "枪术",
      "飞行术"
    ],
    "growthTotal": 360,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 35,
      "spd": 55,
      "dex": 50,
      "def": 30,
      "res": 35,
      "lck": 40,
      "cha": 45
    },
    "personalSkill": {
      "name": "疾风",
      "text": "战斗时，若自己的攻速比敌人高3以上，命中+20"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗",
      "传送",
      "托隆"
    ],
    "recClasses": [
      "侍道",
      "驭龙兵",
      "圣天翼兵"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "S",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "蕾达名2教学级加入；其余三线零消耗直接招募",
    "reason": "总成长360%（速55/技50）+ 攻速差命中+20/35级回避+20 + 竟然还会【传送+远程圣疗】！GameWith Tier 2 / Game8 S 级飞行回避核，四线零成本必招！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援1",
        "rep": 8,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部6章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声2 · 支援1",
        "rep": 2,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部4章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 68,
    "annaNote": "速度 55，攻速比敌人高 3 就命中 +20，飞行回避坦；HP 和力偏低",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "强力",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 68,
    "weightedScore": 76,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 8
  },
  {
    "id": "chr-48",
    "name": "班迪兹",
    "sex": "男",
    "img": "images/48.webp",
    "faction": "",
    "startClass": "战车兵",
    "skillsGood": [
      "箭术",
      "指挥术",
      "马术"
    ],
    "growthTotal": 315,
    "growth": {
      "hp": 50,
      "str": 35,
      "mag": 20,
      "spd": 35,
      "dex": 50,
      "def": 35,
      "res": 25,
      "lck": 30,
      "cha": 35
    },
    "personalSkill": {
      "name": "车上战斗术",
      "text": "【骑兵】若自己为「战车兵」，命中+20"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "C",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "迪托利希",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "四线均零消耗（迪7 / 蕾7 较早）",
    "reason": "总成长315%（技50/速35），特技绑定战车兵命中+20，实战泛用度一般。胜在零消耗，支援刷满后顺手全拿。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援2",
        "rep": 7,
        "sup": 2,
        "diff": "",
        "cond": [],
        "when": "1部5章4月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援1",
        "rep": 8,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部7章4月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部6章5月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 35,
    "annaNote": "当战车兵时命中 +20、猛击次数 +2，是专职战车手；离开战车兵个人特技就失效",
    "tiers": {
      "anna": "C",
      "game8": "A",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "C",
      "enel": "偏弱",
      "hard_nobless": "C"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 2,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 4,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 35,
    "weightedScore": 39,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-49",
    "name": "亚历珊德拉",
    "sex": "女",
    "img": "images/49.webp",
    "faction": "",
    "startClass": "天翼兵",
    "skillsGood": [
      "剑术",
      "枪术",
      "飞行术"
    ],
    "growthTotal": 370,
    "growth": {
      "hp": 30,
      "str": 35,
      "mag": 35,
      "spd": 55,
      "dex": 45,
      "def": 30,
      "res": 40,
      "lck": 50,
      "cha": 50
    },
    "personalSkill": {
      "name": "白银的乙女",
      "text": "每有1名相邻的友军，自己的命中、回避+5"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "侍道",
      "驭龙兵",
      "刀剑将领"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "B",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "赛奥朵拉",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "四线均零消耗（赛6 / 凯7 早入队）",
    "reason": "总成长高达370%（速55/幸50/魔防40），擅长剑/枪/飞行，特技相邻友军命中回避+5；走侍道/飞马/闪电剑皆强，四线零消耗全收！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声7 · 支援2",
        "rep": 7,
        "sup": 2,
        "diff": "",
        "cond": [],
        "when": "1部7章6月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部7章5月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援1",
        "rep": 6,
        "sup": 1,
        "diff": "",
        "cond": [
          "网友反馈（2026-10-17）：现在支援 Lv1 即可挖角，疑似游戏更新后调整。旧版：过完主线才出现，此时名声刚好 LV6，来不及提前送礼提升支援，需利用重玩章节不会重置支援的 bug 提前刷支援"
        ],
        "when": "1部8章6月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部7章5月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 55,
    "annaNote": "速度 55、幸运 50 的飞行兵，身边每个队友加命中回避 +5；HP 30 很脆",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "强力",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 55,
    "weightedScore": 61,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-50",
    "name": "诺克裘拉",
    "sex": "女",
    "img": "images/50.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "斧术",
      "格斗术",
      "步兵术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 50,
      "str": 45,
      "mag": 20,
      "spd": 45,
      "dex": 40,
      "def": 40,
      "res": 20,
      "lck": 35,
      "cha": 30
    },
    "personalSkill": {
      "name": "集中",
      "text": "战斗后，回避+3（持续到下一个己方阶段）"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "勇士",
      "战斗将领"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "B",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "赛奥朵拉",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "四线均零消耗（赛3 / 凯4 极早入队）",
    "reason": "力45/速45/防40、战后回避+3，但擅长斧/格斗在后期环境略吃亏；胜在零消耗且名声门槛极低（赛3/凯4），前期顺手补战力很香。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声4 · 支援1",
        "rep": 4,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声6 · 支援1",
        "rep": 6,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声3 · 支援1",
        "rep": 3,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 54,
    "annaNote": "HP 50、力量、速度 45 的拳斧前排，三条线都很容易挖；个人特技效果小、魔防 20",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 54,
    "weightedScore": 55,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-51",
    "name": "杨界",
    "sex": "男",
    "img": "images/51.webp",
    "faction": "",
    "startClass": "诅咒师",
    "skillsGood": [
      "斧术",
      "白魔术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 50,
      "str": 30,
      "mag": 40,
      "spd": 35,
      "dex": 35,
      "def": 30,
      "res": 40,
      "lck": 40,
      "cha": 25
    },
    "personalSkill": {
      "name": "破戒僧",
      "text": "击倒敌人时，有（幸运÷2）%几率发动，将自己的HP完全回复"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆",
      "远程圣疗"
    ],
    "recClasses": [
      "主教",
      "贤士"
    ],
    "recruitText": "迪托利希篇 1部4章3月 剧情加入；其它主角篇需招募。",
    "cat": "free4",
    "tier": "B",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "迪托利希",
    "costType": "本家+问答",
    "actionType": "quiz",
    "actionText": "迪4章免费；外线问答选【乾酪】→【满月之夜】（第3题随意）",
    "reason": "魔40/魔防40 + 击杀回满血，能学【远程圣疗/圣愈/托隆】的实用副奶！迪线4章免费入队，凯伊名3纯问答就能早拿凑手数。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声3 · 支援2",
        "rep": 3,
        "sup": 2,
        "diff": "低",
        "cond": [
          "三个问题依次答「乾酪」「满月之夜」，第三题随意"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "story",
        "label": "剧情免费 (1部4章3月)",
        "rep": 0,
        "sup": 0,
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "低",
        "cond": [
          "三个问题依次答「乾酪」「满月之夜」，第三题随意"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "三个问题依次答「乾酪」「满月之夜」，第三题随意"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 47,
    "annaNote": "生命50、魔防40，打倒敌人有几率回满血，治疗里算耐打；凯伊篇第3章名声3级就能挖，早早学会远程圣疗。回复量平平，学不到全体圣疗。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 3",
      "altema": "A",
      "appmedia": "B",
      "qiongyuan": "C",
      "enel": "—",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 3,
      "altema": 3,
      "appmedia": 3,
      "qiongyuan": 4,
      "enel": 5,
      "hard_nobless": 4
    },
    "annaScore": 47,
    "weightedScore": 50,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 7
  },
  {
    "id": "chr-52",
    "name": "索绯雅",
    "sex": "女",
    "img": "images/52.webp",
    "faction": "索雷尔神殿",
    "startClass": "诅咒师",
    "skillsGood": [
      "箭术",
      "白魔术"
    ],
    "growthTotal": 315,
    "growth": {
      "hp": 35,
      "str": 30,
      "mag": 45,
      "spd": 30,
      "dex": 40,
      "def": 25,
      "res": 40,
      "lck": 30,
      "cha": 40
    },
    "personalSkill": {
      "name": "治愈的心得",
      "text": "用魔法回复友军时，回复量+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "主教",
      "贤士"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "A",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "赛奥朵拉",
    "costType": "零消耗",
    "actionType": "free",
    "actionText": "赛奥朵拉名2开局白嫖；其余三线零消耗直接招募",
    "reason": "魔45/魔防40 + 特技「治愈的心得」(回复量+10) + 习得【远程圣疗/圣愈】，GameWith Tier 2 顶级专职奶妈！四线零消耗全勤必招！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声2 · 支援1",
        "rep": 2,
        "sup": 1,
        "diff": "",
        "cond": [],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "",
        "cond": [],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 69,
    "annaNote": "回复量+10，35级起回复魔法射程+2，普通圣疗也能隔着奶，前两部最好的治疗；学不到全体圣疗，第三部会被欧露赫露、西洛可、沙兰分走位置。",
    "tiers": {
      "anna": "A",
      "game8": "S",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "S+",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 1,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 0,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 69,
    "weightedScore": 73,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-53",
    "name": "努佐",
    "sex": "男",
    "img": "images/53.webp",
    "faction": "",
    "startClass": "恶棍",
    "skillsGood": [
      "剑术",
      "箭术",
      "格斗术"
    ],
    "growthTotal": 310,
    "growth": {
      "hp": 50,
      "str": 50,
      "mag": 15,
      "spd": 55,
      "dex": 45,
      "def": 20,
      "res": 15,
      "lck": 25,
      "cha": 35
    },
    "personalSkill": {
      "name": "部族的秘技",
      "text": "战斗时，若自己的攻击对敌人有效、特效，攻击力+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "沉默",
      "托隆"
    ],
    "recClasses": [
      "狙击手",
      "游侠",
      "探影者"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "A",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "武器",
    "actionType": "item",
    "actionText": "铁弓×3：帝都/利贝拉村买(1500G) / 卡尔门塔站960G / 商会菱花×6换",
    "reason": "力50/速55极致攻速玻璃大炮（擅长剑/弓/格斗，特效攻击+3）！凯6/赛6最早入队，迪线虽省1把铁弓但名9太晚，推荐凯伊篇(名6)早挖！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声6 · 支援2",
        "rep": 6,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时交出 铁弓×3"
        ],
        "when": "1部8章7月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援1",
        "rep": 9,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时交出 铁弓×2"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援1",
        "rep": 6,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时交出 铁弓×3"
        ],
        "when": "1部9章7月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁弓×3"
        ],
        "when": "1部10章9月",
        "hard": ""
      }
    },
    "needItems": [
      "铁弓"
    ],
    "consensusScore": 57,
    "annaNote": "力量 50、速度 55 的弓手，打有效/特效目标攻击 +3；双防很低，第一部第 6 章后才来",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "S",
      "enel": "—",
      "hard_nobless": "C"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 1,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 1,
      "enel": 5,
      "hard_nobless": 4
    },
    "annaScore": 57,
    "weightedScore": 65,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 7
  },
  {
    "id": "chr-54",
    "name": "马吉迪",
    "sex": "男",
    "img": "images/54.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "斧术",
      "格斗术"
    ],
    "growthTotal": 260,
    "growth": {
      "hp": 65,
      "str": 50,
      "mag": 15,
      "spd": 20,
      "dex": 30,
      "def": 40,
      "res": 10,
      "lck": 25,
      "cha": 5
    },
    "personalSkill": {
      "name": "狂暴斧",
      "text": "装备斧时，力量+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "传送",
      "托隆"
    ],
    "recClasses": [
      "勇士",
      "战斗将领"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "D",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "凯伊",
    "costType": "纯问答",
    "actionType": "quiz",
    "actionText": "交涉问答：每个问题全部选择【需要】即可零成本加入",
    "reason": "全游最低总成长之一(260%，HP65/力50但速仅20，虽能学传送但魔15)。纯问答零消耗，凯伊名5最早，其余三线随缘白嫖。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声5 · 支援2",
        "rep": 5,
        "sup": 2,
        "diff": "低",
        "cond": [
          "每个问题都答「需要」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "每个问题都答「需要」"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "每个问题都答「需要」"
        ],
        "when": "1部6章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "低",
        "cond": [
          "每个问题都答「需要」"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 26,
    "annaNote": "生命65、力量50，用斧力量+3，35级起先攻攻击再+6，一斧很重；速度20、魔防10，容易被追击，也怕法师。",
    "tiers": {
      "anna": "C",
      "game8": "C",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "C",
      "qiongyuan": "—",
      "enel": "偏弱",
      "hard_nobless": "C"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 4,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 4,
      "qiongyuan": 5,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 26,
    "weightedScore": 32,
    "weightedTier": "D",
    "weightedLevel": 5,
    "boardCount": 7
  },
  {
    "id": "chr-55",
    "name": "札可捏",
    "sex": "男",
    "img": "images/55.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "斧术"
    ],
    "growthTotal": 285,
    "growth": {
      "hp": 40,
      "str": 30,
      "mag": 20,
      "spd": 35,
      "dex": 60,
      "def": 30,
      "res": 25,
      "lck": 30,
      "cha": 15
    },
    "personalSkill": {
      "name": "斧菜刀",
      "text": "装备斧时，命中+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "群体圣疗",
      "托隆"
    ],
    "recClasses": [
      "勇士",
      "战斗将领"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "free4",
    "tier": "D",
    "recRoutes": [
      "凯伊",
      "迪托利希",
      "赛奥朵拉",
      "蕾达"
    ],
    "primary": "赛奥朵拉",
    "costType": "10G砍价",
    "actionType": "gold",
    "actionText": "交涉砍价：前3次报价(1万→1千→100G)全拒绝，最后仅付10G！",
    "reason": "总成长285%偏低（技60补斧命中，会群体圣疗但魔仅20）。虽然面板普通，但砍价到10G等于白送，四线顺手全拿凑编队。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "低",
        "cond": [
          "前三次报价 10000G、1000G、100G 都拒绝，最后付 10G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "低",
        "cond": [
          "前三次报价 10000G、1000G、100G 都拒绝，最后付 10G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声4 · 支援1",
        "rep": 4,
        "sup": 1,
        "diff": "低",
        "cond": [
          "前三次报价 10000G、1000G、100G 都拒绝，最后付 10G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声5 · 支援2",
        "rep": 5,
        "sup": 2,
        "diff": "低",
        "cond": [
          "前三次报价 10000G、1000G、100G 都拒绝，最后付 10G"
        ],
        "when": "1部4章",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 20,
    "annaNote": "技巧60、用斧命中+10，但力量仅30，高命中补不了伤害不足。",
    "tiers": {
      "anna": "D",
      "game8": "A",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "C",
      "qiongyuan": "—",
      "enel": "不推荐",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 2,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 4,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": 20,
    "weightedScore": 32,
    "weightedTier": "D",
    "weightedLevel": 5,
    "boardCount": 7
  },
  {
    "id": "chr-56",
    "name": "哥莱亚斯",
    "sex": "男",
    "img": "images/56.webp",
    "faction": "",
    "startClass": "士兵",
    "skillsGood": [
      "斧术",
      "重装术",
      "步兵术"
    ],
    "growthTotal": 290,
    "growth": {
      "hp": 55,
      "str": 60,
      "mag": 5,
      "spd": 15,
      "dex": 30,
      "def": 50,
      "res": 20,
      "lck": 35,
      "cha": 20
    },
    "personalSkill": {
      "name": "重量级战士",
      "text": "无法成为骑兵、飞行兵种，体格+5"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "要塞"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "难拿素材",
    "actionType": "item",
    "actionText": "巨大肉×3：迪/赛/蕾去西部沙漠【沙影堡垒】刷巨人（凯伊篇无此迷宫！）",
    "reason": "总成长290%（力60/防50但速15且禁止转骑兵/飞行），纯娱乐重装。避大坑：凯伊篇无沙影堡垒，锁死【迪托利希篇(名6)】刷巨人一次搞定！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 巨大肉×3"
        ],
        "when": "1部4章3月",
        "hard": "要交巨大肉×3，凯伊篇没有沙影堡垒（巨人掉落），只能靠海都阿雷库托兑换、商人或高级肉箱，实际难度可能高于名声要求"
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 巨大肉×3"
        ],
        "when": "1部4章3月",
        "hard": "要交巨大肉×3，主要靠沙影堡垒击败巨人掉落（或海都阿雷库托兑换、高级肉箱），实际难度可能高于名声要求"
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 巨大肉×3"
        ],
        "when": "1部5章3月",
        "hard": "要交巨大肉×3，主要靠沙影堡垒击败巨人掉落（或海都阿雷库托兑换、高级肉箱），实际难度可能高于名声要求"
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "交涉时交出 巨大肉×3"
        ],
        "when": "1部4章3月",
        "hard": "要交巨大肉×3，主要靠沙影堡垒击败巨人掉落（或海都阿雷库托兑换、高级肉箱），实际难度可能高于名声要求"
      }
    },
    "needItems": [
      "巨大肉"
    ],
    "consensusScore": 51,
    "annaNote": "力量60、防守50，物理很硬；速度15、魔防低，第三部面对法师吃亏。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "S",
      "appmedia": "SS",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 1,
      "altema": 2,
      "appmedia": 0,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 51,
    "weightedScore": 61,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-57",
    "name": "杰斯塔",
    "sex": "男",
    "img": "images/57.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "步兵术",
      "箭术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 15,
      "spd": 60,
      "dex": 45,
      "def": 35,
      "res": 25,
      "lck": 40,
      "cha": 40
    },
    "personalSkill": {
      "name": "瞬转",
      "text": "使用「替换」后，防守+3（持续到下一个己方阶段）"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "侍道",
      "游侠",
      "探影者"
    ],
    "recruitText": "满足招募条件后依次完成支线「杰斯塔的要求」1～3 后加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "迪托利希"
    ],
    "primary": "迪托利希",
    "costType": "三连委托",
    "actionType": "quest",
    "actionText": "支线：完成打怪三连「杰斯塔的要求1～3」（迪名6最早最顺路）",
    "reason": "速度60%/技45高速剑弓手（甚至会远程圣疗），但三连打怪支线太繁琐！只在名声最低且本身多刷遭遇战的【迪托利希篇(名6)】做一次即可。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「杰斯塔的要求1～3」"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「杰斯塔的要求1～3」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「杰斯塔的要求1～3」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "",
        "cond": [
          "先做完支线「杰斯塔的要求1～3」"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 44,
    "annaNote": "速度60，回避成功的那场战斗攻击+5，又快又能躲；力量35伤害偏低，挖他要做三个委托，来得也晚。",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 4",
      "altema": "B",
      "appmedia": "B",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 4,
      "altema": 4,
      "appmedia": 3,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 2
    },
    "annaScore": 44,
    "weightedScore": 49,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-58",
    "name": "露露蒂雅",
    "sex": "女",
    "img": "images/58.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "枪术",
      "步兵术"
    ],
    "growthTotal": 305,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 20,
      "spd": 55,
      "dex": 45,
      "def": 30,
      "res": 20,
      "lck": 30,
      "cha": 30
    },
    "personalSkill": {
      "name": "迅隼",
      "text": "先攻战斗时，攻速+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "侍道",
      "圣天翼兵"
    ],
    "recruitText": "满足招募条件后完成支线「露露蒂雅的要求」（卡里亚涅拉港打听消息）后加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "支线委托",
    "actionType": "quest",
    "actionText": "支线：完成「露露蒂雅的要求」（赛7 / 蕾7 最早，选蕾达做一次）",
    "reason": "速55/先攻攻速+3，但总成长仅305%且不擅长飞行，定位被罗蕾塔(330%/飞行/回避+10)全面压制。在蕾达篇(名7)做一次支线拿图鉴即可。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「露露蒂雅的要求」"
        ],
        "when": "1部6章4月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「露露蒂雅的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「露露蒂雅的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「露露蒂雅的要求」"
        ],
        "when": "1部5章4月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 45,
    "annaNote": "速度55，先攻攻速+3，35级起能追击时回避+20，又快又能躲；力量35、魔防20，成长总和只有305，要先补力量。",
    "tiers": {
      "anna": "B",
      "game8": "B",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 3,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 45,
    "weightedScore": 50,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-59",
    "name": "绯亚娜",
    "sex": "女",
    "img": "images/59.webp",
    "faction": "",
    "startClass": "诅咒师",
    "skillsGood": [
      "白魔术",
      "黑魔术",
      "马术"
    ],
    "growthTotal": 320,
    "growth": {
      "hp": 30,
      "str": 35,
      "mag": 55,
      "spd": 30,
      "dex": 40,
      "def": 20,
      "res": 45,
      "lck": 25,
      "cha": 40
    },
    "personalSkill": {
      "name": "淑光",
      "text": "用魔法回复友军时，有幸运%几率发动，不消耗魔法的使用次数"
    },
    "bloodMarks": [
      "再生之天冠"
    ],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "先知",
      "主教",
      "游唱诗人"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "金币",
    "actionType": "gold",
    "actionText": "四线均付 3000G（蕾达篇名5最早，其余三线跳过省钱）",
    "reason": "魔力55极高但不会远程圣疗、速度仅30且纸糊防御，多家榜单偏低（综合C·31分）。四线均要3000G，只在名声最早的蕾达篇(名5)招一次拿图鉴最省心！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "1部5章4月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 31,
    "annaNote": "魔力 55 全员最高，治疗按幸运概率不耗次数；速度 30、幸运 25，法术表贫乏",
    "tiers": {
      "anna": "C",
      "game8": "C",
      "gamewith": "Tier 4",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 4,
      "gamewith": 4,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 31,
    "weightedScore": 41,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-60",
    "name": "大刀",
    "sex": "男",
    "img": "images/60.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "斧术",
      "重装术"
    ],
    "growthTotal": 310,
    "growth": {
      "hp": 50,
      "str": 55,
      "mag": 20,
      "spd": 30,
      "dex": 35,
      "def": 45,
      "res": 20,
      "lck": 25,
      "cha": 30
    },
    "personalSkill": {
      "name": "孤注一掷",
      "text": "战斗时，若自己和敌人都无法追击，自己的攻击力+5"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "巨型重甲兵",
      "要塞"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "素材",
    "actionType": "item",
    "actionText": "柯夏鲁雀鳝×2：柯夏鲁湖 / 阿尔西内乌斯大桥 / 佐托湖探索采集",
    "reason": "综合评 A（58分）：HP50/力55/防45、无法追击时攻+5，前排爆发意外扎实（但速30怕魔法）。四线均需柯夏鲁雀鳝×2，推荐赛奥朵拉篇(名5)或蕾达篇(名5)早挖。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 柯夏鲁雀鳝×2"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 柯夏鲁雀鳝×2"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声5 · 支援2",
        "rep": 5,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时交出 柯夏鲁雀鳝×2"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声5 · 支援2",
        "rep": 5,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时交出 柯夏鲁雀鳝×2"
        ],
        "when": "1部5章4月",
        "hard": ""
      }
    },
    "needItems": [
      "柯夏鲁雀鳝"
    ],
    "consensusScore": 58,
    "annaNote": "力量55、防守45，双方都不能追击时攻击+5，35级起按力量一半的几率伤害变1.5倍，早挖就能扛能秒；速度30、魔防20，躲着法师走。",
    "tiers": {
      "anna": "A",
      "game8": "C",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "A"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 4,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 2
    },
    "annaScore": 58,
    "weightedScore": 49,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-61",
    "name": "哈尔温",
    "sex": "女",
    "img": "images/61.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "箭术",
      "马术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 30,
      "spd": 45,
      "dex": 60,
      "def": 30,
      "res": 25,
      "lck": 40,
      "cha": 35
    },
    "personalSkill": {
      "name": "适应",
      "text": "战斗后，命中+2（最多+30）（持续到战斗结束）"
    },
    "bloodMarks": [],
    "keyMagic": [
      "救援"
    ],
    "recClasses": [
      "森林骑士",
      "弓骑士"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "赛奥朵拉"
    ],
    "primary": "赛奥朵拉",
    "costType": "难拿素材",
    "actionType": "item",
    "actionText": "椰枣×10：赛/蕾/迪去【拜纳绿洲】商店一次买齐(30G×10=300G)！",
    "reason": "技60/速45 + 越打命中越高 + 会救援，但力35略软。避大坑：凯伊篇地图采不到椰枣，改在【赛奥朵拉篇(名7)】去拜纳绿洲300G秒买最省事！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 椰枣×10"
        ],
        "when": "",
        "hard": "要交椰枣×10，凯伊篇地图上采不到椰枣。可用读档法：到利贝拉村道具店（步行可到）先手动存档，再买蔬菜箱打开（店里有 3 个），没开到椰枣就读档重买；开到后找块空地种下，就能收获 10 个椰枣。存档一定要在购买之前：东西进背包后就固定了，只有购买这一步是随机的（网友 omo 分享）"
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 椰枣×10"
        ],
        "when": "1部4章3月",
        "hard": "要交椰枣×10，椰枣只在西部沙漠一带采得到（或拜纳绿洲购买），实际难度可能高于名声要求"
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 椰枣×10"
        ],
        "when": "1部5章3月",
        "hard": "要交椰枣×10，椰枣只在西部沙漠一带采得到（或拜纳绿洲购买），实际难度可能高于名声要求"
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 椰枣×10"
        ],
        "when": "1部5章4月",
        "hard": "要交椰枣×10，椰枣只在西部沙漠一带采得到（或拜纳绿洲购买），实际难度可能高于名声要求"
      }
    },
    "needItems": [
      "椰枣"
    ],
    "consensusScore": 46,
    "annaNote": "技巧60的弓手，每战一次命中+2（最多+30），35级起先攻后还能降敌人速度3点；力量、生命成长都是35，打得准但不够疼，自己也脆。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 3
    },
    "annaScore": 46,
    "weightedScore": 47,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-62",
    "name": "西提司",
    "sex": "男",
    "img": "images/62.webp",
    "faction": "",
    "startClass": "士兵",
    "skillsGood": [
      "枪术",
      "斧术",
      "指挥术",
      "飞行术"
    ],
    "growthTotal": 360,
    "growth": {
      "hp": 45,
      "str": 45,
      "mag": 30,
      "spd": 40,
      "dex": 45,
      "def": 40,
      "res": 35,
      "lck": 30,
      "cha": 50
    },
    "personalSkill": {
      "name": "迎战态势",
      "text": "敌方阶段中第1次战斗时，有50%几率发动，由自己先攻"
    },
    "bloodMarks": [
      "天秤之天冠"
    ],
    "keyMagic": [
      "传送",
      "救援"
    ],
    "recClasses": [
      "荣光骑士",
      "驭龙兵",
      "卫士"
    ],
    "recruitText": "满足招募条件后完成支线「西提司的要求」（欧加斯山道击败黄昏的凶笛）后加入。 不可招募：迪托利希篇。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "凯伊"
    ],
    "primary": "凯伊",
    "costType": "支线+限定",
    "actionType": "quest",
    "actionText": "支线：完成「西提司的要求」（迪线不可，凯6/赛6最早）",
    "reason": "总成长360%+血印+传送/救援双位移，但多家全程榜偏低（综合C·37分，因中后期输出/专精不如顶级主力）。迪线不可招，在凯伊篇(名6)做一次支线即可。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「西提司的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声6 · 支援3",
        "rep": 6,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「西提司的要求」"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "高",
        "cond": [
          "先做完支线「西提司的要求」"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 37,
    "annaNote": "成长大多在40到45，没有一项突出，敌方阶段第一次战斗有一半几率先攻；会回援和传送，可以补飞行兵的位置，主攻、主扛都有更合适的人。迪托利希篇挖不到。",
    "tiers": {
      "anna": "C",
      "game8": "C",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 4,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 3
    },
    "annaScore": 37,
    "weightedScore": 41,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-63",
    "name": "罗蕾塔",
    "sex": "女",
    "img": "images/63.webp",
    "faction": "",
    "startClass": "斗士",
    "skillsGood": [
      "剑术",
      "枪术",
      "飞行术"
    ],
    "growthTotal": 330,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 35,
      "spd": 55,
      "dex": 40,
      "def": 30,
      "res": 40,
      "lck": 30,
      "cha": 30
    },
    "personalSkill": {
      "name": "游刃有余",
      "text": "战斗时，若自己的HP在一半以上，回避+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "侍道",
      "驭龙兵",
      "圣天翼兵"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "multi",
    "tier": "A",
    "recRoutes": [
      "赛奥朵拉",
      "蕾达",
      "凯伊"
    ],
    "primary": "赛奥朵拉",
    "costType": "武器(便宜)",
    "actionType": "item",
    "actionText": "铁剑×3：帝都/据点武器店买(1500G) 或商会姬金鱼草×6换",
    "reason": "速55/魔防40 + HP过半回避+10 + 擅长剑/枪/飞行，完美契合版本圣天翼兵/侍道回避盾！铁剑便宜好买，赛(5)/蕾(5)/凯(7)三线早挖极香。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声7 · 支援3",
        "rep": 7,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁剑×3"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁剑×3"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁剑×3"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声5 · 支援3",
        "rep": 5,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 铁剑×3"
        ],
        "when": "1部4章3月",
        "hard": ""
      }
    },
    "needItems": [
      "铁剑"
    ],
    "consensusScore": 54,
    "annaNote": "速度55，HP过半回避+10，35级起满血再+10，剑术A的阳炎击倒敌人后回避又+20，是少数真能靠躲站住的前排；HP、防守成长只有35和30，碰上剑兵、弓兵容易被打中。",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "A",
      "appmedia": "SS",
      "qiongyuan": "S",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 1,
      "altema": 3,
      "appmedia": 0,
      "qiongyuan": 1,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 54,
    "weightedScore": 66,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-64",
    "name": "内森",
    "sex": "男",
    "img": "images/64.webp",
    "faction": "",
    "startClass": "",
    "skillsGood": [
      "枪术",
      "马术",
      "重装术"
    ],
    "growthTotal": 330,
    "growth": {
      "hp": 55,
      "str": 60,
      "mag": 15,
      "spd": 25,
      "dex": 60,
      "def": 45,
      "res": 15,
      "lck": 25,
      "cha": 30
    },
    "personalSkill": {},
    "bloodMarks": [],
    "keyMagic": [
      "传送",
      "托隆"
    ],
    "recClasses": [
      "荣光骑士",
      "铁甲骑兵",
      "英勇骑士"
    ],
    "recruitText": "隐藏角色：仅迪托利希篇 / 蕾达篇（需先让齐利科加入，齐利科只在这两篇）。第2部战斗中由齐利科给予内森最后一击，第2部4章加入。第2部加入时间较晚，可练级的章节不多。",
    "cat": "hidden",
    "tier": "C",
    "recRoutes": [
      "迪托利希",
      "蕾达"
    ],
    "primary": "迪/蕾2部4章",
    "costType": "2部隐藏",
    "actionType": "quest",
    "actionText": "【仅迪/蕾篇】先收齐利科，再在2部战斗中由【齐利科击杀内森最后一击】",
    "reason": "HP55/力60/技60/防45超高攻重骑（还带传送，但速25偏慢且2部4章入队较晚），必须让齐利科补刀才能入队！",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "hidden2",
        "label": "第2部隐藏",
        "rep": 0,
        "sup": 0,
        "cond": [
          "隐藏角色：仅迪托利希篇 / 蕾达篇（需先让齐利科加入，齐利科只在这两篇）。第2部战斗中由齐利科给予内森最后一击，第2部4章加入。第2部加入时间较晚，可练级的章节不多。"
        ],
        "when": "第2部",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "hidden2",
        "label": "第2部隐藏",
        "rep": 0,
        "sup": 0,
        "cond": [
          "隐藏角色：仅迪托利希篇 / 蕾达篇（需先让齐利科加入，齐利科只在这两篇）。第2部战斗中由齐利科给予内森最后一击，第2部4章加入。第2部加入时间较晚，可练级的章节不多。"
        ],
        "when": "第2部",
        "hard": ""
      }
    },
    "needItems": [
      "紫色胸针"
    ],
    "consensusScore": 48,
    "annaNote": "力量、技巧60，先攻攻速+3、命中+10，重骑里打得又重又准；速度25、魔防15，第二部才加入，来不及补其他职业的精通。",
    "tiers": {
      "anna": "B",
      "game8": "C",
      "gamewith": "Tier 4",
      "altema": "B",
      "appmedia": "S",
      "qiongyuan": "B",
      "enel": "可用",
      "hard_nobless": "C+"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 4,
      "gamewith": 4,
      "altema": 4,
      "appmedia": 1,
      "qiongyuan": 3,
      "enel": 3,
      "hard_nobless": 4
    },
    "annaScore": 48,
    "weightedScore": 47,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-65",
    "name": "齐利科",
    "sex": "男",
    "img": "images/65.webp",
    "faction": "",
    "startClass": "",
    "skillsGood": [
      "剑术",
      "马术"
    ],
    "growthTotal": 340,
    "growth": {
      "hp": 45,
      "str": 50,
      "mag": 15,
      "spd": 60,
      "dex": 50,
      "def": 35,
      "res": 20,
      "lck": 30,
      "cha": 35
    },
    "personalSkill": {
      "name": "冷静沉着",
      "text": "后攻战斗时，攻速+3，回避+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗"
    ],
    "recClasses": [
      "刀剑将领",
      "烈骏神将"
    ],
    "recruitText": "隐藏角色：仅迪托利希篇 / 蕾达篇。第1部第9～10章完成支线「亡妹的饰品」（交付紫色胸针×1），并于第2部2章「阿格里斯关的死斗」击败齐利科，第2部3章加入。",
    "cat": "hidden",
    "tier": "A",
    "recRoutes": [
      "迪托利希",
      "蕾达"
    ],
    "primary": "迪/蕾2部3章",
    "costType": "2部隐藏",
    "actionType": "item",
    "actionText": "紫色胸针×1：迪/蕾9~10章「亡妹的饰品」亚库席翁溪谷打盗贼团 → 2部2章击败他",
    "reason": "力50/技50/速60极品高速剑骑（后攻攻速+3回避+10，甚至会远程圣疗）！仅迪/蕾篇可收，也是解锁内森的前置！",
    "routes": {
      "凯伊": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "hidden2",
        "label": "第2部隐藏",
        "rep": 0,
        "sup": 0,
        "cond": [
          "隐藏角色：仅迪托利希篇 / 蕾达篇。第1部第9～10章完成支线「亡妹的饰品」（交付紫色胸针×1），并于第2部2章「阿格里斯关的死斗」击败齐利科，第2部3章加入。"
        ],
        "when": "第2部",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "hidden2",
        "label": "第2部隐藏",
        "rep": 0,
        "sup": 0,
        "cond": [
          "隐藏角色：仅迪托利希篇 / 蕾达篇。第1部第9～10章完成支线「亡妹的饰品」（交付紫色胸针×1），并于第2部2章「阿格里斯关的死斗」击败齐利科，第2部3章加入。"
        ],
        "when": "第2部",
        "hard": ""
      }
    },
    "needItems": [
      "紫色胸针"
    ],
    "consensusScore": 58,
    "annaNote": "力量、技巧 50、速度 60，后手时攻速、回避再加，骑兵回避坦；第二部才加入",
    "tiers": {
      "anna": "B",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "A",
      "appmedia": "S",
      "qiongyuan": "A",
      "enel": "强力",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 2,
      "gamewith": 1,
      "altema": 3,
      "appmedia": 1,
      "qiongyuan": 2,
      "enel": 2,
      "hard_nobless": 3
    },
    "annaScore": 58,
    "weightedScore": 66,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-66",
    "name": "嘉丝敏",
    "sex": "女",
    "img": "images/66.webp",
    "faction": "",
    "startClass": "士兵",
    "skillsGood": [
      "枪术",
      "重装术",
      "斧术"
    ],
    "growthTotal": 340,
    "growth": {
      "hp": 50,
      "str": 40,
      "mag": 20,
      "spd": 30,
      "dex": 45,
      "def": 45,
      "res": 25,
      "lck": 40,
      "cha": 45
    },
    "personalSkill": {
      "name": "熟练的反击术",
      "text": "后攻战斗时，命中+20"
    },
    "bloodMarks": [],
    "keyMagic": [
      "救援"
    ],
    "recClasses": [
      "巨型重甲兵",
      "要塞"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "金币差价",
    "actionType": "gold",
    "actionText": "巨额差价：蕾达篇仅 500G（凯2000G / 迪与赛高达 5000G！）",
    "reason": "HP50/防45反击命中+20、会救援，但速30偏慢。蕾达篇名4仅需500G跟白送一样，直接避开迪/赛的5000G天坑！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援1",
        "rep": 8,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时付 2000G"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声9 · 支援3",
        "rep": 9,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 5000G"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 5000G"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声4 · 支援2",
        "rep": 4,
        "sup": 2,
        "diff": "中",
        "cond": [
          "交涉时付 500G"
        ],
        "when": "1部7章5月",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 42,
    "annaNote": "后手时命中 +20 的反击型重装；力量 40、速度 30，伤害低又容易被追击",
    "tiers": {
      "anna": "C",
      "game8": "C",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "偏弱",
      "hard_nobless": "C"
    },
    "tierLevels": {
      "anna": 4,
      "game8": 4,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 4,
      "hard_nobless": 4
    },
    "annaScore": 42,
    "weightedScore": 45,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-67",
    "name": "奇洛伊卡",
    "sex": "男",
    "img": "images/67.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "箭术"
    ],
    "growthTotal": 315,
    "growth": {
      "hp": 55,
      "str": 40,
      "mag": 15,
      "spd": 55,
      "dex": 50,
      "def": 30,
      "res": 15,
      "lck": 30,
      "cha": 25
    },
    "personalSkill": {
      "name": "暴虐",
      "text": "战斗时，若敌人处于异常状态，攻击力+3，必杀+10"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "狙击手",
      "探影者"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "multi",
    "tier": "A",
    "recRoutes": [
      "迪托利希",
      "蕾达"
    ],
    "primary": "迪托利希",
    "costType": "道具差价",
    "actionType": "item",
    "actionText": "圣水×3(迪/蕾)：欧西利斯村(库存正好3) / 帝都道具店(500G)",
    "reason": "HP55/力40/技50/速55高速精准弓手！迪/蕾两线仅需名4+圣水×3（1500G极早入队），凯/赛却要圣水×8且名8~10，果断只招迪+蕾两线！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 圣水×8"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声4 · 支援1",
        "rep": 4,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时交出 圣水×3"
        ],
        "when": "1部6章5月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声10 · 支援3",
        "rep": 10,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时交出 圣水×8"
        ],
        "when": "1部7章5月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声4 · 支援1",
        "rep": 4,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时交出 圣水×3",
          "第6章即可在酒馆挖角（网友反馈：官方冒险指南第6章建议挖角奇洛伊卡）"
        ],
        "when": "1部6章5月",
        "hard": ""
      }
    },
    "needItems": [
      "圣水"
    ],
    "consensusScore": 62,
    "annaNote": "生命、速度55，技巧50，又快又耐打的弓手；转战车兵到45级速度约31、防守约36，是最合适的战车人选之一。敌人有异常状态时攻击+3、必杀+10；魔防成长只有15。",
    "tiers": {
      "anna": "A",
      "game8": "A",
      "gamewith": "Tier 2",
      "altema": "B",
      "appmedia": "B",
      "qiongyuan": "A",
      "enel": "强力",
      "hard_nobless": "B+"
    },
    "tierLevels": {
      "anna": 2,
      "game8": 2,
      "gamewith": 1,
      "altema": 4,
      "appmedia": 3,
      "qiongyuan": 2,
      "enel": 2,
      "hard_nobless": 2
    },
    "annaScore": 62,
    "weightedScore": 62,
    "weightedTier": "A",
    "weightedLevel": 2,
    "boardCount": 8
  },
  {
    "id": "chr-68",
    "name": "易尼奥尼",
    "sex": "女",
    "img": "images/68.webp",
    "faction": "",
    "startClass": "弓箭手",
    "skillsGood": [
      "斧术",
      "箭术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 40,
      "str": 50,
      "mag": 20,
      "spd": 35,
      "dex": 40,
      "def": 40,
      "res": 30,
      "lck": 40,
      "cha": 30
    },
    "personalSkill": {
      "name": "强弓手",
      "text": "装备弓时，力量+3"
    },
    "bloodMarks": [],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "狙击手",
      "宗师射手"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。",
    "cat": "single",
    "tier": "B",
    "recRoutes": [
      "蕾达"
    ],
    "primary": "蕾达",
    "costType": "金币差价",
    "actionType": "gold",
    "actionText": "巨额差价：蕾达篇仅 3000G（赛4000G / 凯与迪高达 6000G！）",
    "reason": "力50重弓手（装备弓力+3），一击重但速35难追击。蕾达篇名7仅需3000G比凯/迪直接腰斩省一半，只在蕾达篇承包一次！",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 6000G"
        ],
        "when": "1部8章7月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "中",
        "cond": [
          "交涉时付 6000G",
          "网友反馈（2026-12-16，游戏截图）：第 1 部第 8 章 7 月就已出现（原写 9 章 8 月）"
        ],
        "when": "1部8章7月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声9 · 支援1",
        "rep": 9,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时付 4000G"
        ],
        "when": "1部9章7月",
        "hard": ""
      },
      "蕾达": {
        "type": "scout",
        "label": "名声7 · 支援1",
        "rep": 7,
        "sup": 1,
        "diff": "中",
        "cond": [
          "交涉时付 3000G"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 55,
    "annaNote": "力量 50、装弓时力量 +3 的重弓手；速度 35 难追击，第一部第 7 章后才来",
    "tiers": {
      "anna": "B",
      "game8": "S",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "A",
      "qiongyuan": "A",
      "enel": "可用",
      "hard_nobless": "B"
    },
    "tierLevels": {
      "anna": 3,
      "game8": 1,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 2,
      "qiongyuan": 2,
      "enel": 3,
      "hard_nobless": 3
    },
    "annaScore": 55,
    "weightedScore": 59,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 8
  },
  {
    "id": "chr-69",
    "name": "佩佩",
    "sex": "男",
    "img": "images/69.webp",
    "faction": "",
    "startClass": "猎兵",
    "skillsGood": [
      "剑术",
      "箭术",
      "步兵术"
    ],
    "growthTotal": 325,
    "growth": {
      "hp": 30,
      "str": 30,
      "mag": 25,
      "spd": 60,
      "dex": 45,
      "def": 30,
      "res": 30,
      "lck": 45,
      "cha": 30
    },
    "personalSkill": {
      "name": "猎人的埋伏",
      "text": "敌方阶段中战斗时，若敌人已受到伤害，有30%几率发动，由自己先攻"
    },
    "bloodMarks": [],
    "keyMagic": [],
    "recClasses": [
      "侍道",
      "游侠",
      "探影者"
    ],
    "recruitText": "第1部通过招募（名声等级、支援等级、外传等条件）加入。 贝特兰外传「布里吉特王的亲善赛」可达成其招募条件之一。",
    "cat": "single",
    "tier": "C",
    "recRoutes": [
      "赛奥朵拉",
      "迪托利希",
      "凯伊"
    ],
    "primary": "赛奥朵拉",
    "costType": "外传+限定",
    "actionType": "quest",
    "actionText": "蕾达不可；9/17通关「贝特兰外传」后零消耗招募（赛名7最早）",
    "reason": "速60但力30、总成长325%且9/17外传后才开放入队太晚，综合评D(20分)。蕾达篇不可招；因零钱零素材，赛奥朵拉篇(名7)打完贝特兰外传顺手白嫖即可。",
    "routes": {
      "凯伊": {
        "type": "scout",
        "label": "名声9 · 支援1",
        "rep": 9,
        "sup": 1,
        "diff": "",
        "cond": [
          "先通关贝特兰外传",
          "贝特兰外传 1449 年 9 月 17 日才开放（凯伊篇第 10 章 / 迪托利希篇第 9 章 / 赛奥朵拉篇第 11 章，三篇同一天），通关后才能挖"
        ],
        "when": "1部3章2月",
        "hard": ""
      },
      "迪托利希": {
        "type": "scout",
        "label": "名声8 · 支援3",
        "rep": 8,
        "sup": 3,
        "diff": "",
        "cond": [
          "先通关贝特兰外传",
          "贝特兰外传 1449 年 9 月 17 日才开放（凯伊篇第 10 章 / 迪托利希篇第 9 章 / 赛奥朵拉篇第 11 章，三篇同一天），通关后才能挖"
        ],
        "when": "1部4章3月",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "scout",
        "label": "名声7 · 支援2",
        "rep": 7,
        "sup": 2,
        "diff": "",
        "cond": [
          "先通关贝特兰外传",
          "贝特兰外传 1449 年 9 月 17 日才开放（凯伊篇第 10 章 / 迪托利希篇第 9 章 / 赛奥朵拉篇第 11 章，三篇同一天），通关后才能挖"
        ],
        "when": "1部5章3月",
        "hard": ""
      },
      "蕾达": {
        "type": "no",
        "label": "不可招募",
        "rep": 99,
        "sup": 0,
        "cond": [],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 20,
    "annaNote": "速度 60 的回避手，但 HP、力量只有 30，没闪掉就危险；要先打贝特兰外传",
    "tiers": {
      "anna": "D",
      "game8": "B",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "A",
      "qiongyuan": "B",
      "enel": "不推荐",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 3,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 2,
      "qiongyuan": 3,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": 20,
    "weightedScore": 36,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-76",
    "name": "亚丝望",
    "sex": "女",
    "img": "images/76.webp",
    "faction": "",
    "startClass": "",
    "skillsGood": [
      "箭术",
      "指挥术",
      "步兵术"
    ],
    "growthTotal": 270,
    "growth": {
      "hp": 40,
      "str": 35,
      "mag": 10,
      "spd": 40,
      "dex": 50,
      "def": 30,
      "res": 15,
      "lck": 30,
      "cha": 20
    },
    "personalSkill": {
      "name": "弓姬",
      "text": "装备弓时，命中+20"
    },
    "bloodMarks": [
      "大地之天冠"
    ],
    "keyMagic": [
      "托隆"
    ],
    "recClasses": [
      "狙击手",
      "宗师射手"
    ],
    "recruitText": "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。",
    "cat": "hidden",
    "tier": "C",
    "recRoutes": [],
    "primary": "第3部5区分",
    "costType": "隐藏(存活)",
    "actionType": "quest",
    "actionText": "2部3章保亚丝望与塔霍尼雅双存活 → 3部打完艾尔山地回帝都加入",
    "reason": "技50/装备弓命中+20 + 大地之天冠(攻击+7)，总成长270%偏低但命中极稳。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 20,
    "annaNote": "装弓命中 +20、技巧 50，命中可靠；第三部第 5 区分才加入，几乎没时间培养",
    "tiers": {
      "anna": "D",
      "game8": "C",
      "gamewith": "Tier 3",
      "altema": "B",
      "appmedia": "B",
      "qiongyuan": "B",
      "enel": "不推荐",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 4,
      "gamewith": 3,
      "altema": 4,
      "appmedia": 3,
      "qiongyuan": 3,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": 20,
    "weightedScore": 36,
    "weightedTier": "C",
    "weightedLevel": 4,
    "boardCount": 8
  },
  {
    "id": "chr-77",
    "name": "塔霍尼雅",
    "sex": "女",
    "img": "images/77.webp",
    "faction": "",
    "startClass": "",
    "skillsGood": [
      "格斗术"
    ],
    "growthTotal": 320,
    "growth": {
      "hp": 65,
      "str": 50,
      "mag": 5,
      "spd": 20,
      "dex": 40,
      "def": 45,
      "res": 35,
      "lck": 20,
      "cha": 40
    },
    "personalSkill": {
      "name": "皮同的流仪",
      "text": "使用手甲的战技战斗时，有15%几率发动，无视攻速进行追击"
    },
    "bloodMarks": [],
    "keyMagic": [
      "远程圣疗",
      "救援",
      "托隆"
    ],
    "recClasses": [
      "战斗将领"
    ],
    "recruitText": "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。",
    "cat": "hidden",
    "tier": "D",
    "recRoutes": [],
    "primary": "第3部5区分",
    "costType": "隐藏(存活)",
    "actionType": "quest",
    "actionText": "2部3章保亚丝望与塔霍尼雅双存活 → 3部打完艾尔山地回帝都加入",
    "reason": "HP65/力50/防45 + 手甲战技15%无视攻速追击，还会远程圣疗与救援，但速20偏慢。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部剧情加入：第 2 部第 3 章要让亚丝望、塔霍尼雅都存活；第 3 部完成艾尔山地（与冥将汉诺之战）后回到帝都鞑古席翁时加入（据神攻略 wiki；站内原记第 5 区分）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 20,
    "annaNote": "HP 65、力量 50，手甲战技 15% 无视攻速追击；第三部第 5 区分才来，职业也不能换",
    "tiers": {
      "anna": "D",
      "game8": "D",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "C",
      "qiongyuan": "—",
      "enel": "不推荐",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 4,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": 20,
    "weightedScore": 25,
    "weightedTier": "D",
    "weightedLevel": 5,
    "boardCount": 7
  },
  {
    "id": "chr-78",
    "name": "库拉普卡",
    "sex": "男",
    "img": "images/78.webp",
    "faction": "",
    "startClass": "卫士",
    "skillsGood": [
      "枪术",
      "白魔术",
      "指挥术",
      "步兵术"
    ],
    "growthTotal": 285,
    "growth": {
      "hp": 40,
      "str": 40,
      "mag": 10,
      "spd": 25,
      "dex": 45,
      "def": 50,
      "res": 15,
      "lck": 25,
      "cha": 35
    },
    "personalSkill": {
      "name": "银之精神",
      "text": "战斗后，有防守%几率发动，防守+1（最多+10）（持续到战斗结束）"
    },
    "bloodMarks": [],
    "keyMagic": [
      "救援"
    ],
    "recClasses": [],
    "recruitText": "第3部5区分「与冥将马哈马杜之战」中友军库拉普卡存活并通关，战后回到帝都鞑古席翁时加入（需先通关赛奥朵拉篇第1、2部；只通关凯伊篇的存档不会加入）。据天馬騎士団 / Game8。",
    "cat": "hidden",
    "tier": "D",
    "recRoutes": [],
    "primary": "第3部5区分",
    "costType": "隐藏(存活)",
    "actionType": "quest",
    "actionText": "需通赛奥朵拉1、2部 → 3部5区分「冥将马哈马杜之战」保其存活后回帝都加入",
    "reason": "防50/越打防守越高(最多+10)+会救援，但总成长285%且速25、入队太晚。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部5区分「与冥将马哈马杜之战」中友军库拉普卡存活并通关，战后回到帝都鞑古席翁时加入（需先通关赛奥朵拉篇第1、2部；只通关凯伊篇的存档不会加入）。据天馬騎士団 / Game8。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部5区分「与冥将马哈马杜之战」中友军库拉普卡存活并通关，战后回到帝都鞑古席翁时加入（需先通关赛奥朵拉篇第1、2部；只通关凯伊篇的存档不会加入）。据天馬騎士団 / Game8。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部5区分「与冥将马哈马杜之战」中友军库拉普卡存活并通关，战后回到帝都鞑古席翁时加入（需先通关赛奥朵拉篇第1、2部；只通关凯伊篇的存档不会加入）。据天馬騎士団 / Game8。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "第3部5区分「与冥将马哈马杜之战」中友军库拉普卡存活并通关，战后回到帝都鞑古席翁时加入（需先通关赛奥朵拉篇第1、2部；只通关凯伊篇的存档不会加入）。据天馬騎士団 / Game8。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": 12,
    "annaNote": "每战后按防守概率防守 +1（最多 +10），越打越硬；职业固定为卫士，第三部最后才来",
    "tiers": {
      "anna": "D",
      "game8": "D",
      "gamewith": "Tier 4",
      "altema": "C",
      "appmedia": "B",
      "qiongyuan": "—",
      "enel": "不推荐",
      "hard_nobless": "D"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 4,
      "altema": 5,
      "appmedia": 3,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": 12,
    "weightedScore": 25,
    "weightedTier": "D",
    "weightedLevel": 5,
    "boardCount": 7
  },
  {
    "id": "chr-79",
    "name": "欧若拉",
    "sex": "女",
    "img": "images/30.webp",
    "faction": "",
    "startClass": "岚枪神将",
    "skillsGood": [
      "枪术",
      "黑魔术",
      "白魔术",
      "指挥术",
      "步兵术"
    ],
    "growthTotal": 0,
    "growth": {},
    "personalSkill": {
      "name": "星瞬之加护",
      "text": "战斗时，若敌人为冥魔，防御力+5；使用「欧若拉的加护」时，天刻白沙的消耗量减半"
    },
    "bloodMarks": [
      "使徒之天冠"
    ],
    "keyMagic": [
      "群体圣疗",
      "传送"
    ],
    "recClasses": [],
    "recruitText": "扩充票（DLC）第 2 弹：第3部救世篇完成支线「母亲的发饰」（暂译，原名「かあさまの髪飾り」）后加入。接取前提：通关凯伊篇后出现的支线「盛托利翁的救援请求」，以及复兴欧若拉神殿（本殿）后在帝都发生的支线「欧若拉的请求」。初始持有银枪。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部DLC",
    "costType": "DLC神位",
    "actionType": "quest",
    "actionText": "DLC第2弹：完成盛托利翁救援 + 复兴欧若拉神殿 + 支线「母亲的发饰」",
    "reason": "GameWith Tier 2 神位同伴！对冥魔防御+5 + 使徒之天冠 + 天刻白沙消耗减半，自带银枪。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「母亲的发饰」（暂译，原名「かあさまの髪飾り」）后加入。接取前提：通关凯伊篇后出现的支线「盛托利翁的救援请求」，以及复兴欧若拉神殿（本殿）后在帝都发生的支线「欧若拉的请求」。初始持有银枪。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「母亲的发饰」（暂译，原名「かあさまの髪飾り」）后加入。接取前提：通关凯伊篇后出现的支线「盛托利翁的救援请求」，以及复兴欧若拉神殿（本殿）后在帝都发生的支线「欧若拉的请求」。初始持有银枪。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「母亲的发饰」（暂译，原名「かあさまの髪飾り」）后加入。接取前提：通关凯伊篇后出现的支线「盛托利翁的救援请求」，以及复兴欧若拉神殿（本殿）后在帝都发生的支线「欧若拉的请求」。初始持有银枪。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「母亲的发饰」（暂译，原名「かあさまの髪飾り」）后加入。接取前提：通关凯伊篇后出现的支线「盛托利翁的救援请求」，以及复兴欧若拉神殿（本殿）后在帝都发生的支线「欧若拉的请求」。初始持有银枪。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": null,
    "annaNote": "DLC第2弹神位枪手，对冥魔防+5+天刻白沙消耗减半（GameWith Tier 2）",
    "tiers": {
      "anna": "—",
      "game8": "—",
      "gamewith": "Tier 2",
      "altema": "—",
      "appmedia": "—",
      "qiongyuan": "—",
      "enel": "—",
      "hard_nobless": "—"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 1,
      "altema": 5,
      "appmedia": 5,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": null,
    "weightedScore": 76,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 1
  },
  {
    "id": "chr-80",
    "name": "史米尔诺斯",
    "sex": "男",
    "img": "images/smyrnos.webp",
    "faction": "",
    "startClass": "圣转神将",
    "skillsGood": [
      "黑魔术",
      "白魔术",
      "指挥术",
      "步兵术"
    ],
    "growthTotal": 0,
    "growth": {},
    "personalSkill": {
      "name": "魔道神智",
      "text": "以魔法战斗时有50%几率发动，魔法的使用次数不减少；「史米尔诺斯的加护」的消耗减半"
    },
    "bloodMarks": [
      "贤者之天冠"
    ],
    "keyMagic": [
      "托隆",
      "雷暴"
    ],
    "recClasses": [],
    "recruitText": "扩充票（DLC）第 2 弹：第3部救世篇完成支线「魔道实验的善后」（暂译，原名「魔道実験の後始末」）后加入。接取前提：复兴史米尔诺斯神殿（本殿）后完成支线「史米尔诺斯的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。",
    "cat": "hidden",
    "tier": "SS",
    "recRoutes": [],
    "primary": "第3部DLC",
    "costType": "DLC神位",
    "actionType": "quest",
    "actionText": "DLC第2弹：复兴史米尔诺斯神殿 → 完成系列支线「魔道实验的善后」",
    "reason": "GameWith Tier 1 神位法师！加入即掌握全部魔法，特技50%魔法不消耗次数，无成长但即战力爆炸。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「魔道实验的善后」（暂译，原名「魔道実験の後始末」）后加入。接取前提：复兴史米尔诺斯神殿（本殿）后完成支线「史米尔诺斯的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「魔道实验的善后」（暂译，原名「魔道実験の後始末」）后加入。接取前提：复兴史米尔诺斯神殿（本殿）后完成支线「史米尔诺斯的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「魔道实验的善后」（暂译，原名「魔道実験の後始末」）后加入。接取前提：复兴史米尔诺斯神殿（本殿）后完成支线「史米尔诺斯的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「魔道实验的善后」（暂译，原名「魔道実験の後始末」）后加入。接取前提：复兴史米尔诺斯神殿（本殿）后完成支线「史米尔诺斯的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": null,
    "annaNote": "DLC第2弹神位法师，加入即全魔法+50%不耗次数（GameWith Tier 1）",
    "tiers": {
      "anna": "—",
      "game8": "—",
      "gamewith": "Tier 1",
      "altema": "—",
      "appmedia": "—",
      "qiongyuan": "—",
      "enel": "—",
      "hard_nobless": "—"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 0,
      "altema": 5,
      "appmedia": 5,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": null,
    "weightedScore": 88,
    "weightedTier": "SS",
    "weightedLevel": 0,
    "boardCount": 1
  },
  {
    "id": "chr-81",
    "name": "茱拉",
    "sex": "女",
    "img": "images/jura.webp",
    "faction": "",
    "startClass": "圣转神将",
    "skillsGood": [
      "黑魔术",
      "白魔术",
      "指挥术",
      "步兵术"
    ],
    "growthTotal": 0,
    "growth": {},
    "personalSkill": {
      "name": "地母神之结界",
      "text": "相邻友军的防御力+5、必杀回避+20；「茱拉的加护」的消耗减半"
    },
    "bloodMarks": [
      "再生之天冠"
    ],
    "keyMagic": [
      "群体圣疗"
    ],
    "recClasses": [],
    "recruitText": "扩充票（DLC）第 2 弹：第3部救世篇完成支线「无法对人言说的心意」（暂译，原名「誰にも言えぬ想い」）后加入。接取前提：复兴茱拉神殿（本殿）后完成支线「茱拉的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。",
    "cat": "hidden",
    "tier": "S",
    "recRoutes": [],
    "primary": "第3部DLC",
    "costType": "DLC神位",
    "actionType": "quest",
    "actionText": "DLC第2弹：复兴茱拉神殿 → 完成系列支线「无法对人言说的心意」",
    "reason": "神位法系辅助！相邻友军防御+5/必杀回避+20 + 再生之天冠，加入即掌握全部魔法。",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「无法对人言说的心意」（暂译，原名「誰にも言えぬ想い」）后加入。接取前提：复兴茱拉神殿（本殿）后完成支线「茱拉的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「无法对人言说的心意」（暂译，原名「誰にも言えぬ想い」）后加入。接取前提：复兴茱拉神殿（本殿）后完成支线「茱拉的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「无法对人言说的心意」（暂译，原名「誰にも言えぬ想い」）后加入。接取前提：复兴茱拉神殿（本殿）后完成支线「茱拉的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "扩充票（DLC）第 2 弹：第3部救世篇完成支线「无法对人言说的心意」（暂译，原名「誰にも言えぬ想い」）后加入。接取前提：复兴茱拉神殿（本殿）后完成支线「茱拉的请求」。加入时即可使用表中全部魔法。神位同伴不会升级，没有成长率。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": null,
    "annaNote": "DLC第2弹神位辅助，相邻友军防+5/必杀回避+20+全魔法",
    "tiers": {
      "anna": "—",
      "game8": "—",
      "gamewith": "Tier 2",
      "altema": "—",
      "appmedia": "—",
      "qiongyuan": "—",
      "enel": "—",
      "hard_nobless": "—"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 1,
      "altema": 5,
      "appmedia": 5,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": null,
    "weightedScore": 76,
    "weightedTier": "S",
    "weightedLevel": 1,
    "boardCount": 1
  },
  {
    "id": "chr-82",
    "name": "安娜",
    "sex": "女",
    "img": "images/anna.webp",
    "faction": "",
    "startClass": "战象兵",
    "skillsGood": [
      "枪术",
      "马术"
    ],
    "growthTotal": 335,
    "growth": {
      "hp": 35,
      "str": 35,
      "mag": 35,
      "spd": 40,
      "dex": 40,
      "def": 30,
      "res": 35,
      "lck": 50,
      "cha": 35
    },
    "personalSkill": {
      "name": "战象进击",
      "text": "【骑兵】自己为「战象兵」时，猛击的次数+1"
    },
    "bloodMarks": [
      "无明之天冠"
    ],
    "keyMagic": [
      "传送"
    ],
    "recClasses": [],
    "recruitText": "免费更新 Ver.1.2.0（2026-12-16）：第1部通关安娜外传「金色的秘密」，并在第3部救世篇把「安娜的秘密商店」的商品全部买下，第3部第2区分起发生加入事件。加入后秘密商店消失（第3区分只剩一次性商品，影响不大）。成长率据天馬騎士団（Serenes Forest 尚未收录，待确认）。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。",
    "cat": "hidden",
    "tier": "B",
    "recRoutes": [],
    "primary": "第3部2区分",
    "costType": "免费更新",
    "actionType": "quest",
    "actionText": "Ver.1.2.0：1部通安娜外传「金色的秘密」+ 3部买空安娜秘密商店",
    "reason": "幸50 + 无明之天冠(攻+5命中+30) + 战象兵猛击次数+1，极具特色的免费更新同伴！",
    "routes": {
      "凯伊": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "免费更新 Ver.1.2.0（2026-12-16）：第1部通关安娜外传「金色的秘密」，并在第3部救世篇把「安娜的秘密商店」的商品全部买下，第3部第2区分起发生加入事件。加入后秘密商店消失（第3区分只剩一次性商品，影响不大）。成长率据天馬騎士団（Serenes Forest 尚未收录，待确认）。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "迪托利希": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "免费更新 Ver.1.2.0（2026-12-16）：第1部通关安娜外传「金色的秘密」，并在第3部救世篇把「安娜的秘密商店」的商品全部买下，第3部第2区分起发生加入事件。加入后秘密商店消失（第3区分只剩一次性商品，影响不大）。成长率据天馬騎士団（Serenes Forest 尚未收录，待确认）。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "赛奥朵拉": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "免费更新 Ver.1.2.0（2026-12-16）：第1部通关安娜外传「金色的秘密」，并在第3部救世篇把「安娜的秘密商店」的商品全部买下，第3部第2区分起发生加入事件。加入后秘密商店消失（第3区分只剩一次性商品，影响不大）。成长率据天馬騎士団（Serenes Forest 尚未收录，待确认）。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      },
      "蕾达": {
        "type": "other",
        "label": "非第1部挖角",
        "rep": 99,
        "sup": 0,
        "cond": [
          "免费更新 Ver.1.2.0（2026-12-16）：第1部通关安娜外传「金色的秘密」，并在第3部救世篇把「安娜的秘密商店」的商品全部买下，第3部第2区分起发生加入事件。加入后秘密商店消失（第3区分只剩一次性商品，影响不大）。成长率据天馬騎士団（Serenes Forest 尚未收录，待确认）。据天馬騎士団（2026-12-16，DLC 配信当天，资料仍在补充）。"
        ],
        "when": "",
        "hard": ""
      }
    },
    "needItems": [],
    "consensusScore": null,
    "annaNote": "Ver.1.2.0免费更新同伴，幸50+战象兵猛击+1+无明之天冠",
    "tiers": {
      "anna": "—",
      "game8": "—",
      "gamewith": "Tier 3",
      "altema": "—",
      "appmedia": "—",
      "qiongyuan": "—",
      "enel": "—",
      "hard_nobless": "—"
    },
    "tierLevels": {
      "anna": 5,
      "game8": 5,
      "gamewith": 3,
      "altema": 5,
      "appmedia": 5,
      "qiongyuan": 5,
      "enel": 5,
      "hard_nobless": 5
    },
    "annaScore": null,
    "weightedScore": 55,
    "weightedTier": "B",
    "weightedLevel": 3,
    "boardCount": 1
  }
];

window.FE_ITEMS = [
  {
    "key": "辉光鱼",
    "name": "辉光鱼",
    "cat": "食材·鱼类",
    "price": "非商店直售",
    "forChars": [
      "chr-42"
    ],
    "inPlan": true,
    "needDesc": "妮涅四线均需 ×1（本规划仅凯伊篇名6招一次，共需1条；其余三线辉光鱼留给海都商会换「巨人戒指」！）",
    "easiest": "直接去世界地图【布隆提斯湖】探索采集（四条线全都能采到，零成本最省事！）",
    "regular": "海都阿雷库托「旺达尔商会」用姬金鱼草×3兑换【鱼箱】开出（箱子内容在入手/购买时固定，SL需在买前存档）；海都商会可用辉光鱼×1换巨人戒指，别手滑换光。",
    "shortTip": "布隆提斯湖探索采集（四线通用）"
  },
  {
    "key": "沙虫肉",
    "name": "沙虫肉",
    "cat": "食材·珍馐",
    "price": "300 G",
    "forChars": [
      "chr-43"
    ],
    "inPlan": true,
    "needDesc": "哪吒 四线均需 ×3（推荐凯/赛双线，共6份）",
    "easiest": "推进剧情解锁新城镇后，直接去【基拉之村】商店购买（单价仅 300G，买3份才 900G，最稳免刷图！）",
    "regular": "迷宫【异教徒洞窟】内击败沙虫敌人掉落；世界地图沙漠遭遇战怪物掉落；打开【高级肉箱】或海都阿雷库托商会换肉箱随机开出。",
    "shortTip": "基拉之村商店买(300G) / 异教徒洞窟刷"
  },
  {
    "key": "铁剑",
    "name": "铁剑",
    "cat": "武器·剑",
    "price": "1500 G",
    "forChars": [
      "chr-63"
    ],
    "inPlan": true,
    "needDesc": "罗蕾塔 四线均需 ×3（推荐赛/蕾/凯三线，每线3把）",
    "easiest": "【帝都鞑古席翁武器店】或各地据点武器店直接购买（1500G/把；卡里亚涅拉港库存2、王都布雷斯顿/海都阿雷库托/雷基亚镇/王都格兰·亚拉功均有售）。",
    "regular": "省钱法：帝都鞑古席翁「旺达尔商会」用【姬金鱼草×6】免费兑换；打开【优良武具箱】随机开出。",
    "shortTip": "帝都/据点武器店买(1500G) 或商会姬金鱼草×6换"
  },
  {
    "key": "圣水",
    "name": "圣水",
    "cat": "消耗品",
    "price": "500 G",
    "forChars": [
      "chr-67"
    ],
    "inPlan": true,
    "needDesc": "奇洛伊卡：迪/蕾仅需 ×3；凯/赛需 ×8（推荐只招迪/蕾）",
    "easiest": "【帝都鞑古席翁道具店】直接买（500G/瓶），或去【欧西利斯村】据点商店一次买齐（库存刚好3瓶，完美匹配迪/蕾线！）。",
    "regular": "各地洞窟等迷宫宝箱拾取。",
    "shortTip": "帝都道具店 / 欧西利斯村买(500G，库存3)"
  },
  {
    "key": "巨大肉",
    "name": "巨大肉",
    "cat": "食材·肉类",
    "price": "非商店常驻",
    "forChars": [
      "chr-56"
    ],
    "inPlan": true,
    "needDesc": "哥莱亚斯 四线均需 ×3（强烈推荐迪托利希篇单线承包）",
    "easiest": "去西部沙漠迷宫【沙影堡垒】击败巨人稳定掉落（每章刷新，迪/赛/蕾线直奔最稳！注意：凯伊篇没有沙影堡垒！）。",
    "regular": "海都阿雷库托兑换获得、向旅行商人购买、打开【高级肉箱】随机开出（凯伊篇只能靠这些拼脸，极其折磨）。",
    "shortTip": "迪/赛/蕾去【沙影堡垒】刷巨人（凯伊篇无此迷宫！）"
  },
  {
    "key": "椰枣",
    "name": "椰枣",
    "cat": "食材·蔬果",
    "price": "30 G",
    "forChars": [
      "chr-61"
    ],
    "inPlan": true,
    "needDesc": "哈尔温 四线均需 ×10（强烈推荐赛奥朵拉/蕾达篇单线承包）",
    "easiest": "迪/赛/蕾线直接去【拜纳绿洲】据点商店一次性买齐（库存正好 10 个，单价 30G，总共 300G 秒收工！）。",
    "regular": "迪/赛/蕾线在西部沙漠大量探索点免费采集（塔尔伯斯平原/北道/南道、沙漠入口、马杜小遗迹、沙虫之巢、流沙之路等）；任务「全身长满毛的巨兽」报酬。凯伊篇无采集点，只能到利贝拉村道具店【买前手动存档】SL蔬菜箱开出后种地收获10个。",
    "shortTip": "赛/蕾/迪去【拜纳绿洲】买10个(30G/个)或沙漠采集"
  },
  {
    "key": "柯夏鲁雀鳝",
    "name": "柯夏鲁雀鳝",
    "cat": "食材·鱼类",
    "price": "非商店直售",
    "forChars": [
      "chr-60"
    ],
    "inPlan": true,
    "needDesc": "大刀 四线均需 ×2（推荐赛奥朵拉/蕾达篇名5早拿）",
    "easiest": "直接去世界地图【柯夏鲁湖】或【阿尔西内乌斯大桥】探索采集（四线皆可；迪/赛/蕾线还可去【佐托湖】采）。",
    "regular": "通过海都阿雷库托商会换取【鱼箱】随机开出。",
    "shortTip": "柯夏鲁湖 / 阿尔西内乌斯大桥探索采集"
  },
  {
    "key": "青铜斧",
    "name": "青铜斧",
    "cat": "武器·斧",
    "price": "500 G",
    "forChars": [
      "chr-45"
    ],
    "inPlan": true,
    "needDesc": "努蒂奴：迪/凯仅需 ×2（推荐迪托利希篇名5承包）",
    "easiest": "【帝都鞑古席翁武器店】或马恩城郭/海都阿雷库托/王都美盖拉/莱伊·欧港（各库存3）直接买（500G/把，2把才 1000G！）。",
    "regular": "打开【简朴武具箱】随机开出。",
    "shortTip": "帝都/据点武器店买(500G/把)"
  },
  {
    "key": "铁弓",
    "name": "铁弓",
    "cat": "武器·弓",
    "price": "1500 G（商人960G）",
    "forChars": [
      "chr-53"
    ],
    "inPlan": true,
    "needDesc": "努佐：凯/赛/蕾需 ×3，迪需 ×2（推荐凯伊篇名6早挖）",
    "easiest": "【帝都鞑古席翁武器店】、利贝拉村、欧连斯镇(库存2)、王都布雷斯顿(库存1)直接买（1500G/把）；偶遇【卡尔门塔站】等旅行商人仅 960G！",
    "regular": "省钱法：帝都鞑古席翁「旺达尔商会」用【菱花×6】免费兑换；打开【优良武具箱】随机开出。",
    "shortTip": "帝都/利贝拉村买(1500G) / 卡尔门塔站商人960G / 菱花×6换"
  },
  {
    "key": "紫色胸针",
    "name": "紫色胸针（菫紫色胸针）",
    "cat": "关键任务道具",
    "price": "任务专属掉落",
    "forChars": [
      "chr-65",
      "chr-64"
    ],
    "inPlan": true,
    "needDesc": "齐利科 + 内森（仅迪/蕾篇 1部9~10章支线「亡妹的饰品」）",
    "easiest": "第1部第9～10章在帝都找齐利科接支线「亡妹的饰品」→ 直接前往【亚库席翁溪谷】击败「迦塔尔大盗贼团」持有者掉落，带回交付即可。",
    "regular": "剧情限定唯一获取方式，无替代来源；完成后还额外给 3000G + 100 名声值，千万别错过第9～10章窗口！",
    "shortTip": "9~10章接「亡妹的饰品」→ 亚库席翁溪谷打盗贼团掉落"
  },
  {
    "key": "铁斧",
    "name": "铁斧",
    "cat": "武器·斧",
    "price": "1500 G",
    "forChars": [
      "chr-45"
    ],
    "inPlan": false,
    "needDesc": "努蒂奴（赛/蕾篇 ×3）—— 本规划已在迪线交青铜斧，无需准备",
    "easiest": "帝都鞑古席翁武器店、王都美盖拉(库存2)、马恩城郭/王都布雷斯顿/海都阿雷库托/莱伊·欧港购买（1500G/把）。",
    "regular": "帝都旺达尔商会用【巴谷×6】兑换；优良武具箱随机开出；支线「名震四方的必杀之剑 / 赫赫有名的必杀剑」报酬。",
    "shortTip": "武器店1500G或商会巴谷×6换（推荐迪线交青铜斧跳过）"
  },
  {
    "key": "铁枪",
    "name": "铁枪",
    "cat": "武器·枪",
    "price": "1500 G",
    "forChars": [
      "chr-17"
    ],
    "inPlan": false,
    "needDesc": "莱桑达（外线 ×5）—— 本规划已在赛奥朵拉篇免费入队，无需准备",
    "easiest": "帝都鞑古席翁武器店、吉玛港(库存3)、王都美盖拉(库存2)、帕恩朵拉港都(库存2)购买（1500G/把，5把需7500G极不划算）。",
    "regular": "帝都旺达尔商会用【津吉×6】兑换；优良武具箱随机开出。",
    "shortTip": "武器店1500G或商会津吉×6换（赛线4章免费，外线跳过）"
  },
  {
    "key": "佳兰",
    "name": "佳兰",
    "cat": "食材·香料",
    "price": "非商店常驻",
    "forChars": [
      "chr-21"
    ],
    "inPlan": false,
    "needDesc": "穆（外线 ×3）—— 本规划已在蕾达篇免费入队，无需准备",
    "easiest": "迪/赛/蕾三线在世界地图【巨人之丘、奥加斯山道、后山道、不归之森】探索采集，或向旅行商人购买。",
    "regular": "在微风之丘、索纳伊岭、姆鲁基贝尔湿地等场所地图【稀有栽培】收获。",
    "shortTip": "巨人之丘/奥加斯山道等采集（蕾达1章免费，外线跳过）"
  },
  {
    "key": "达·米纳手甲",
    "name": "达·米纳手甲",
    "cat": "武器·手甲",
    "price": "4000 G（商人3200G）",
    "forChars": [
      "chr-11"
    ],
    "inPlan": false,
    "needDesc": "法毕欧（仅蕾达篇11章外线送武器）—— 本规划迪线免费，无需准备",
    "easiest": "【黑烟谷达·米纳】(库存2)、尼札港(库存1)、城塞都市蒙思(库存1)武器店购买（4000G）；【战士之路 / 加拉曼提斯盐湖】旅行商人卖 3200G。",
    "regular": "佐托湖「旺达尔商会」用【亚尔玛梅托×1 + 洛卡×20】兑换。",
    "shortTip": "黑烟谷达·米纳买(4000G) / 旅行商人3200G（迪线免费）"
  }
];
