/*
 * 站点数据（演示内容）
 * ------------------------------------------------------------------
 * 这里只放"数据"，不放任何渲染逻辑；渲染在 main.js 中完成。
 * 想换成自己的信息，只需要改这一个文件。
 * 考核要求：虚构的经历与项目必须标注为演示内容。
 */
window.SITE_DATA = {
  profile: {
    nickname: "深蓝",
    tagline: "电控组预备成员 · 喜欢把硬件信号接到网页上",
    intro:
      "我正在准备电控组的第二轮考核，方向选了前端软件。这个站点本身就是一个练习项目：" +
      "用原生 HTML、CSS 和 JavaScript 搭出导航、介绍、技能、项目和联系五个部分，" +
      "并且把数据、渲染和样式分开写，方便以后维护。",
    email: "demo@example.com",
    github: "https://github.com/"
  },

  skills: [
    { name: "HTML 语义化结构", level: 78, note: "header / nav / main / section，标题层级清楚" },
    { name: "CSS 布局与响应式", level: 72, note: "Flex、Grid，360px 到 1280px 可用" },
    { name: "JavaScript DOM 操作", level: 70, note: "创建节点、事件绑定、筛选渲染" },
    { name: "Git 基础流程", level: 55, note: "提交、分支、Pull Request、revert" },
    { name: "Arduino / ESP32 入门", level: 40, note: "点亮 LED、读按键，尚未独立完成串口解析" }
  ],

  /* 分类是筛选按钮的唯一数据来源，改这里就会同步生成按钮 */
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
      name: "个人作品集网站",
      summary: "当前这个站点：五个版块、分类筛选、深浅主题记忆、360px 起可用。",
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
