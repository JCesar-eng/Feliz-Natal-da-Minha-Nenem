/* ========== EDITE AQUI ========== */
const CARTA = "Meu amor, neste Natal, quero que você saiba o quão especial és para mim! Em pouco tempo você se tornou a pessoa mais especial da minha vida, com você conheci o amor verdadeiro, leve e companheiro! Que esse Natal seja o primeiro de muito que iremos passar juntos. Seja para sempre minha pitica! Eu te amo hoje, amanhã e para sempre, infintamente!!!❤️";

// Para mais fotos, adicione linhas
const FOTOS = [
  { arquivo: "assets/foto1.jpeg", legenda: "Aqui há um sorriso verdadeiro" },
  { arquivo: "assets/foto2.jpeg", legenda: "Meu lugar favorito é qualquer um ao seu lado" },
  { arquivo: "assets/foto3.jpeg", legenda: "Eu e você, piticos para sempre!" },
  { arquivo: "assets/foto4.jpeg", legenda: "Quero milhares de dias assim" },
];

const PRESENTE = "Meu melhor presente não está debaixo da árvore. Está me abraçando, me beijando e dizendo que me ama! ❤️";
const BEIJO = "Um beijo beeeem longo, sem pressa nenhum para acabar! 😘";
const SURPRESAS = [
  "Aquele abraço bem gostoso que faz eu me sentir em casa! 🤗",
  "O brilho do seu sorriso que ilumina grandemente meus dias! ✨",
  "Se pudesse voltar no tempo, faria tudo exatamente igual. ❤️",
  "Um encontro com gostinho de chocolate (daqueles que minha pitica ama!!!). 🍫",
  "Meu presente de Natal ja foi recebido, ter você em minha vida! 🌟",
];

const $ = id => document.getElementById(id);

