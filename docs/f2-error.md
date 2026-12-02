# F2 报错记录

## 现象

把题目给的代码存成 HTML 文件打开，点「切换主题」按钮没有任何反应。

## 控制台报错

```
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')
```

## 原因

按钮的 id 是 `theme-toggle`，代码里写的是 `document.querySelector("#theme")`。

页面上没有 id 为 `theme` 的元素，查询返回 `null`，下一行对 `null` 调用 `addEventListener` 就报错了，监听器根本没能绑上去。

## 修复

把选择器改成：

```js
const button = document.querySelector("#theme-toggle");
```

只改这一句。修复后的文件在 `practice/f2-theme-fix/index.html`。

## 验证

| 操作 | 结果 |
| --- | --- |
| 打开页面 | 白底黑字，控制台没有报错 |
| 点一次 | 变深色 |
| 再点一次 | 变回浅色 |

## 补充

现在刷新页面会回到浅色，因为主题只存在内存里。要刷新后保留，需要写进 localStorage，这部分在 F3 里做了。
