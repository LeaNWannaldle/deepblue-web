# F2 主题按钮失效：报错分析与修复

## 现象

把题目给的 HTML 存成文件后用浏览器打开，点击「切换主题」按钮没有任何反应，页面背景不变化。

## 控制台报错

打开开发者工具 Console，点击按钮前后都能看到一条红色错误：

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
```

## 根本原因

```js
const button = document.querySelector("#theme");
button.addEventListener("click", () => { ... });
```

`document.querySelector("#theme")` 按 id 查找元素，但页面上按钮的 id 是 `theme-toggle`，文档里并不存在 id 为 `theme` 的元素，所以查询返回 `null`。

脚本在第二行就对一个 `null` 调用 `.addEventListener`，抛出 `TypeError`，脚本执行中断，点击事件的监听器从头到尾没有绑定成功。所以不是「样式写错了」，也不是「事件没触发」，而是**选择器与元素 id 不匹配，导致绑定步骤根本没执行**。

## 最小修复

把选择器改成和 id 一致：

```js
const button = document.querySelector("#theme-toggle");
```

只改这一处即可，其余代码不动。修复后的完整文件见 `practice/f2-theme-fix/index.html`。

## 实际验证

| 步骤 | 操作 | 预期 | 结果 |
| --- | --- | --- | --- |
| 1 | 打开修复后的页面 | 白底黑字，控制台无报错 | 待填写 |
| 2 | 点击一次 | 变深色（#202020 底、白字） | 待填写 |
| 3 | 再点击一次 | 回到浅色 | 待填写 |

## 关于刷新后保留

当前版本只改内存里的 class，刷新就回到浅色。要跨刷新保留，需要把选择写进 `localStorage`，并在页面加载时读回来。这部分按题目要求放在 F3 中实现，见 `site/js/main.js` 的主题逻辑。
