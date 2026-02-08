# personal-homepage03 项目复盘与流程记录

## 项目目标
- 搭建个人主页 V0.1（桌面端优先）
- 完成结构 → 视觉 → 交互 → SEO → 构建 → 部署

## 结构与模块（最终版）
- 顶部栏：Name + 一句话简介 + 导航
- Hero（数字身份名片）
  - 角色标题、Slogan、CTA
  - 呼吸灯 + 打字机效果
- 三大区块：
  1) 专业领域（3 子块）
  2) AI 相关（AI 项目 / AI 工具 / AI 动态）
  3) 终身成长（行动力 / 人生管理系统 / 思维进化）
- 成长专栏精选
- 社交媒体入口
- 订阅入口

## 视觉风格（迭代后版本）
- 深色科技感 + 霓虹配色
- 关键词：高对比、发光、深色面板、卡片浮起
- 一级标题：青绿色
- 二级标题：高亮紫色
- Hero：高对比白字 + 霓虹强调
- 顶栏：亮色底，深色字体

## 技术与实现
- Next.js（App Router）
- 字体：Noto Sans SC + Space Grotesk（next/font/google）
- 数据：`src/data`（profile/domains/ai-projects/ai-updates/growth/socials/tools.json/posts.json）
- 动效：
  - Slogan 打字机
  - 呼吸灯指示点

## 关键文件
- 页面：`v0.1/src/app/page.tsx`
- 全局样式：`v0.1/src/app/globals.css`
- 元信息/SEO：`v0.1/src/app/layout.tsx`
- 配置：`v0.1/next.config.ts`

## 构建与静态导出
- 采用 `output: "export"` 进行静态导出
- 构建命令：`npm run build`
- 生成目录：`v0.1/out/`
- 静态入口：`v0.1/out/index.html`

## GitHub 发布步骤
1. `git init`
2. `git add .`
3. `git commit -m "chore: initial homepage v0.1"`
4. `git remote add origin https://github.com/aimeewang011-art/personal-homepage03.git`
5. `git push -u origin main`

## Vercel 部署步骤
- 项目根目录：`v0.1`
- Framework Preset：Other（静态站）
- Build Command：`npm run build`
- Output Directory：`out`
- 部署后访问线上链接

## 常见问题与解决
- JSON 读取报错：去掉 UTF-8 BOM
- `@import` 字体报错：改用 `next/font/google`
- 端口占用：清理 3000/3001/3002
- 视觉不更新：确认使用 dev server 而非 `next start`

---

# 复刻项目说明（vibecoding4）

目标：复刻上述流程，但内容主题改为
**“AI训练营第4期 Vibe Coding 实战训练营个人成果展示页”**。

复刻时保持一致：
- 信息结构与模块布局
- 技术栈与目录结构
- 构建与部署流程

仅替换：
- 文案内容
- 展示成果素材与项目描述
- 相关链接
