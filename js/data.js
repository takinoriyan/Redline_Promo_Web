/**
 * 《红线（REDLINE）》宣传网页结构化数据层
 * 所有文案均为简体中文，严格控制无剧透口径。
 */
window.REDLINE_DATA = {
  meta: {
    title: "红线",
    subtitle: "REDLINE · 都市心理悬疑多分支视觉小说",
    version: "v1.0",
    engine: "Ren'Py 8.6.1",
    resolution: "1920 × 1080",
    platform: "Windows PC"
  },

  // 序章迷你视觉小说互动片段（4 幕 · 12 句，严格无剧透）
  prologueScenes: [
    {
      actIndex: 0,
      actLabel: "第 01 场 · 大学校园",
      bg: "assets/bg/university.jpg",
      sprite: "assets/sprites/xs_normal.png",
      speaker: "小帅",
      speakerColor: "#5B8FD6",
      isAction: false,
      text: "我叫小帅。但我一点都不帅，长相普通、家世普通、学历普通、工作……（叹气）也普通。"
    },
    {
      actIndex: 0,
      actLabel: "第 01 场 · 大学校园",
      bg: "assets/bg/university.jpg",
      sprite: "assets/sprites/xs_happy.png",
      speaker: "小帅",
      speakerColor: "#5B8FD6",
      isAction: false,
      text: "只有一样不普通——我有一个特异功能。我能立刻在人群中，看见那根连接着我和未来女友的「红线」。"
    },
    {
      actIndex: 1,
      actLabel: "第 03 场 · 小帅卧室",
      bg: "assets/bg/xs_room.jpg",
      sprite: "assets/sprites/xs_shock.png",
      speaker: "系统旁白",
      speakerColor: "#A89F94",
      isAction: true,
      text: "可惜，看得到却留不住。28 岁的第 9 次相亲，不出意料地再次以「好友已删除」收场……"
    },
    {
      actIndex: 2,
      actLabel: "第 05 场 · 咖啡厅",
      bg: "assets/bg/cafe.jpg",
      sprite: "assets/sprites/xm_normal.png",
      speaker: "小美",
      speakerColor: "#E58BA8",
      isAction: false,
      text: "我叫小美，很高兴认识你。"
    },
    {
      actIndex: 2,
      actLabel: "第 05 场 · 咖啡厅",
      bg: "assets/bg/cafe.jpg",
      sprite: "assets/sprites/xs_happy.png",
      speaker: "系统旁白",
      speakerColor: "#A89F94",
      isAction: true,
      text: "小帅的目光无法从小美头顶移开——那根红线，似乎格外的粗壮、结实，仿佛无论如何都不会断掉。"
    },
    {
      actIndex: 2,
      actLabel: "第 05 场 · 咖啡厅",
      bg: "assets/bg/cafe.jpg",
      sprite: "assets/sprites/xm_firm.png",
      speaker: "小美",
      speakerColor: "#E58BA8",
      isAction: false,
      text: "我对另一半没有物质要求。不过，有另外一个事情，你得答应我——我们约会的时候，我想带着我妹妹宁宁。"
    },
    {
      actIndex: 3,
      actLabel: "第 08–10 场 · 深夜同居",
      bg: "assets/bg/xm_living.jpg",
      sprite: "assets/sprites/nn_normal.png",
      speaker: "系统旁白",
      speakerColor: "#A89F94",
      isAction: true,
      text: "姐妹俩相依为命，约定「永远都不分开」。但搬进小美家后，深夜门缝里的窥视、栏杆外的红毛衣、发梢缠绕的细线……"
    },
    {
      actIndex: 3,
      actLabel: "第 08–10 场 · 深夜同居",
      bg: "assets/bg/nn_door.jpg",
      sprite: "assets/sprites/nn_cold.png",
      speaker: "宁宁",
      speakerColor: "#A98BD4",
      isAction: false,
      text: "……记住，有些门，最好不要在半夜推开。"
    }
  ],

  // 四位核心人物档案
  characters: [
    {
      id: "xs",
      code: "FILE // 01",
      name: "小帅",
      role: "第一人称主角 · 红线观测者",
      color: "#5B8FD6",
      tags: ["28 岁上班族", "看见红线的异能", "九次相亲失败"],
      quote: "“那根只有我能看到的红线，为什么就不能一直缠绕在我爱的人身上呢？”",
      bio: "性格温和略带自嘲的普通青年。拥有自出生起便能看见他人头顶「红线」的能力，却屡屡目睹红线半途断裂。直到遇见头顶红线异常坚韧的小美，他原以为自己终于等来了归宿，却一步步踏入未曾预料的深渊。",
      expressions: [
        { label: "约会日常", src: "assets/sprites/xs_normal.png" },
        { label: "温柔笃定", src: "assets/sprites/xs_happy.png" },
        { label: "深夜惊愕", src: "assets/sprites/xs_shock.png" }
      ]
    },
    {
      id: "xm",
      code: "FILE // 02",
      name: "小美",
      role: "相亲对象 · 温柔守护者",
      color: "#E58BA8",
      tags: ["头顶粗壮红线", "绝对不分开的姐妹", "医院常客"],
      quote: "“父母很早就不在了，我和宁宁说好了，永远都不分开。”",
      bio: "举止得体、笑容甜美的相亲对象，对物质毫无要求，却提出「每次约会都必须带妹妹宁宁」的独特条件。她对妹妹有着近乎执拗的偏爱与保护欲，而在她熟睡后的深夜里，家里似乎总藏着另一段无人诉说的过往。",
      expressions: [
        { label: "甜美笑颜", src: "assets/sprites/xm_normal.png" },
        { label: "认真约定", src: "assets/sprites/xm_firm.png" },
        { label: "深夜紧张", src: "assets/sprites/xm_tense.png" }
      ]
    },
    {
      id: "nn",
      code: "FILE // 03",
      name: "宁宁",
      role: "小美的妹妹 · 如影随形的秘密",
      color: "#A98BD4",
      tags: ["沉默阴郁", "红毛衣", "深夜织线"],
      quote: "“……你们两个，真的打算一直走下去吗？”",
      bio: "小美口中相依为命的妹妹。总是穿着或织着一件显眼的红毛衣，眼神沉寂冷峻，对突然闯入姐妹生活的小帅抱持着难以捉摸的敌意与试探。随着同居日子推移，她房间门后与照片墙上的蛛丝马迹渐渐浮出水面。",
      expressions: [
        { label: "沉默注视", src: "assets/sprites/nn_normal.png" },
        { label: "阴冷侧目", src: "assets/sprites/nn_cold.png" },
        { label: "深夜织衣", src: "assets/sprites/nn_knit.png" }
      ]
    }
  ],

  // 剧情主线与三大分歧节点
  flowNodes: [
    { id: "01", title: "初见红线", type: "start", desc: "大学校园与咖啡厅，揭示看得见却留不住的红线异能。" },
    { id: "04", title: "街头斑马线", type: "junction", branch: "支线一 · 街头红灯", desc: "迟迟不变绿的红灯前，耐心耗尽的瞬间将导向截然不同的命运。" },
    { id: "15", title: "山顶缆车", type: "junction", branch: "支线二 · 缆车让路", desc: "三人同游游乐场，拉住小美还是先让宁宁上车？一次让步开启六段潜行日常。" },
    { id: "32", title: "山路试探", type: "junction", branch: "支线三 · 山路告白", desc: "层层逼近的回忆与试探之中，你敢在山路上说出真正的心意吗？" },
    { id: "37", title: "守护她", type: "final", desc: "37 场主线收束与隐藏的「开发者测试室」终章彩蛋。" }
  ],

  // 八大舞台互动世界地图热点（精确按 1920x1080 原坐标换算百分比）
  worldSpots: [
    {
      id: "university",
      name: "大学校园",
      x: 65.1,
      y: 15.3,
      tag: "序幕 · 第 01 / 33 场",
      bg: "assets/bg/university.jpg",
      desc: "新生报到熙攘的人群里，小帅第一次在人海之中认出了属于自己的那根红线。"
    },
    {
      id: "hospital",
      name: "医院与诊室",
      x: 28.1,
      y: 16.2,
      tag: "核心线索 · 多场次",
      bg: "assets/bg/hospital.jpg",
      desc: "消毒水气味弥漫的走廊与医生办公室，急诊记录与过快消耗的安眠药静静陈列其中。"
    },
    {
      id: "xiaoshuai",
      name: "小帅家",
      x: 15.4,
      y: 37.0,
      tag: "第 03 场 · 深夜独白",
      bg: "assets/bg/xs_room.jpg",
      desc: "丢在床脚的玫瑰、被删除的好友提示，记录着 28 岁第九次相亲失败后的疲惫。"
    },
    {
      id: "xiaomei",
      name: "小美家",
      x: 83.3,
      y: 37.0,
      tag: "主舞台 · 第 08–37 场",
      bg: "assets/bg/xm_living.jpg",
      desc: "看似温暖静谧的姐妹合居公寓，客厅、卧室与露台却在入夜后频频传来细碎异常。"
    },
    {
      id: "restaurant",
      name: "餐厅",
      x: 31.3,
      y: 56.9,
      tag: "第 07 场 · 搬家邀约",
      bg: "assets/bg/restaurant.jpg",
      desc: "温暖灯光下的晚餐桌，小美向小帅提出「搬来一起住」的邀约，关系正式跨过界线。"
    },
    {
      id: "street",
      name: "都市大街",
      x: 50.0,
      y: 55.1,
      tag: "第 04 场 · 首个分歧点",
      bg: "assets/bg/crosswalk.jpg",
      desc: "川流不息的十字路口与咖啡厅外街景，等不完的红灯成为全剧第一个致命选择。"
    },
    {
      id: "cinema",
      name: "电影院",
      x: 81.3,
      y: 71.8,
      tag: "第 06 场 · 三人约会",
      bg: "assets/bg/cinema.jpg",
      desc: "银幕微光闪烁的黑暗影厅，本该属于两人的约会座位旁，宁宁安静地坐在侧畔。"
    },
    {
      id: "ningning",
      name: "宁宁的房间",
      x: 48.4,
      y: 81.5,
      tag: "禁区 · 翌日夜路",
      bg: "assets/bg/nn_room.jpg",
      desc: "虚掩的房门、镜前梳头的背影与贴满墙壁的照片——一切答案的起点。"
    }
  ],

  // 实机游玩录屏与 9 张实机截屏
  gameplay: {
    video: {
      src: "assets/gameplay/gameplay_demo.mp4",
      poster: "assets/gameplay/shot_08.jpg",
      title: "《红线》实机游玩演示录屏",
      desc: "完整呈现游戏内实时对话框、立绘表情切换、分支抉择提示与 Ren'Py 底部快捷菜单交互节奏。"
    },
    screenshots: [
      { scene: "CH.01 · 大学校园", title: "序幕独白：平凡的 28 岁与特异功能", src: "assets/gameplay/shot_01.jpg" },
      { scene: "CH.01 · 大学校园", title: "初见红线：扶住倒下的行李箱", src: "assets/gameplay/shot_02.jpg" },
      { scene: "CH.09 · 小美家客厅", title: "深夜试探：手里拿着毛线球的宁宁", src: "assets/gameplay/shot_03.jpg" },
      { scene: "CH.10 · 小美卧室", title: "深夜追问：你和宁宁在聊什么啊？", src: "assets/gameplay/shot_04.jpg" },
      { scene: "CH.11 · 深夜浴室", title: "惊魂未定：用冷水强迫自己平静", src: "assets/gameplay/shot_05.jpg" },
      { scene: "CH.13 · 星夜露台", title: "月光对峙：撞见小美与宁宁私语", src: "assets/gameplay/shot_06.jpg" },
      { scene: "CH.14 · 山脚游乐场", title: "暴风雨前的宁静：三人的合影邀约", src: "assets/gameplay/shot_07.jpg" },
      { scene: "CH.15 · 高空缆车", title: "关键分歧点：让宁宁先上车还是拉住小美", src: "assets/gameplay/shot_08.jpg" },
      { scene: "CH.15-3 · 宁宁门外", title: "虚掩的房门：门缝里透出的暖光", src: "assets/gameplay/shot_09.jpg" }
    ]
  },

  // 精选无剧透画廊场景
  gallery: [
    { title: "新生报到的红线", scene: "CH.01 · 大学校园", src: "assets/bg/university.jpg" },
    { title: "格外的粗壮红线", scene: "CH.05 · 咖啡厅", src: "assets/bg/cafe.jpg" },
    { title: "等不完的红灯", scene: "CH.04 · 街头斑马线", src: "assets/bg/crosswalk.jpg" },
    { title: "银幕前的三个人", scene: "CH.06 · 电影院", src: "assets/bg/cinema.jpg" },
    { title: "红毛衣与质问", scene: "CH.09 · 小美家客厅", src: "assets/bg/xm_living.jpg" },
    { title: "栏杆外的红毛衣", scene: "CH.13 · 深夜露台", src: "assets/bg/balcony.jpg" },
    { title: "三人的游乐场合影", scene: "CH.14 · 山脚游乐场", src: "assets/bg/amusement.jpg" },
    { title: "谁先上缆车", scene: "CH.15 · 高空缆车", src: "assets/bg/cablecar.jpg" }
  ],

  // 四重封印结局海报墙（防剧透模糊展示）
  endings: [
    {
      id: "main",
      code: "ENDING 01 // MAIN ROUTE",
      name: "主线终局 · 我也会守护她",
      hint: "经历全篇 37 场悬疑抽丝剥茧后解锁，通关后自动触发「开发者测试室」终章彩蛋。",
      poster: "assets/posters/ending_main.jpg"
    },
    {
      id: "crash",
      code: "ENDING 02 // BRANCH 04-1",
      name: "支线一 · 红灯下的撞击",
      hint: "第 04 场丧失耐心闯过红灯触发，附带隐藏成就「我还以为是减速带呢」与主创吐槽。",
      poster: "assets/posters/ending_crash.jpg"
    },
    {
      id: "cable",
      code: "ENDING 03 // BRANCH 15-1~6",
      name: "支线二 · 不再追问的秘密",
      hint: "第 15 场选择让宁宁先上缆车后开启，跨越 6 个分场的暗流生活与沉默妥协。",
      poster: "assets/posters/ending_cable.jpg"
    },
    {
      id: "confess",
      code: "ENDING 04 // BRANCH 32-1~2",
      name: "支线三 · 三人同行的山路",
      hint: "第 32 场山路试探坦白心意触发，解锁截然不同的三人关系归宿。",
      poster: "assets/posters/ending_confess.jpg"
    }
  ],

  // 三轨原生 BGM
  tracks: [
    {
      id: "daily",
      title: "01. 都市日常 · 细线微光",
      subtitle: "BGM_DAILY · 主线与支线日常场景配乐",
      src: "assets/audio/bgm_daily.wav",
      durationHint: "温柔略带疏离的钢琴与弦乐氛围"
    },
    {
      id: "horror",
      title: "02. 翌日夜路 · 暗影逼近",
      subtitle: "BGM_HORROR · 横版惊悚演出专属配乐",
      src: "assets/audio/bgm_horror.wav",
      durationHint: "低频脉冲与渐强呼吸压迫感"
    },
    {
      id: "devstudio",
      title: "03. 创作者工作室 · 幕后喧嚣",
      subtitle: "BGM_DEVSTUDIO · 隐藏彩蛋与主创剧场配乐",
      src: "assets/audio/bgm_devstudio.wav",
      durationHint: "跳脱悬疑基调的轻快元叙事彩蛋曲"
    }
  ],

  // 七位主创团队成员（按 devstudio.rpy 真实角色名与代表色）
  staff: [
    {
      code: "DEV // 01",
      name: "宋梓豪",
      role: "程序统筹 / 彩蛋导演",
      color: "#E8703F",
      avatar: "assets/dev/songzihao_01.png",
      tag: "“只要干不完就往死里干”"
    },
    {
      code: "DEV // 02",
      name: "宋雅琳",
      role: "美术素材 / 视觉润色",
      color: "#E58BA8",
      avatar: "assets/dev/songyalin_01.png",
      tag: "“这个图到底怎么去水印啊”"
    },
    {
      code: "DEV // 03",
      name: "张聪",
      role: "流程架构 / 剧情导览",
      color: "#7CC08F",
      avatar: "assets/dev/zhangcong_01.png",
      tag: "“点击剧情流程解锁更多走向”"
    },
    {
      code: "DEV // 04",
      name: "朱肖尚",
      role: "系统支持 / 氛围协作",
      color: "#D8C48A",
      avatar: "assets/dev/zhuxiaoshang_01.png",
      tag: "“老大歇一会儿吧歇一会儿”"
    },
    {
      code: "DEV // 05",
      name: "李沐阳",
      role: "演出编排 / 惊悚节奏",
      color: "#5B8FD6",
      avatar: "assets/dev/limuyang_01.png",
      tag: "“这也算另一种意义的 jumpscare”"
    },
    {
      code: "DEV // 06",
      name: "郭姝涵",
      role: "分支引导 / 叙事提示",
      color: "#A98BD4",
      avatar: "assets/dev/guoshuhan_01.png",
      tag: "“一起解锁全新的故事吧！”"
    },
    {
      code: "DEV // 07",
      name: "钟家沂",
      role: "交互调试 / 技术支援",
      color: "#6EC6C0",
      avatar: "assets/dev/zhongjiayi_01.png",
      tag: "“这不是你故意设定的恶趣味吗”"
    }
  ],

  // 开发者工作室隐藏互动小剧场（摘自 devstudio.rpy 原味台词）
  devStudioDialogue: [
    {
      speaker: "系统旁白",
      color: "#A89F94",
      avatar: null,
      text: "这里是创作者工作室。距离提交版本还有最后几小时，屏幕前的七个人正忙得不可开交。"
    },
    {
      speaker: "宋梓豪",
      color: "#E8703F",
      avatar: "assets/dev/songzihao_09.png",
      shake: true,
      text: "干活干活干活了！！！只要干不完就往死里干！"
    },
    {
      speaker: "李沐阳",
      color: "#5B8FD6",
      avatar: "assets/dev/limuyang_01.png",
      text: "老大慢点慢点慢点……（画面发生剧烈抖动）"
    },
    {
      speaker: "朱肖尚",
      color: "#D8C48A",
      avatar: "assets/dev/zhuxiaoshang_01.png",
      text: "老大歇一会儿吧歇一会儿，喝口水先。"
    },
    {
      speaker: "宋雅琳",
      color: "#E58BA8",
      avatar: "assets/dev/songyalin_01.png",
      text: "我不行了，这张背景图到底怎么去水印啊——"
    },
    {
      speaker: "钟家沂",
      color: "#6EC6C0",
      avatar: "assets/dev/zhongjiayi_01.png",
      text: "别慌，你点开菜单选这个选项就好了。"
    },
    {
      speaker: "张聪",
      color: "#7CC08F",
      avatar: "assets/dev/zhangcong_01.png",
      text: "欢迎来到《红线》宣传页的隐藏彩蛋！在正式版游戏主菜单右下角，也藏着同一个「开发者工作室」入口哦。"
    },
    {
      speaker: "郭姝涵",
      color: "#A98BD4",
      avatar: "assets/dev/guoshuhan_01.png",
      text: "如果在游戏里遇到分支卡关，记得点击主界面的「剧情流程」，那里可以直达任意已读或分歧场次，一起解锁全部 4 重结局吧！"
    }
  ]
};
