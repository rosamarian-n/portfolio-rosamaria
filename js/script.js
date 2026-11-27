// ---------------------------------------------------------------------------
// Geração das listas de tecnologias
// ---------------------------------------------------------------------------
// Os nomes das tecnologias ficam no atributo data-chips do HTML.
// Esta rotina transforma a lista separada por vírgulas em elementos <li>,
// permitindo manter o conteúdo centralizado no HTML sem repetir a estrutura.
document.querySelectorAll(".chips").forEach((element) => {
  if (!element) return;

  const chips = element.dataset.chips;
  if (!chips) return;

  chips.split(",").forEach((name) => {
    const item = document.createElement("li");

    item.textContent = name;
    item.title = name;
    item.tabIndex = 0;
    element.appendChild(item);
  });
});

// CSS can hide the decorative video, but playback itself must be paused in JS.
const bannerVideo = document.querySelector(".banner-video");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const syncBannerPlayback = () => {
  if (motionPreference.matches) {
    bannerVideo.autoplay = false;
    bannerVideo.pause();
    return;
  }

  bannerVideo.autoplay = true;
  bannerVideo.play().catch((error) => {
    console.error("Falha ao reproduzir o vídeo do banner.", error);
  });
};

syncBannerPlayback();
motionPreference.addEventListener("change", syncBannerPlayback);

// ---------------------------------------------------------------------------
// Menu responsivo
// ---------------------------------------------------------------------------
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("menu");

// Alterna a navegação em telas menores e mantém o atributo ARIA sincronizado
// para informar a leitores de tela se o menu está aberto ou fechado.
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

// Fecha o menu após o usuário escolher uma seção na navegação móvel.
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

// ---------------------------------------------------------------------------
// Animações de entrada
// ---------------------------------------------------------------------------
// IntersectionObserver adiciona a classe .visible somente quando o elemento
// entra na área visível. Após ser exibido, ele deixa de ser observado.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// ---------------------------------------------------------------------------
// Destaque do item ativo no menu
// ---------------------------------------------------------------------------
// Observa as seções principais e compara o destino de cada link com a seção
// atualmente próxima da área central da tela.
const navLinks = [...nav.querySelectorAll("a")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", isActive);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => {
  sectionObserver.observe(section);
});
