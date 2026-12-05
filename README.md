<div align="center">

<img src="assets/brand/banner-pt.webp" alt="NebulaFTP — espaço ilimitado no Telegram, grátis e open-source" width="100%">

### **Guarde quantos arquivos quiser, sem pagar por espaço.**
Acesse pelo navegador ou como um disco no seu computador.

[![License: MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-10B981?style=for-the-badge)](LICENSE)
[![Grátis](https://img.shields.io/badge/Pre%C3%A7o-Gr%C3%A1tis-10B981?style=for-the-badge)](#-instale-em-3-passos)
[![Docker](https://img.shields.io/badge/Docker-Compose-0E131B?style=for-the-badge&logo=docker&logoColor=34D399)](#-instale-em-3-passos)
[![SFTP](https://img.shields.io/badge/SFTP-porta%202222-0E131B?style=for-the-badge)](#-use-como-um-disco)
[![Windows | Linux](https://img.shields.io/badge/Windows%20%7C%20Linux-OK-0E131B?style=for-the-badge)](docs/INSTALACAO.md)

🇧🇷 **Português** · [🇺🇸 English](README-en.md)

[**🚀 Instalar**](#-instale-em-3-passos) · [**🎬 Vídeo tutorial**](#-vídeo-tutorial) · [**💎 Nébula Drive**](#-quer-mais-conheça-o-nébula-drive)

[![▶ Simulador Interativo ao Vivo](https://img.shields.io/badge/▶_SIMULADOR_INTERATIVO-AO_VIVO-10B981?style=for-the-badge)](https://samucamg.github.io/NebulaFTP/#simulador)

</div>

---

## 🧭 Como funciona

<p align="center">
  <img src="assets/sims/flow.svg" alt="Simulação: computador, FileZilla e rclone enviam arquivos ao NebulaFTP, que os guarda em um canal privado do Telegram" width="100%">
</p>

Você envia pelo navegador ou por um programa de SFTP. O NebulaFTP **divide o arquivo em partes de 100 MB**
e guarda cada parte num **canal privado do Telegram** que só o seu bot acessa. O índice (quem é quem) fica no seu servidor.

---

## 💡 O que você ganha

- ☁️ **Espaço ilimitado** — seus arquivos ficam num canal privado do Telegram. Sem mensalidade de armazenamento.
- 💽 **Funciona como um disco no seu PC** — aparece no Windows como uma unidade (`Z:`), sem ocupar o seu HD.
- 🌐 **Acesse de qualquer lugar** — entre pelo navegador para enviar, baixar, renomear e organizar.
- 🎬 **Assista e ouça na hora** — vídeos e músicas tocam direto no navegador, sem baixar o arquivo inteiro.
- 🖼️ **Fotos abrem direto no navegador** — JPG, PNG, GIF, WebP, AVIF e BMP.
- 👨‍👩‍👧 **Vários usuários** — cada pessoa tem a própria pasta e só vê o que é dela.
- 🛠️ **Você no comando** — crie, edite e remova usuários pelo painel.
- 🔒 **Seguro** — conexão criptografada e senhas protegidas.
- 🆓 **Grátis e de código aberto** — instale em poucos minutos no seu computador ou servidor.

> ℹ️ Esta edição gratuita usa **um único bot do Telegram**: o espaço é ilimitado, mas a velocidade de envio
> tem um teto (cerca de 10 MB/s). Precisa de mais? Veja o [**Nébula Drive**](#-quer-mais-conheça-o-nébula-drive).

---

## 🚀 Instale em 3 passos

<p align="center">
  <img src="assets/sims/install.svg" alt="Simulação animada da instalação: git clone, configurar o .env, docker compose up e abrir o painel na porta 8082" width="100%">
</p>

Você vai precisar de uma conta no Telegram. O [📖 guia do Telegram](docs/TELEGRAM_SETUP.md) mostra como criar o bot e o canal, passo a passo.

```bash
# 1) Baixe
git clone https://github.com/samucamg/NebulaFTP.git && cd NebulaFTP

# 2) Preencha os dados do Telegram e a senha do administrador
cp .env.example .env && nano .env

# 3) Ligue
docker compose up -d --build
```

Pronto! Abra `http://IP_DO_SERVIDOR:8082` no navegador e entre como administrador.

📖 **Instalação sem Docker, Windows, usar como disco `Z:` (RaiDrive) e todas as opções:** [Guia de instalação](docs/INSTALACAO.md)

---

## 💽 Use como um disco

<p align="center">
  <img src="assets/sims/sftp.svg" alt="Simulação animada: conexão SFTP na porta 2222, envio de um arquivo dividido em partes de 100 MB e confirmação de envio ao Telegram" width="100%">
</p>

Qualquer programa de **SFTP** funciona — FileZilla, WinSCP, RaiDrive, rclone ou o terminal:

```bash
sftp -P 2222 admin@IP_DO_SERVIDOR
```

---

## 📸 Como é

<p align="center">
  <img src="assets/screenshots/painel.webp" alt="Painel do NebulaFTP: lista de arquivos" width="100%">
</p>

<table>
<tr>
<td><img src="assets/screenshots/login.webp" alt="Tela de login"></td>
<td><img src="assets/screenshots/usuarios.webp" alt="Gerenciar usuários"></td>
</tr>
<tr>
<td align="center"><b>Cada um</b> com seu acesso</td>
<td align="center"><b>Gerencie</b> os usuários</td>
</tr>
</table>

---

## 🎬 Vídeo tutorial

<p align="center"><a href="https://youtu.be/2jr48gSxMwg"><img src="https://img.youtube.com/vi/2jr48gSxMwg/maxresdefault.jpg" width="720" alt="Vídeo tutorial do NebulaFTP no YouTube"></a></p>
<p align="center">▶️ Clique na imagem para assistir no YouTube</p>

---

## 💎 Quer mais? Conheça o Nébula Drive

<p align="center">
  <a href="https://github.com/samucamg/NebulaDrive"><img src="assets/brand/como-funciona.webp" alt="Do servidor para a nuvem do Telegram" width="100%"></a>
</p>

O **Nébula Drive** é a edição completa: junta em um só lugar a sua **nuvem pessoal** (como o Google Drive),
o seu **streaming de filmes e séries**, um **leitor de livros que lê em voz alta**, um **player de músicas**,
um **Office online** e acesso como **unidade de rede (WebDAV)** — com **vários robôs** para enviar mais rápido.

| | 🆓 Community | 💎 Nébula Drive |
|---|:---:|:---:|
| Espaço ilimitado no Telegram | ✅ | ✅ |
| Acesso como disco no computador | ✅ | ✅ PC, Mac, celular e TV |
| Vários usuários, cada um com sua pasta | ✅ | ✅ + grupos, cotas e prazo de acesso |
| Assistir vídeos e ouvir músicas no navegador | ✅ básico | ✅ estilo Netflix |
| Velocidade de envio | 1 robô | ⚡ vários robôs |
| Compartilhar como no Google Drive (links com senha e validade) | ❌ | ✅ |
| Bibliotecas com capas, sinopses e temporadas | ❌ | ✅ |
| "Continuar assistindo" e "Continuar lendo" | ❌ | ✅ |
| Leitor de livros e quadrinhos com voz natural | ❌ | ✅ |
| Criar e editar Word, Excel e PowerPoint online | ❌ | ✅ |
| Importar pastas do Google Drive | ❌ | ✅ |
| Histórico de versões, lixeira e favoritos | ❌ | ✅ |
| Assistente de Inteligência Artificial | ❌ | ✅ |
| Assistir na Smart TV (Jellyfin, Kodi) | ❌ | ✅ |
| Suporte | Comunidade | Prioritário |

<div align="center">

[![Conheça o Nébula Drive](https://img.shields.io/badge/%F0%9F%92%8E%20Conhe%C3%A7a%20o%20N%C3%A9bula%20Drive-GitHub-10B981?style=for-the-badge)](https://github.com/samucamg/NebulaDrive)
[![Ver planos](https://img.shields.io/badge/%F0%9F%9B%92%20Planos-tutoria.br5.com.br-0E131B?style=for-the-badge)](https://tutoria.br5.com.br/produtos/nebula-drive)

👉 [Tudo o que o Nébula Drive faz, com fotos de cada tela](docs/NEBULA-DRIVE.md)

</div>

---

## ❓ Perguntas rápidas

**É de graça mesmo?** Sim. O NebulaFTP Community é grátis e de código aberto (licença MIT).

**O espaço é ilimitado de verdade?** O Telegram não cobra nem limita o espaço. O limite desta edição é a velocidade de envio.

**Meus arquivos ficam públicos?** Não. Eles ficam em um canal **privado**, que só o seu bot acessa.

**Preciso deixar o computador ligado?** O sistema precisa ficar ligado para você acessar os arquivos. O ideal é instalar em um servidor (VPS).

**Posso perder meus arquivos?** Guarde uma cópia do arquivo do banco de dados: é ele que sabe onde cada arquivo está.

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Abra uma [issue](https://github.com/samucamg/NebulaFTP/issues) ou um
[pull request](https://github.com/samucamg/NebulaFTP/pulls) — e ⭐ dê uma estrela no projeto!

## 📜 Licença

Este projeto está sob a licença **MIT**. Veja [LICENSE](LICENSE) para detalhes.

## 💬 Suporte

- 🐛 **Bugs e sugestões:** [GitHub Issues](https://github.com/samucamg/NebulaFTP/issues)
- 💡 **Discussões:** [GitHub Discussions](https://github.com/samucamg/NebulaFTP/discussions)
- 💎 **Nébula Drive / assuntos comerciais:** samuel@inglescurso.com.br *(apenas comercial — sem suporte gratuito por e-mail)*

<div align="center">

![GitHub Stars](https://img.shields.io/github/stars/samucamg/NebulaFTP?style=social)
![GitHub Forks](https://img.shields.io/github/forks/samucamg/NebulaFTP?style=social)
![GitHub Issues](https://img.shields.io/github/issues/samucamg/NebulaFTP)

<sub>As animações deste README são simulações ilustrativas. Telegram é marca de seus respectivos donos; o NebulaFTP não é afiliado ao Telegram.</sub>

**Feito com 💚 por [Samuel de Sousa Santos](https://github.com/samucamg)**

</div>
