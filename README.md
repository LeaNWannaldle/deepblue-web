# 个人作品集

电控组第二轮考核，前端方向。

## 项目目标

做一个展示个人信息和项目的静态网站。包含导航、个人介绍、技能、项目、联系五个部分，项目可以按分类筛选、按关键词搜索，支持深浅主题切换，手机和电脑上都能用。

## 目录

```
deepblue-web/
├─ README.md
├─ .gitignore
├─ assets/screenshots/     页面截图
├─ docs/                   说明和记录
├─ practice/f2-theme-fix/  F2 修复后的练习文件
└─ site/                   网站代码
   ├─ index.html
   ├─ css/style.css
   ├─ js/data.js           介绍、技能、项目数据
   ├─ js/main.js           渲染和交互
   └─ assets/              头像和六张表情图
```

## 环境

- Windows 11
- Chrome / Edge
- Python 3.14.10
- Git 2.56.1

## 启动

在项目根目录运行：

```powershell
python -m http.server 8000 --directory site
```

然后浏览器打开 http://localhost:8000

## 说明

页面里的人名、项目、联系方式都是演示内容，不是真实信息。
