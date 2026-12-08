# AI 协作记录

使用的工具：DeepSeek Harness（用于解释概念、写代码和跑测试）。

## 1. 需求拆解

我把 F3 的七条要求发给 AI，让它帮我列页面要分成哪几个部分、文件怎么分。

它建议数据单独放 `data.js`，渲染放 `main.js`，我按这个分了两个文件。

## 2. 功能实现

让 AI 写主题切换，要求刷新以后还能记住。它给的代码用 localStorage 存。

我自己加上了 `try/catch`，因为题面写了存储不可用的时候网站不能崩。

## 3. 报错修复

F2 的按钮点了没反应，控制台报 `Cannot read properties of null`。

AI 说是选择器和 id 对不上，我改成 `#theme-toggle` 以后就正常了。
