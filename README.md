# 立体书：约束越多，作品越能脱颖而出（Remotion 复刻）

用 [Remotion](https://www.remotion.dev/) 复刻 motionface 动效片段 `ad1b3f0a-1770-4743-a28f-9a7ad9c378af`。

- 画幅 1920×1080，30 fps，共 1146 帧（38.2 秒）
- 全部画面由 React 组件与 CSS 3D 变换绘制，不依赖外部图片、视频或字体文件

## 运行

需要 Node.js 18 及以上。

```bash
npm ci            # 按 package-lock.json 安装依赖
npm run dev       # 打开 Remotion Studio 预览
npm run render    # 渲染成片到 out/popup-book.mp4
npm run still     # 导出第 600 帧静帧到 out/still.png
npm run typecheck # TypeScript 类型检查
```

如果本机已经装了 Chrome，可以加上 `--browser-executable=/path/to/chrome`，跳过 Remotion 自动下载浏览器这一步，例如：

```bash
npx remotion render PopupBook out/popup-book.mp4 --browser-executable=/usr/bin/google-chrome
```

字幕使用系统里的中文衬线字体，优先级依次为 Noto Serif SC、Noto Serif CJK SC、思源宋体、宋体。

## 分镜（对照参考视频）

| 时间 (秒) | 画面 | 字幕 |
|---|---|---|
| 0–4 | 木桌上的 OMNI「AI VIDEO MODEL」机器；一句话提示词卡片被塞进投币口，摇柄转动，吐出一张纸，盖上红色 ✕ 章 | 我通常不会给Omni模型直接写提示词 |
| 4–7.8 | 镜头右移到摊开的空白书；「我」和「+Gemini」两侧交替冒出图标气泡；红、橙、绿、蓝几层彩纸落在书上 | 而是反复和 Gemini 对话 / 产生一套视频生成提示词 |
| 7.8–10 | 书合上，露出深青色封面和金字标题「视频生成提示词」，底边伸出五色索引签 | 例如我会从不同的角度进行约束 |
| 10–12 | 书立起打开，五张约束标签落在书前：世界观·故事、时间跨度、时代背景、画面风格、节奏·声音 | 同上 |
| 12–14.6 | 立体书场景升起：夜海、月亮、彩色小屋、灯塔光束、海浪、草地，还有穿黄色雨衣的女孩 | 例如世界观和故事背景层面 |
| 14.6–16.8 | 四格手风琴式胶片立起，格子里是铅笔草稿 | 这条片子的时间跨度 |
| 16.8–19.8 | 胶片上出现镜头编号和年份（1920、1969、1998、2088），火车、火箭、复古电脑三件道具立起 | 每个镜头都有哪些特殊的时代背景 |
| 19.8–22.3 | 胶片格依次上色，变成各自的画风 | 什么样的画面风格 |
| 22.3–26.6 | 紫色喇叭和声波弹出；五张标签依次打上红勾 | 同时剪辑节奏和声音 / 设计也会一同定义 |
| 26.6–30.8 | 镜头拉远：左边是 OMNI 机器，右边是立体书；机器贴上「平均水平」标签，中间出现红色「≠」 | 跨模态的约束往往能让AI / 产出不同于平均水平的内容 |
| 30.8–35.5 | 机器被压扁，大量雷同纸张喷涌而出，铺满桌面，书被盖住 | 在内容不再稀缺的今天 / 足够多的约束意味着独特性 |
| 35.5–38.2 | 立体书从纸堆中重新弹开，场景升起，标签带着红勾回到原位 | 也能让一条视频脱颖而出 |

## 代码结构

```
src/
  index.ts            注册 Remotion 根组件
  Root.tsx            Composition「PopupBook」
  PopupBook.tsx       主场景：世界坐标、镜头关键帧、各对象的摆放
  timeline.ts         字幕时间轴、配色、字体、缓动和关键帧工具函数
  components/
    Table.tsx         木纹桌面和暗角
    OmniBox.tsx       OMNI 机器（CSS 3D 盒子）、提示词卡片、退回纸、印章
    Book.tsx          3D 立体书：开合、封面、弹出的场景、胶片、道具
    Art.tsx           SVG 插画：海边夜景、四格画面、女孩、火车、火箭、电脑、喇叭、图标
    Tags.tsx          五张约束标签和红勾
    Dialogue.tsx      「我」和「+Gemini」的对话气泡、「≠」符号
    Papers.tsx        雷同纸张喷涌和散落
    Caption.tsx       底部字幕卡片
```

## 说明

参考视频只用来分析构图、配色、节奏和转场。本仓库没有包含参考视频，所有画面都是用代码重新绘制的。
