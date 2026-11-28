<div align="center">

# Snotch

### A privacy-first Dynamic Island experience for Windows 11.

A customizable desktop notch that brings your everyday controls, useful tools, system insights, and AI usage tracking into one compact interface.

<p>
  <img src="https://img.shields.io/badge/Platform-Windows%2011-2563EB?style=for-the-badge&logo=windows11&logoColor=white" alt="Windows 11" />
  <img src="https://img.shields.io/badge/Built%20with-Tauri%202-24C8DB?style=for-the-badge&logo=tauri&logoColor=white" alt="Tauri 2" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-222222?style=for-the-badge" alt="GPL-3.0 license" /></a>
</p>

[Features](#-features) · [Screenshots](#-screenshots) · [Getting Started](#-getting-started) · [Usage](#-usage) · [Privacy](#-privacy) · [Contributing](#-contributing)

</div>

---

## What is Snotch?

**Snotch** is a Dynamic-Island-style desktop overlay for Windows 11. It sits discreetly at the top of your screen and expands when you hover over it, click it, or use its keyboard shortcut.

Instead of switching between multiple applications and system menus, Snotch gives you quick access to media controls, system information, productivity utilities, privacy indicators, a secure vault, and AI usage information—all from one compact interface.

Snotch is built on top of [L4-Windows-NotchBar](https://github.com/Linux5Real/L4-Windows-NotchBar), with additional customization, privacy features, integrations, and its own application identity.

## ✨ Features

### One compact desktop control centre

- **Overview** — Clock, weather, live media controls, Windows focus toggle, volume slider, Insight, and Presentation Mode.
- **Now Playing** — Control active Windows media sessions, view album artwork and playback progress, adjust per-app volume, and see a live audio equalizer.
- **Quick access** — Open the Snotch interface by hovering, clicking, or pressing `Ctrl + Alt + Space`.

### Privacy and security

- **Insight (Capture Exclusion)** — Keep Snotch visible on your display while excluding its window from supported Windows screenshots, screen recordings, and meeting screen shares using Windows Display Affinity.
- **Vault** — Store passwords and generate 2FA TOTP codes using Windows DPAPI encryption, with optional Windows Hello protection.
- **Clipboard protection** — Clipboard history excludes password managers; copied vault content can be configured to clear automatically after 30 seconds.
- **Privacy Dots** — See indicators for microphone, camera, and screen-capture activity.

### AI tools and usage tracking

- **AI Chat** — Streaming chat with Anthropic, OpenAI, OpenRouter, and custom API endpoints.
- **AI Usage** — Usage meters for Claude Code, Claude Desktop, ChatGPT (Codex), Gemini, and Cursor.
- **Claude Desktop integration** — Reads the local Claude Desktop quota cache passively, without modifying the Claude application.

### Productivity utilities

- **Clipboard History** — Keep a temporary, in-memory history of copied content.
- **Shelf** — Park files using drag and drop for quick access.
- **Todos & Notes** — Lightweight task and note scratchpads.
- **Timer** — Set timers and alarms.
- **Converter** — Convert units and local files.
- **Weather** — Check weather information powered by Open-Meteo.
- **Discord** — View Discord voice status.

### System monitoring and gaming

- **Hardware Monitor** — Track CPU, RAM, GPU, and VRAM information.
- **Network** — View ping information.
- **FPS Counter** — Monitor frame rates for DirectX, OpenGL, and Vulkan applications.
- **Presentation Mode** — Quickly access the presentation-related display control from Overview.

---

## 📸 Screenshots

Explore the interface and some of Snotch's built-in tools.

<details open>
<summary><strong>Overview and settings</strong></summary>

<p align="center">
  <img src="docs/media/vault-hello.png" alt="Snotch application interface" width="80%" />
</p>
<p align="center"><sub>Application interface preview</sub></p>

<p align="center">
  <img src="docs/media/vault-hello-settings.png" alt="Snotch settings interface" width="80%" />
</p>
<p align="center"><sub>Settings interface</sub></p>
</details>

<details>
<summary><strong>Vault and authentication</strong></summary>

<p align="center">
  <img src="docs/media/vault-passwords.png" alt="Snotch password vault" width="80%" />
</p>
<p align="center"><sub>Password vault</sub></p>

<p align="center">
  <img src="docs/media/vault-2fa.png" alt="Snotch two-factor authentication codes" width="80%" />
</p>
<p align="center"><sub>Two-factor authentication</sub></p>
</details>

<details>
<summary><strong>Performance</strong></summary>

<p align="center">
  <img src="docs/media/performance.png" alt="Snotch performance monitoring" width="80%" />
</p>
<p align="center"><sub>System performance information</sub></p>
</details>

---

## 🚀 Getting Started

### Download

Download a Windows build from the project's **GitHub Releases** page, when a release is available.

> If you are building from source, follow the instructions below.

### Requirements

- Windows 11
- Node.js and npm
- Rust toolchain
- Microsoft Edge WebView2 Runtime (normally available on supported Windows 11 installations)

### Run locally

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd snotch
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the frontend development server:

   ```bash
   npm run dev
   ```

4. Run the native Windows application:

   ```bash
   npm run tauri dev
   ```

### Build

Create a production frontend build:

```bash
npm run build
```

Build the native Windows executable without creating an installer bundle:

```bash
npx tauri build --no-bundle
```

The executable is generated at:

```text
src-tauri/target/release/snotch.exe
```

### Useful development commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run tauri dev` | Run the native Tauri application |
| `npm run build` | Type-check and build the frontend |
| `npm run typecheck` | Run the TypeScript project checks |
| `npm run i18n` | Validate German and English translations |
| `npm run preview` | Preview the production frontend build |

---

## 🖱️ Usage

| Action | How to use it |
| --- | --- |
| Open or close Snotch | Hover over it, click it, or press `Ctrl + Alt + Space` |
| Switch tools | Use the tool bar at the bottom of the expanded interface |
| Open settings | Select the gear icon or use **Settings** in the system tray menu |
| Open the tray menu | Right-click the Snotch system tray icon |
| Open Snotch from the tray | Left-click the system tray icon |
| Move Snotch | Drag it sideways while closed, or drag its header while open |
| Toggle Focus Mode | Triple-click the notch; triple-click again to restore it |

The system tray menu also provides access to Open, Settings, Focus Mode, Start with Windows, and Quit.

---

## 🔒 Privacy

Privacy is an important part of Snotch's design.

- **Insight** uses Windows `SetWindowDisplayAffinity` with `WDA_EXCLUDEFROMCAPTURE` to request capture exclusion for the Snotch window.
- **Vault** uses Windows DPAPI for encrypted storage and can optionally use Windows Hello.
- **Clipboard history** is held in memory and excludes password managers.
- **Claude Desktop usage tracking** reads the local quota cache passively; it does not modify or tamper with the Claude application.
- **Application data isolation** — Snotch uses its own application data directory (`%APPDATA%\app.snotch.windows`), Windows Credential Manager namespace (`Snotch/...`), DPAPI Vault namespace (`Snotch vault v1`), and executable name (`snotch.exe`).

**Important:** Capture exclusion depends on Windows and the capturing application's support for the relevant display-affinity behavior. It should not be treated as a guarantee against every form of recording or data capture. Do not use the Vault as a substitute for understanding your own backup and recovery requirements.

---

## 🧰 Built With

| Technology | Purpose |
| --- | --- |
| [Tauri 2](https://v2.tauri.app/) | Native desktop application framework |
| [React 19](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Application logic and type safety |
| [Vite](https://vite.dev/) | Development server and build tooling |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [Motion](https://motion.dev/) | Interface animations |
| [Rust](https://www.rust-lang.org/) | Native Windows functionality |

---

## 🌐 Localization

The project includes German and English translations. Run the following command to validate translation files:

```bash
npm run i18n
```

---

## 🤝 Contributing

Contributions, bug reports, and feature suggestions are welcome.

1. Fork the repository.
2. Create a branch for your change.
3. Make your changes and run the relevant checks.
4. Open a pull request with a clear description of the change.

For bug reports, include your Windows version, steps to reproduce the issue, and relevant logs or screenshots. Avoid sharing API keys, passwords, tokens, or other sensitive information.

---

## 📜 License & Attribution

Snotch is licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See [`LICENSE`](LICENSE) for the complete license text.

Snotch is based on [L4-Windows-NotchBar](https://github.com/Linux5Real/L4-Windows-NotchBar), which is also licensed under GPL-3.0. Snotch includes custom modifications such as Insight capture exclusion, Claude Desktop usage integration, and Snotch-specific branding.

The notch proportions were originally derived from [NotchDrop](https://github.com/Lakr233/NotchDrop), licensed under MIT.

---

<div align="center">

**Snotch** — Your Windows desktop, a little more useful.

</div>
