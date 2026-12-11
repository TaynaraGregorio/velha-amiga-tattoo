/* ==========================================================================
   VELHA AMIGA TATTOO — Script principal (Vanilla JS)
   ========================================================================== */

(() => {
  "use strict";

  /**
   * CONFIGURAÇÃO CENTRALIZADA DO WHATSAPP
   * Troque apenas o número abaixo (formato DDI + DDD + número, sem espaços)
   * e as mensagens padrão por contexto.
   */
  const WHATSAPP_CONFIG = {
    phone: "5531991668888",
    messages: {
      geral: "Olá! Vim pelo site da Velha Amiga Tattoo e gostaria de mais informações.",
      orcamento: "Olá! Vim pelo site e quero um orçamento de tatuagem.",
      piercing: "Olá! Vim pelo site e quero agendar um piercing."
    }
  };

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(message)}`;
  }

  function initWhatsAppLinks() {
    const links = document.querySelectorAll("[data-wa]");
    links.forEach((link) => {
      const key = link.getAttribute("data-wa") || "geral";
      const customMessage = link.getAttribute("data-wa-text");
      const text = customMessage || WHATSAPP_CONFIG.messages[key] || WHATSAPP_CONFIG.messages.geral;
      link.setAttribute("href", buildWhatsAppUrl(text));
    });
  }

  /* ------------------------------------------------------------------------
     Header transparente no topo e sólido ao rolar
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Menu mobile em tela cheia
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu");
      menu.hidden = true;
      document.body.style.overflow = "";
    };

    const openMenu = () => {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fechar menu");
      menu.hidden = false;
      document.body.style.overflow = "hidden";
    };

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && !menu.hidden) {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Renderização dos artistas a partir do bloco único #artists-data no HTML
     ------------------------------------------------------------------------ */
  function initArtists() {
    const dataEl = document.getElementById("artists-data");
    const grid = document.getElementById("artists-grid");
    if (!dataEl || !grid) return;

    let artists = [];
    try {
      artists = JSON.parse(dataEl.textContent || "[]");
    } catch (err) {
      console.error("Erro ao ler dados dos artistas:", err);
      return;
    }

    const fragment = document.createDocumentFragment();

    artists.forEach((artist) => {
      const card = document.createElement("article");
      card.className = "artist-card reveal";

      const frame = document.createElement("div");
      frame.className = "media-frame ratio-4-5";

      const img = document.createElement("img");
      img.src = artist.foto || "assets/img/artista-01.jpg";
      img.alt = artist.alt || `Retrato de ${artist.nome}`;
      img.width = 700;
      img.height = 875;
      img.loading = "lazy";
      frame.appendChild(img);

      const info = document.createElement("div");
      info.className = "artist-info";

      const name = document.createElement("h3");
      name.className = "artist-name";
      name.textContent = artist.nome || "Nome do artista";

      const specialty = document.createElement("p");
      specialty.className = "artist-specialty";
      specialty.textContent = artist.especialidade || "";

      const cta = document.createElement("a");
      cta.className = "btn btn-outline btn-sm";
      cta.href = buildWhatsAppUrl(
        artist.mensagem || `Olá! Quero falar com ${artist.nome || "um artista"} sobre um orçamento.`
      );
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.textContent = `Falar com ${artist.nome || "Nome do artista"}`;

      info.append(name, specialty, cta);
      card.append(frame, info);
      fragment.appendChild(card);
    });

    grid.innerHTML = "";
    grid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Filtros da galeria e Lightbox acessível
     ------------------------------------------------------------------------ */
  function initGallery() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxCategory = document.getElementById("lightbox-category");
    const lightboxClose = document.getElementById("lightbox-close");
    let lastTrigger = null;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "todos";

        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });

        items.forEach((item) => {
          const cat = item.getAttribute("data-categoria");
          const show = filter === "todos" || cat === filter;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });

    if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxCategory || !lightboxClose) return;

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      lightboxImg.src = "";
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const img = trigger.querySelector("img");
        if (!img) return;

        lastTrigger = trigger;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = trigger.getAttribute("data-title") || "";
        lightboxCategory.textContent = trigger.getAttribute("data-category") || "";
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Horário de funcionamento em Ipatinga/MG (America/Sao_Paulo)
     Terça (2) a Sábado (6): 09:00 às 18:00 | Domingo (0) e Segunda (1): Fechado
     ------------------------------------------------------------------------ */
  function initStudioHours() {
    const statusEl = document.getElementById("studio-status");
    const listEl = document.getElementById("hours-list");
    if (!statusEl || !listEl) return;

    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    let day = new Date().getDay();
    let minutesNow = new Date().getHours() * 60 + new Date().getMinutes();

    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Sao_Paulo",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());

      const weekday = parts.find((p) => p.type === "weekday")?.value;
      const hour = Number(parts.find((p) => p.type === "hour")?.value);
      const minute = Number(parts.find((p) => p.type === "minute")?.value);

      if (weekday && weekday in dayMap && !Number.isNaN(hour) && !Number.isNaN(minute)) {
        day = dayMap[weekday];
        minutesNow = (hour === 24 ? 0 : hour) * 60 + minute;
      }
    } catch (_) {
      // Usa o horário local do navegador como fallback
    }

    listEl.querySelectorAll("li").forEach((row) => {
      const rowDay = Number(row.getAttribute("data-day"));
      row.classList.toggle("is-today", rowDay === day);
    });

    const isOpenDay = day >= 2 && day <= 6;
    const isOpenTime = minutesNow >= 9 * 60 && minutesNow < 18 * 60;
    const isOpen = isOpenDay && isOpenTime;

    statusEl.textContent = isOpen ? "Aberto agora" : "Fechado agora";
    statusEl.classList.toggle("is-open", isOpen);
  }

  /* ------------------------------------------------------------------------
     Animações sutis (IntersectionObserver) e contagem nos números
     ------------------------------------------------------------------------ */
  function initAnimations() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll(".reveal");
    const countEls = document.querySelectorAll("[data-count]");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const animateCount = (el) => {
      const target = Number(el.getAttribute("data-count"));
      const decimals = Number(el.getAttribute("data-decimals") || "0");
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        const formatted = decimals > 0 ? value.toFixed(decimals).replace(".", ",") : Math.round(value);
        el.textContent = `${prefix}${formatted}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          const finalFormatted = decimals > 0 ? target.toFixed(decimals).replace(".", ",") : String(target);
          el.textContent = `${prefix}${finalFormatted}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    countEls.forEach((el) => countObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Fallback visual caso alguma imagem seja removida antes de ser substituída
     ------------------------------------------------------------------------ */
  function initImageFallback() {
    document.addEventListener(
      "error",
      (event) => {
        const target = event.target;
        if (target && target.tagName === "IMG") {
          const frame = target.closest(".media-frame");
          if (frame) {
            frame.classList.add("is-broken");
          }
        }
      },
      true
    );
  }

  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initArtists();
    initWhatsAppLinks();
    initHeaderScroll();
    initMobileMenu();
    initGallery();
    initStudioHours();
    initAnimations();
    initImageFallback();
    initYear();
  });
})();
