[English](README.md) | [中文文档](README_CN.md)

# FoxTerm

> 快速、私密的终端工具 — 由工程师打造，为工程师而生。

SSH · VNC · SFTP · Docker · Podman — 高性能、隐私优先的终端套件，支持 macOS 和 iOS。原生 Swift + Metal，零遥测。

## 功能特性

- **SSH 终端** — ed25519、主机密钥校验、256 色、UTF-8、近零延迟
- **SFTP 文件管理** — 原生速度的安全传输
- **Metal 加速 VNC** — 流畅远程桌面，GPU 渲染
- **Docker & Podman** — 可视化容器管理
- **实时系统监控** — CPU、内存、温度、网络、磁盘、运行时间
- **原生性能** — 基于 Swift、Metal 及 C 原生库（OpenSSL、libssh、libvncclient）构建，非 Electron 套壳
- **零遥测** — 无追踪、无分析、无数据收集
- **硬件隔离凭据** — 私钥存储于 Apple 安全隔区与钥匙串
- **加密 iCloud 同步** — 配置通过你的私有 iCloud 容器加密同步

## 下载

| 平台 | 链接 |
|------|------|
| macOS & iOS/iPadOS | [App Store](https://apps.apple.com/us/app/foxterm/id6760452891) |
| 官网 | [foxterm.app](https://foxterm.app) |

FoxTerm 仅通过 App Store 分发。

## 核心库

| 仓库 | 说明 |
|------|------|
| [SSH](https://github.com/foxterm/SSH) | SSH 核心 — 会话、SFTP、SCP、Shell、端口转发、主机监控 |
| [VNC](https://github.com/foxterm/VNC) | VNC 客户端 — 远程桌面、帧渲染、键鼠输入、剪贴板 |
| [libetos](https://github.com/foxterm/libetos) | C 工具库 — Socket、缓冲区、加密、同步原语、Base64 |
| [Sync](https://github.com/foxterm/Sync) | 并发原语 — Atomic、Mutex、WaitGroup |
| [Proxy](https://github.com/foxterm/Proxy) | 网络代理 — SOCKS5、HTTP CONNECT |
| [Extension](https://github.com/foxterm/Extension) | Foundation 扩展 — String、Data、Integer、Color、IP、Net |
| [ChartUI](https://github.com/foxterm/ChartUI) | SwiftUI 图表 — 点阵分段条、负载环、饼图 |

## 系统要求

- macOS 14 (Sonoma) 或更高版本
- iOS / iPadOS

## 价格

FoxTerm 完全免费。SSH、SFTP、VNC、实时监控、容器管理与无限节点等全部功能已在 macOS 和 iOS/iPadOS 上解锁。没有订阅、没有内购，也不需要许可证密钥。

## 自动更新

更新通过 App Store 提供。

## 安全性

- **零遥测** — 连接日志永不离开你的本地环境
- **安全隔区** — Apple 钥匙串与安全隔区硬件隔离存储私钥
- **原生加密** — C 原生引擎，支持 Ed25519 和现代密码套件
- **iCloud 同步** — 配置仅通过你的私有加密 iCloud 容器同步

## 构建

源码位于 `src/`：`index.html`、`input.css`（Tailwind 入口）、`assets/style.css`（自定义样式）以及 `assets/app.js`，仓库根目录另有 `tailwind.config.js`；`public/` 中的静态文件会原样复制到产物中。

```bash
npm install
npm run build   # 压缩 HTML/CSS/JS，输出到 out/
npm run check   # 校验编译产物
```

GitHub Pages 工作流会构建并发布 `out/`。

## 支持

- 邮箱：[foxterm@icloud.com](mailto:foxterm@icloud.com)
- 官网：[foxterm.app](https://foxterm.app)
