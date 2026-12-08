F2报错记录

现象

把题目给的代码存成 HTML 文件打开，点切换主题按钮没有任何反应。

控制台报错

Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')

原因

按钮的 id 是theme-toggle，代码里写的是document.querySelector("#theme")。

页面上没有 id 为theme的元素，查询返回null，下一行对null调用addEventListener就报错了，监听器根本没能绑上去

修复

把选择器改成：

 `const button = document.querySelector("#theme-toggle")`;

修复后的文件在 `practice/f2-theme-fix/index.html`。

验证
打开页面，白底黑字，点一次变深色，再点一次变回浅色。控制台没有报错

补充

现在刷新页面会回到浅色，因为主题只存在内存里。要刷新后保留，需要写进 localStorage，这部分在 F3 里做了
