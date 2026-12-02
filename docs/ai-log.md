# AI 协作记录

本轮考核允许使用 AI 辅助，但需求拆解、资料核验、实际测试与最终提交由本人完成。
下面记录三次有代表性的协作，按「我提出什么 → AI 给了什么 → 我怎么核验」组织。

---

## 记录一：需求拆解（把考核要求拆成可执行的站点结构）

**我的输入**：把 F3 的 7 条必做内容贴给 AI，要求先不要写代码，只给出页面结构与文件划分，并指出哪些要求最容易漏。

**AI 的输出**：
- 建议 `data.js` 只放数据、`main.js` 只放渲染，`index.html` 不出现硬编码项目；
- 提醒 localStorage 必须用 `try/catch`，因为题目明确要求「存储不可用时仍可显示与切换」；
- 提醒焦点可见性要用 `:focus-visible`，不能用 `:focus`（鼠标点击也会出框）。

**我的核验**：逐条对照题面 7 条要求，确认没有遗漏项；`try/catch` 与 `:focus-visible` 两条我自己也不确定，去 MDN 查了对应章节后才采纳。

---

## 记录二：功能实现（主题切换与持久化）

**我的输入**：要求实现深浅主题，刷新后保留，并且存储不可用时不报错、不影响切换。

**AI 的输出**：给出 `applyTheme()` 与 `storage.get/set` 两个函数的实现，用 `data-theme` 属性挂在 `<html>` 上，CSS 用变量覆盖。

**我的核验**：
- 手动在 DevTools 里删掉 `localStorage` 的键再刷新，确认回落到系统偏好而不是报错；
- 在 Console 里执行 `localStorage.setItem = () => { throw new Error('x') }` 模拟存储不可用，确认切换到深色仍然生效、页面没有中断。

> 待补充：实际的截图与控制台输出。

---

## 记录三：核验与修复（F2 的 null 报错）

**我的输入**：F2 的代码点击无反应，把控制台报错原文贴给 AI，问「为什么是 null」。

**AI 的输出**：指出 `querySelector("#theme")` 与按钮 id `theme-toggle` 不匹配，返回 `null`，随后 `addEventListener` 抛 `TypeError`，脚本中断。

**我的核验**：我没有直接采纳，而是在 Console 里单独执行 `document.querySelector("#theme")` 确认返回 `null`，再执行 `document.querySelector("#theme-toggle")` 确认能拿到按钮；改完后连续点击两次验证深色与浅色往返正常。

> 待补充：验证截图。
