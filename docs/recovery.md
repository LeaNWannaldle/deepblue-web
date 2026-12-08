# 恢复练习记录

## 一、练习分支

分支地址：https://github.com/LeaNWannaldle/deepblue-web/tree/exercise/recovery

| 提交 | 内容 |
| --- | --- |
| `9fe90e0` | 新增恢复练习文件，状态 ready |
| `895e682` | 把状态改成 broken，用于演示撤销 |
| `a7bdd82` | Revert "把状态改成 broken，用于演示撤销" |

撤销以后 `docs/recovery-note.txt` 又变回 `status=ready`，原来那两个提交都还在历史里，没有删掉。

## 二、在新目录里复现

把仓库 clone 到一个新文件夹，按 README 启动：

```
git clone https://github.com/LeaNWannaldle/deepblue-web.git
cd deepblue-web
python -m http.server 8000 --directory site
```

结果：

| 地址 | 状态码 |
| --- | --- |
| `/` | 200 |
| `/css/style.css` | 200 |
| `/js/data.js` | 200 |
| `/js/main.js` | 200 |
| `/assets/avatar.svg` | 200 |

页面标题显示正常，目录里没有 `.env` 之类的敏感文件。

漏掉的步骤：第一次启动时端口一直没监听，换成 `--bind 127.0.0.1` 指定只绑本机地址以后才正常起来。

## 三、标签

v0.1.0

## 四、clone、pull、commit、push、revert 各自用于什么场景
- `clone`：把远程仓库完整下载到本地，得到一个能直接用的副本
- `pull`：把远程仓库的新提交拉到本地
- `commit`：把当前改动存成一条本地记录
- `push`：把本地提交传到远程仓库
- `revert`：生成一条反向提交，把某次改动的效果撤掉，原来的历史保留
