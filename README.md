[English](README.md) | [中文文档](README_CN.md)

# FoxTerm

> Fast, private terminal tools — built by an engineer, for engineers.

SSH · VNC · SFTP · Docker · Podman — a high-performance, privacy-first terminal suite for macOS & iOS. Native Swift + Metal, zero telemetry.

## Features

- **SSH terminal** — ed25519, host key verification, 256-color, UTF-8, near-zero latency
- **SFTP file management** — secure transfers with native speed
- **Metal-accelerated VNC** — fluid remote desktop, GPU-rendered
- **Docker & Podman** — visual container management
- **Real-time system telemetry** — CPU, RAM, temperature, network, disk, uptime
- **Native performance** — built with Swift, Metal, and C-native libraries (OpenSSL, libssh, libvncclient). Not an Electron wrapper.
- **Zero telemetry** — no tracking, no analytics, no data collection
- **Hardware-isolated credentials** — private keys stored in Apple Secure Enclave & Keychain
- **Encrypted iCloud sync** — configuration synced across devices via your private iCloud container

## Download

| Platform | Link |
| --- | --- |
| macOS & iOS/iPadOS | [App Store](https://apps.apple.com/us/app/foxterm/id6760452891) |
| Website | [foxterm.app](https://foxterm.app) |

FoxTerm is distributed through the App Store only.

## Core Libraries

| Repository | Description |
|------------|-------------|
| [SSH](https://github.com/foxterm/SSH) | SSH core — session, SFTP, SCP, shell, port forwarding, host monitoring |
| [VNC](https://github.com/foxterm/VNC) | VNC client — remote desktop, frame rendering, input, clipboard |
| [libetos](https://github.com/foxterm/libetos) | C utilities — socket, buffer, crypto, sync, Base64 |
| [Sync](https://github.com/foxterm/Sync) | Concurrency primitives — Atomic, Mutex, WaitGroup |
| [Proxy](https://github.com/foxterm/Proxy) | Network proxy — SOCKS5, HTTP CONNECT |
| [Extension](https://github.com/foxterm/Extension) | Foundation extensions — String, Data, Integer, Color, IP, Net |
| [ChartUI](https://github.com/foxterm/ChartUI) | SwiftUI charts — dot segment bar, load rings, pie charts |

## Requirements

- macOS 14 (Sonoma) or later
- iOS / iPadOS

## Pricing

FoxTerm is completely free. Every feature — SSH, SFTP, VNC, real-time telemetry, container management, and unlimited nodes — is unlocked on macOS and iOS/iPadOS. No subscription, no in-app purchases, and no license key.

## Auto-Updates

Updates are delivered through the App Store.

## Security

- **Zero telemetry** — connection logs never leave your local environment
- **Secure Enclave** — Apple Keychain & Secure Enclave hardware isolation for private key storage
- **Native crypto** — C-native engines with Ed25519 and modern cipher suites
- **iCloud sync** — configuration synced exclusively through your private, encrypted iCloud container

## Build

Source lives in `src/` — `index.html`, `input.css` (Tailwind entry), `assets/style.css` (custom CSS) and `assets/app.js` — with `tailwind.config.js` at the repository root. Static files in `public/` are copied as-is.

```bash
npm install
npm run build   # minify HTML/CSS/JS and emit out/
npm run check   # verify the compiled output
```

The GitHub Pages workflow builds and deploys `out/`.

## Support

- Email: [foxterm@icloud.com](mailto:foxterm@icloud.com)
- Website: [foxterm.app](https://foxterm.app)
