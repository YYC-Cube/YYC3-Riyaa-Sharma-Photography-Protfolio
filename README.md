# Riya Sharma 摄影作品集 — YYC3-Riyaa-Sharma-Photography-Protfolio

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Riyaa-Sharma-Photography-Protfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Riyaa-Sharma-Photography-Protfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-65%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

社交媒体创作者作品集：Hero 卷轴、作品筛选（Reels/Brand/Travel/People）、流程幕后、卷轴墙与联系方式，快门音效（WebAudio 回退）与三主题切换。基于 React 19 + framer-motion 15 + Vite 8 + Tailwind CSS 4，内容与代码分离（`src/content.ts`）。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **内容驱动**（`src/content.ts`，46 行）：品牌文案、8 个项目（照片+视频）、流程步骤与联系链接集中一处，改一处即全站生效。
- **交互动效**（`src/App.tsx`，431 行）：framer-motion `AnimatePresence`/`useInView`/`useReducedMotion`，Hero 逐行动画、视频 hover 预览与光标细节。
- **作品筛选**：All/Reels/Brand/Travel/People 分类过滤与预览标记。
- **快门音效**：`shutter.mp3` + `AudioContext` WebAudio 合成回退，音量静音切换。
- **三主题**：Midnight Neon / Sunset Cinema / Mint Pop，偏好持久化 localStorage（`stored`/`save` 安全封装）。
- **媒体降级**：图片加载失败自动降级为占位说明（`Photo` broken 态）。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["content.ts 内容数据"]
    B --> C["App 组件树（Hero/Work/Process/Reels/Contact）"]
    C --> D["framer-motion 动效层"]
    C --> E["Photo/Video 媒体组件"]
    C --> F["主题切换 + localStorage"]
    C --> G["快门音效 + WebAudio 回退"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/content.ts` | 全站内容数据（文案/项目/流程/联系） |
| `src/App.tsx` | 全部 UI 与交互逻辑（单文件 431 行） |
| `public/media/` | 照片/视频媒体资产 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器本地作品集：无账号、无上传、无追踪与遥测，主题偏好仅存于 localStorage。
- 全部媒体（照片/视频/快门音效）随仓库分发，不外取用户数据。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-riyaa-sharma-photography-protfolio/README.md) · [架构说明](./docs/yyc3-riyaa-sharma-photography-protfolio/yyc3-riyaa-sharma-photography-protfolio-架构说明.md) · [快速开始与构建测试](./docs/yyc3-riyaa-sharma-photography-protfolio/yyc3-riyaa-sharma-photography-protfolio-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-riyaa-sharma-photography-protfolio/yyc3-riyaa-sharma-photography-protfolio-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A social-media creator portfolio: hero reels, work filtering (Reels/Brand/Travel/People), behind-the-scenes process, a reels wall and contact, with a shutter sound (WebAudio fallback) and three switchable themes. Built with React 19, framer-motion 15, Vite 8 and Tailwind CSS 4, with content decoupled from code (`src/content.ts`). Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Content-driven** (`src/content.ts`, 46 lines): brand copy, 8 projects (photos + videos), process steps and contact links centralized in one place — edit once, apply site-wide.
- **Interactive motion** (`src/App.tsx`, 431 lines): framer-motion `AnimatePresence`/`useInView`/`useReducedMotion`, hero line-by-line animation, hover video previews and cursor details.
- **Work filtering**: All/Reels/Brand/Travel/People category filters with preview markers.
- **Shutter sound**: `shutter.mp3` with an `AudioContext` WebAudio synthesis fallback and a mute toggle.
- **Three themes**: Midnight Neon / Sunset Cinema / Mint Pop, persisted via localStorage (`stored`/`save` safe wrappers).
- **Media fallback**: broken images gracefully degrade to placeholder captions (`Photo` broken state).

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["content.ts data"]
    B --> C["App tree (Hero/Work/Process/Reels/Contact)"]
    C --> D["framer-motion layer"]
    C --> E["Photo/Video media components"]
    C --> F["Theme switch + localStorage"]
    C --> G["Shutter sound + WebAudio fallback"]
```

### Security / Privacy

- Pure browser-local portfolio: no accounts, no uploads, no tracking or telemetry — theme preferences persist only in localStorage.
- All media (photos/videos/shutter sound) ships with the repo; no external fetches of user data.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
