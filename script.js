function mostrarMensagem(nomeReceita) {
  alert("Que legal! Você gostou da receita: " + nomeReceita);
  document.getElementById("secaoVerMais").hidden = false;
}

function mostrarRecomendacoes() {
  const recomendacoes = document.getElementById("recomendacoes");
  recomendacoes.hidden = false;
  recomendacoes.style.display = "flex";
}

// Exibe as recomendações automaticamente ao carregar a página
window.addEventListener("DOMContentLoaded", mostrarRecomendacoes);

function mudarCor() {
  document.body.style.backgroundColor = "#fff4e0";
}

let leituraAtiva = false;

function ativarLeitura() {
  leituraAtiva = true;
  alert("Modo de leitura ativado");
}

function desativarLeitura() {
  leituraAtiva = false;
  speechSynthesis.cancel();
  alert("Modo de leitura desativado");
}

function falarTexto(texto) {
  if (!leituraAtiva) return;
  speechSynthesis.cancel();
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 1;
  fala.pitch = 1;
  speechSynthesis.speak(fala);
}

const elementosLeitura = "h1, h2, h3, p, li, button";

document.addEventListener("mouseover", function (event) {
  if (!leituraAtiva) return;
  if (event.target.matches(elementosLeitura)) {
    const texto = event.target.innerText.trim();
    if (texto !== "") {
      falarTexto(texto);
    }
  }
});

let videoAtual = 0;

function atualizarCarrossel() {
  const slides = document.querySelectorAll(".video-slide");
  const indicadores = document.querySelectorAll(".indicador");
  const contador = document.getElementById("contadorVideo");

  slides.forEach((slide, i) => {
    const iframe = slide.querySelector("iframe");
    if (i === videoAtual) {
      slide.classList.add("ativo");
    } else {
      slide.classList.remove("ativo");
      
      if (iframe) {
        const src = iframe.src;
        iframe.src = src;
      }
    }
  });

  indicadores.forEach((ind, i) => {
    if (i === videoAtual) {
      ind.classList.add("ativo");
      ind.setAttribute("aria-current", "true");
    } else {
      ind.classList.remove("ativo");
      ind.removeAttribute("aria-current");
    }
  });

  const titulo = slides[videoAtual].dataset.titulo || "";
  contador.textContent =
    "Vídeo " + (videoAtual + 1) + " de " + slides.length + " — " + titulo;
}

function proximoVideo() {
  const total = document.querySelectorAll(".video-slide").length;
  videoAtual = (videoAtual + 1) % total;
  atualizarCarrossel();
}

function videoAnterior() {
  const total = document.querySelectorAll(".video-slide").length;
  videoAtual = (videoAtual - 1 + total) % total;
  atualizarCarrossel();
}

function irParaVideo(indice) {
  videoAtual = indice;
  atualizarCarrossel();
}