/* ---------- Árvore ---------- */
const luzes = [[100,55],[85,85],[118,92],[70,125],[105,120],[135,132],[55,170],[90,162],[125,175],[150,168]];
document.querySelectorAll(".arvore").forEach(el => {
  el.innerHTML = `<svg viewBox="0 0 200 230" aria-hidden="true">
    <rect x="88" y="185" width="24" height="35" fill="#6b3f22"/>
    <path d="M100 25 145 95H55Z" fill="#1d7a4c"/><path d="M100 60 165 145H35Z" fill="#186540"/><path d="M100 100 180 195H20Z" fill="#145c3a"/>
    <path d="M70 90Q105 108 138 85M50 138Q105 165 158 135" fill="none" stroke="#e8c268" stroke-width="2"/>
    ${luzes.map(([x,y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${["#ffd86b","#ff5468","#fff8ee"][i%3]}"/>`).join("")}
    <text x="100" y="35" text-anchor="middle" font-size="34" fill="#ffd86b">★</text></svg>`;
});

/* ---------- Neve e brilhos ---------- */
const tela = $("neve"), ctx = tela.getContext("2d");
const ajustar = () => { tela.width = innerWidth; tela.height = innerHeight; };
ajustar(); addEventListener("resize", ajustar);
const flocos = Array.from({ length: 90 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.5 + .7, ouro: i % 5 === 0 }));
(function nevar(t = 0) {
  ctx.clearRect(0, 0, tela.width, tela.height);
  flocos.forEach((f, i) => {
    if (!f.ouro) f.y = (f.y + f.r * .0004) % 1;
    ctx.globalAlpha = f.ouro ? Math.abs(Math.sin(t / 700 + i)) : .8;
    ctx.fillStyle = f.ouro ? "#ffd86b" : "#fff";
    ctx.beginPath();
    ctx.arc(f.x * tela.width + Math.sin(t / 1500 + i) * 12, f.y * tela.height, f.r, 0, 7);
    ctx.fill();
  });
  requestAnimationFrame(nevar);
})();

/* ---------- Música ---------- */
// Toca assets/musica.mp3. Se o arquivo não existir, toca "Noite Feliz" em caixinha de música.
const musica = $("musica"), volume = $("volume");
let audioCtx, ganho, usarCaixinha = false, tocando = false, timer, nota = 0;
const MELODIA = [[392,1.5],[440,.5],[392,1],[330,3],[392,1.5],[440,.5],[392,1],[330,3],[587,2],[587,1],[494,3],[523,2],[523,1],[392,3]];

function caixinha() {
  const [freq, tempo] = MELODIA[nota++ % MELODIA.length];
  const osc = audioCtx.createOscillator(), env = audioCtx.createGain();
  osc.frequency.value = freq;
  env.gain.setValueAtTime(.4, audioCtx.currentTime);
  env.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + tempo * .8);
  osc.connect(env).connect(ganho);
  osc.start(); osc.stop(audioCtx.currentTime + tempo * .8);
  timer = setTimeout(caixinha, tempo * 550);
}
function tocar(ligar) {
  tocando = ligar;
  $("tocar").textContent = ligar ? "⏸" : "▶";
  clearTimeout(timer);
  if (usarCaixinha) { if (ligar) { audioCtx.resume(); caixinha(); } }
  else if (ligar) musica.play().catch(() => {
    if (musica.error) ativarCaixinha(); else tocar(false);
  });
  else musica.pause();
}
function ativarCaixinha() {
  if (usarCaixinha) return;
  usarCaixinha = true; volume.hidden = false;
  if (tocando) tocar(true);
}
musica.addEventListener("error", () => { if (audioCtx) ativarCaixinha(); });
musica.volume = volume.value;
volume.hidden = musica.volume === 1; // iPhone não deixa o site mudar o volume do MP3
volume.oninput = () => { musica.volume = volume.value; if (ganho) ganho.gain.value = volume.value; };
$("tocar").onclick = () => tocar(!tocando);

/* ---------- Abertura e carta ---------- */
$("abrir").onclick = () => {
  $("abrir").disabled = true;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  ganho = audioCtx.createGain(); ganho.gain.value = volume.value; ganho.connect(audioCtx.destination);
  $("player").hidden = false;
  if (musica.error) { usarCaixinha = true; volume.hidden = false; }
  tocar(true);
  chuva("✨");
  $("abertura").classList.add("sumindo");
  setTimeout(() => {
    $("abertura").hidden = true; $("conteudo").hidden = false;
    document.body.classList.remove("travado");
    scrollTo(0, 0);
    new IntersectionObserver(([e], obs) => { if (e.isIntersecting) { obs.disconnect(); digitar(); } }).observe($("carta"));
  }, 1000);
};
function digitar() {
  const letras = Array.from(CARTA);
  let i = 0;
  const id = setInterval(() => {
    $("carta").textContent += letras[i++];
    if (i >= letras.length) clearInterval(id);
  }, 40);
}

/* ---------- Galeria ---------- */
FOTOS.forEach(({ arquivo, legenda }) => {
  const item = document.createElement("button");
  item.className = "foto";
  item.innerHTML = `<img src="${arquivo}" alt="${legenda}">${legenda}`;
  const img = item.querySelector("img");
  img.onerror = () => { img.outerHTML = `<span class="vazia">Coloque aqui<br>${arquivo}</span>`; };
  item.onclick = () => {
    if (!item.querySelector("img")) return; // sem foto ainda
    const zoom = $("zoom");
    zoom.querySelector("img").src = arquivo;
    zoom.querySelector("p").textContent = legenda;
    zoom.showModal();
  };
  $("galeria").append(item);
});
$("zoom").onclick = () => $("zoom").close();

/* ---------- Interações ---------- */
function chuva(simbolo) {
  for (let i = 0; i < 22; i++) {
    const c = document.createElement("span");
    c.className = "voa"; c.textContent = simbolo;
    c.style.cssText = `left:${Math.random() * 92}vw;font-size:${1 + Math.random() * 1.8}rem;animation-delay:${Math.random()}s`;
    document.body.append(c);
    setTimeout(() => c.remove(), 4200);
  }
}
function mostrar(el, texto) {
  el.textContent = texto;
  el.classList.remove("entra"); void el.offsetWidth; el.classList.add("entra");
}
$("presente").onclick = () => { $("presente").classList.add("aberto"); mostrar($("msgPresente"), PRESENTE); chuva("💛"); };
$("beijo").onclick = () => { mostrar($("msgInterativa"), BEIJO); chuva("❤️"); };
let n = 0;
$("surpresa").onclick = () => mostrar($("msgInterativa"), SURPRESAS[n++ % SURPRESAS.length]);
$("reiniciar").onclick = () => { history.scrollRestoration = "manual"; scrollTo(0, 0); location.reload(); };

// Coraçõezinhos suaves de tempos em tempos
setInterval(() => {
  if ($("conteudo").hidden) return;
  const c = document.createElement("span");
  c.className = "voa"; c.textContent = "♡"; c.style.left = Math.random() * 92 + "vw";
  document.body.append(c);
  setTimeout(() => c.remove(), 3100);
}, 1800);
