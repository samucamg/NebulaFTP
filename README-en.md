<div align="center">

<img src="assets/brand/banner-en.webp" alt="NebulaFTP — unlimited Telegram storage, free and open-source" width="100%">

### **Store as many files as you want, without paying for storage.**
Access via browser or as a disk on your computer.

[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](LICENSE)
[![Free](https://img.shields.io/badge/Price-Free-10B981?style=for-the-badge)](#-install-in-3-steps)
[![Docker](https://img.shields.io/badge/Docker-Compose-0E131B?style=for-the-badge&logo=docker&logoColor=34D399)](#-install-in-3-steps)
[![SFTP](https://img.shields.io/badge/SFTP-port%202222-0E131B?style=for-the-badge)](#-use-as-a-disk)
[![Windows | Linux](https://img.shields.io/badge/Windows%20%7C%20Linux-OK-0E131B?style=for-the-badge)](docs/INSTALLATION-en.md)

[🇧🇷 Português](README.md) · 🇺🇸 **English**

[**🚀 Install**](#-install-in-3-steps) · [**🎬 Video tutorial**](#-video-tutorial) · [**💎 Nébula Drive**](#-want-more-meet-nébula-drive)

[![▶ Live Interactive Simulator](https://img.shields.io/badge/▶_LIVE_INTERACTIVE_SIMULATOR-OPEN-10B981?style=for-the-badge)](https://samucamg.github.io/NebulaFTP/#simulador)

</div>

---

## 🧭 How it works

<p align="center">
  <img src="assets/sims/flow-en.svg" alt="Simulation: computer, FileZilla, and rclone upload files to NebulaFTP, which stores them in a private Telegram channel" width="100%">
</p>

You upload via browser or an SFTP client. NebulaFTP **splits the file into 100 MB chunks**
and stores each chunk in a **private Telegram channel** accessible only by your bot. The index (mapping file parts) stays on your server.

---

## 💡 What you get

- ☁️ **Unlimited space** — your files live in a private Telegram channel. No monthly storage fees.
- 💽 **Works as a disk on your PC** — shows up on Windows as a drive (`Z:`), without using your local hard drive space.
- 🌐 **Access from anywhere** — log in through the browser to upload, download, rename, and organize.
- 🎬 **Watch and listen instantly** — videos and music play directly in the browser without downloading the entire file.
- 🖼️ **Photos open directly in the browser** — JPG, PNG, GIF, WebP, AVIF, and BMP.
- 👨‍👩‍👧 **Multiple users** — each person has their own folder and only sees what belongs to them.
- 🛠️ **You are in command** — create, edit, and remove users easily from the panel.
- 🔒 **Secure** — encrypted connections and protected passwords.
- 🆓 **Free and open-source** — install in just a few minutes on your computer or server.

> ℹ️ This free edition uses **a single Telegram bot**: storage is unlimited, but upload speed
> has a ceiling (around 10 MB/s). Need more? Check out [**Nébula Drive**](#-want-more-meet-nébula-drive).

---

## 🚀 Install in 3 steps

<p align="center">
  <img src="assets/sims/install-en.svg" alt="Animated installation simulation: git clone, configure .env, docker compose up, and open panel on port 8082" width="100%">
</p>

You will need a Telegram account. The [📖 Telegram guide](docs/TELEGRAM_SETUP-en.md) shows how to create the bot and channel step by step.

```bash
# 1) Clone
git clone https://github.com/samucamg/NebulaFTP.git && cd NebulaFTP

# 2) Fill in Telegram credentials and admin password
cp .env.example .env && nano .env

# 3) Start
docker compose up -d --build
```

Done! Open `http://SERVER_IP:8082` in your browser and log in as administrator.

📖 **Installation without Docker, on Windows, using disk `Z:` (RaiDrive), and all options:** [Installation guide](docs/INSTALLATION-en.md)

---

## 💽 Use as a disk

<p align="center">
  <img src="assets/sims/sftp-en.svg" alt="Animated simulation: SFTP connection on port 2222, uploading a file split into 100 MB chunks with Telegram upload confirmation" width="100%">
</p>

Any **SFTP** client works — FileZilla, WinSCP, RaiDrive, rclone, or the terminal:

```bash
sftp -P 2222 admin@SERVER_IP
```

---

## 📸 Screenshots

<p align="center">
  <img src="assets/screenshots/painel.webp" alt="NebulaFTP panel: file list" width="100%">
</p>

<table>
<tr>
<td><img src="assets/screenshots/login.webp" alt="Login screen"></td>
<td><img src="assets/screenshots/usuarios.webp" alt="Manage users"></td>
</tr>
<tr>
<td align="center"><b>Each user</b> with their own access</td>
<td align="center"><b>Manage</b> users</td>
</tr>
</table>

---

## 🎬 Video tutorial

<p align="center"><a href="https://youtu.be/2jr48gSxMwg"><img src="https://img.youtube.com/vi/2jr48gSxMwg/maxresdefault.jpg" width="720" alt="NebulaFTP video tutorial on YouTube"></a></p>
<p align="center">▶️ Click the image to watch on YouTube</p>

---

## 💎 Want more? Meet Nébula Drive

<p align="center">
  <a href="https://github.com/samucamg/NebulaDrive"><img src="assets/brand/como-funciona.webp" alt="From server to Telegram cloud" width="100%"></a>
</p>

**Nébula Drive** is the complete edition: combining your **personal cloud** (like Google Drive),
your **movie & series streaming**, a **text-to-speech book reader**, a **music player**,
an **online Office**, and **network drive access (WebDAV)** — powered by **multiple bots** for faster uploads.

| | 🆓 Community | 💎 Nébula Drive |
|---|:---:|:---:|
| Unlimited Telegram storage | ✅ | ✅ |
| Computer disk access | ✅ | ✅ PC, Mac, mobile & TV |
| Multiple users, each with their folder | ✅ | ✅ + groups, quotas & expiry |
| Watch videos & listen to music in browser | ✅ basic | ✅ Netflix style |
| Upload speed | 1 bot | ⚡ multiple bots |
| Share like Google Drive (links with password & expiry) | ❌ | ✅ |
| Libraries with posters, synopses & seasons | ❌ | ✅ |
| "Continue watching" and "Continue reading" | ❌ | ✅ |
| Natural voice book & comic reader | ❌ | ✅ |
| Create and edit Word, Excel & PowerPoint online | ❌ | ✅ |
| Import folders from Google Drive | ❌ | ✅ |
| Version history, trash & favorites | ❌ | ✅ |
| Artificial Intelligence assistant | ❌ | ✅ |
| Watch on Smart TV (Jellyfin, Kodi) | ❌ | ✅ |
| Support | Community | Priority |

<div align="center">

[![Meet Nébula Drive](https://img.shields.io/badge/%F0%9F%92%8E%20Meet%20N%C3%A9bula%20Drive-GitHub-10B981?style=for-the-badge)](https://github.com/samucamg/NebulaDrive)
[![View plans](https://img.shields.io/badge/%F0%9F%9B%92%20Plans-tutoria.br5.com.br-0E131B?style=for-the-badge)](https://tutoria.br5.com.br/produtos/nebula-drive)

👉 [Everything Nébula Drive can do, with screenshots of every screen](docs/NEBULA-DRIVE-en.md)

</div>

---

## ❓ Quick questions

**Is it really free?** Yes. NebulaFTP Community is free and open-source (MIT license).

**Is the storage truly unlimited?** Telegram does not charge or limit storage space. The limit in this edition is the upload speed.

**Are my files public?** No. They are stored in a **private** channel accessible only by your bot.

**Do I need to leave my computer on?** The system needs to run continuously for you to access your files. The ideal setup is on a VPS server.

**Could I lose my files?** Keep a backup of the database file: it is what maps where each file part is stored.

---

## 🤝 Contributing

Contributions are welcome! Open an [issue](https://github.com/samucamg/NebulaFTP/issues) or a
[pull request](https://github.com/samucamg/NebulaFTP/pulls) — and give the project a ⭐ star!

## 📜 License

This project is licensed under the **MIT** License. See [LICENSE](LICENSE) for details.

## 💬 Support

- 🐛 **Bugs and suggestions:** [GitHub Issues](https://github.com/samucamg/NebulaFTP/issues)
- 💡 **Discussions:** [GitHub Discussions](https://github.com/samucamg/NebulaFTP/discussions)
- 💎 **Nébula Drive / commercial inquiries:** samuel@inglescurso.com.br *(commercial only — no free email support)*

<div align="center">

![GitHub Stars](https://img.shields.io/github/stars/samucamg/NebulaFTP?style=social)
![GitHub Forks](https://img.shields.io/github/forks/samucamg/NebulaFTP?style=social)
![GitHub Issues](https://img.shields.io/github/issues/samucamg/NebulaFTP)

<sub>The animations in this README are illustrative simulations. Telegram is a trademark of its respective owners; NebulaFTP is not affiliated with Telegram.</sub>

**Made with 💚 by [Samuel de Sousa Santos](https://github.com/samucamg)**

</div>
