window.SITE_DATA = {
  profile: {
    nickname: "蛙？哇！",
    tagline: "一只住在黄色宇宙里的奶蛙，负责接住所有想说的话",
    intro:
      "这里是一只奶蛙的自我介绍页。从上到下依次是介绍、六种随时可以摆出来的姿势、做过的东西，以及联系方式。" +
      "页面用原生 HTML、CSS 和 JavaScript 写成，数据单独放在 data.js 里。",
    email: "zzu_naiwa@outlook.com",
    github: "https://github.com/LeaNWannaldle"
  },

  skills: [
    {
      name: "捧腹大笑",
      desc: "笑到弯腰，接一个确实好笑的梗",
      image: "./assets/pengfu.webp",
      gif: "./assets/pengfu.gif",
      focus: "50% 22%",
      effect: "gif"
    },
    {
      name: "点赞",
      desc: "把大拇指伸到镜头前，给你一个大赞",
      image: "./assets/dianzan.webp",
      gif: "./assets/dianzan.gif",
      focus: "48% 20%",
      effect: "gif"
    },
    {
      name: "变成奶蛋",
      desc: "缩成一颗圆滚滚的奶蛋，安静待着",
      image: "./assets/naidan.webp",
      focus: "50% 12%",
      effect: "zoom"
    },
    {
      name: "龙行龘龘",
      desc: "一路跑着，突然摔了个跟头",
      image: "./assets/longxing.webp",
      gif: "./assets/longxing.gif",
      focus: "50% 22%",
      effect: "gif"
    },
    {
      name: "侧眼看你",
      desc: "双手放在肚前，侧眼观察一下",
      image: "./assets/ceyan.webp",
      focus: "34% 7%",
      effect: "zoom"
    },
    {
      name: "奶问",
      desc: "一手抬起，认真打个招呼",
      image: "./assets/naiwen.webp",
      focus: "50% 20%",
      effect: "shake"
    }
  ],

  categories: [
    { id: "all", label: "全部" },
    { id: "hardware", label: "嵌入式" },
    { id: "web", label: "前端" },
    { id: "tool", label: "工具脚本" }
  ],

  projects: [
    {
      name: "ESP32-S3 串口小灯",
      summary: "用串口命令控制外接 LED，并统计按键次数；带 20ms 去抖与按键计数。",
      category: "hardware",
      link: null
    },
    {
      name: "面包板按键计数器",
      summary: "面包板上搭按键与限流电阻，观察抖动现象，并用状态机替代 delay 阻塞。",
      category: "hardware",
      link: null
    },
    {
      name: "奶娃作品集网站",
      summary: "当前这个站点：五个版块、分类筛选、关键词搜索、深浅主题记忆。",
      category: "web",
      link: null
    },
    {
      name: "批量图片改名脚本",
      summary: "按日期与序号重命名截图，先预览再执行，避免误改。",
      category: "tool",
      link: null
    }
  ]
};
