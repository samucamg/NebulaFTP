const theme = document.querySelector("#theme");
const savedTheme = localStorage.getItem("nebulaftp-theme");
if (["obsidian", "aurora", "claro"].includes(savedTheme)) {
  document.documentElement.dataset.theme = savedTheme;
  theme.value = savedTheme;
}
theme.addEventListener("change", () => {
  document.documentElement.dataset.theme = theme.value;
  localStorage.setItem("nebulaftp-theme", theme.value);
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".tab")
      .forEach((tab) =>
        tab.setAttribute("aria-selected", String(tab === button)),
      );
    document.querySelectorAll(".pane").forEach((pane) => {
      pane.hidden = pane.id !== button.dataset.tab;
    });
  });
});

const connect = document.querySelector("#connect");
connect.addEventListener("click", () => {
  const connected = connect.dataset.connected !== "true";
  connect.dataset.connected = String(connected);
  connect.textContent = connected ? "Desconectar unidade" : "Conectar unidade";
  document.querySelector("#connection-status").textContent = connected
    ? "Unidade Z: conectada por SFTP · simulação"
    : "Unidade Z: desconectada.";
});

const upload = document.querySelector("#upload");
const partsContainer = document.querySelector("#parts");
const progress = document.querySelector(".progress");
const progressFill = progress.querySelector("span");
const uploadStatus = document.querySelector("#upload-status");
let uploadTimer;
upload.addEventListener("click", () => {
  clearInterval(uploadTimer);
  const size = Number(document.querySelector("#filesize").value);
  const count = Math.ceil(size / 100);
  let current = 0;
  partsContainer.replaceChildren();
  for (let index = 0; index < count; index++) {
    const part = document.createElement("span");
    part.className = "part";
    part.textContent = `Parte ${index + 1} · ${Math.min(100, size - index * 100)} MB`;
    partsContainer.append(part);
  }
  progressFill.style.width = "0%";
  progress.setAttribute("aria-valuenow", "0");
  uploadStatus.textContent = `Um bot enviando ${count} parte(s) ao Telegram…`;
  uploadTimer = setInterval(() => {
    partsContainer.children[current].classList.add("done");
    current++;
    const percent = Math.round((current / count) * 100);
    progressFill.style.width = `${percent}%`;
    progress.setAttribute("aria-valuenow", String(percent));
    if (current === count) {
      clearInterval(uploadTimer);
      uploadStatus.textContent = `Envio simulado concluído · ${count} parte(s) pelo bot.`;
    }
  }, 350);
});

const play = document.querySelector("#play");
const track = document.querySelector("#track");
let playing = false;
let video = true;
function updatePlayer() {
  document.querySelector("#player-title").textContent = video
    ? "Vídeo de exemplo"
    : "Música de exemplo";
  document.querySelector("#player-art").textContent = video ? "▶" : "♫";
  document.querySelector("#player-state").textContent =
    `${playing ? "Reproduzindo" : "Pausado"} · demonstração`;
  play.textContent = playing ? "Pausar" : "Reproduzir";
  track.textContent = video ? "Trocar para música" : "Trocar para vídeo";
}
play.addEventListener("click", () => {
  playing = !playing;
  updatePlayer();
});
track.addEventListener("click", () => {
  video = !video;
  playing = false;
  updatePlayer();
});

const lightbox = document.querySelector("#lightbox");
const modalImage = document.querySelector("#modal-image");
document.querySelectorAll("[data-image]").forEach((button) => {
  button.addEventListener("click", () => {
    modalImage.src = button.dataset.image;
    modalImage.alt = button.dataset.title;
    document.querySelector("#modal-title").textContent = button.dataset.title;
    lightbox.showModal();
  });
});
document
  .querySelector("#close")
  .addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
