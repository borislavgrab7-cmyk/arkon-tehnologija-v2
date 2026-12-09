// ARKON TEHNOLOGIJA — Editorial Architectural Monograph Edition (v2)

(function () {
  let projects = window.ARKON_PROJECTS || [];
  let featured = projects.slice(0, 5);

  let heroIndex = 0;
  let heroTimer = null;
  let activeFilter = "svi";
  let activeView = "editorial";
  let siteGrid = "editorial";
  let currentProjectIndex = 0;
  let currentImageIndex = 0;

  // Elementi
  const scrollProgress = document.getElementById("scroll-progress");
  const navButtons = document.querySelectorAll("[data-nav]");
  const panels = document.querySelectorAll(".panel");
  const filterButtons = document.querySelectorAll(".filter-pill");
  const viewButtons = document.querySelectorAll(".mode-btn");
  const projectsContainer = document.getElementById("projects-container");
  const hoverPreview = document.getElementById("hover-preview");
  const hoverPreviewImg = document.getElementById("hover-preview-img");

  // Hero elementi
  const heroSlidesEl = document.getElementById("hero-slides");
  const heroBarsEl = document.getElementById("hero-bars");
  const heroCounter = document.getElementById("hero-counter");
  const heroCat = document.getElementById("hero-cat");
  const heroTitle = document.getElementById("hero-title");
  const heroSummary = document.getElementById("hero-summary");
  const heroOpenBtn = document.getElementById("hero-open-btn");

  // Fullscreen Monograph Overlay
  const overlay = document.getElementById("project-overlay");
  const ovCode = document.getElementById("ov-code");
  const ovTitle = document.getElementById("ov-title");
  const ovCounter = document.getElementById("ov-counter");
  const ovMainImg = document.getElementById("ov-main-img");
  const ovThumbs = document.getElementById("ov-thumbs");
  const ovCat = document.getElementById("ov-cat");
  const ovLoc = document.getElementById("ov-loc");
  const ovArea = document.getElementById("ov-area");
  const ovYear = document.getElementById("ov-year");
  const ovStatus = document.getElementById("ov-status");
  const ovSummary = document.getElementById("ov-summary");
  const ovDetails = document.getElementById("ov-details");

  // =========================================================================
  // 1. Scroll progress hairline
  // =========================================================================
  function updateScrollProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  // =========================================================================
  // 2. Hero Showcase Slider (5 istaknutih projekata)
  // =========================================================================
  function buildHero() {
    if (!heroSlidesEl || !heroBarsEl || !featured.length) return;
    heroSlidesEl.innerHTML = "";
    heroBarsEl.innerHTML = "";

    featured.forEach((proj, idx) => {
      const slide = document.createElement("div");
      slide.className = `hero-slide${idx === 0 ? " is-active" : ""}`;
      slide.innerHTML = `<img src="${proj.cover}" alt="${proj.title}" />`;
      heroSlidesEl.appendChild(slide);

      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = `hero-bar-btn${idx === 0 ? " is-active" : ""}`;
      bar.innerHTML = `
        <span class="hero-bar-track"><span class="hero-bar-fill"></span></span>
        <span class="hero-bar-label">${proj.code} ${proj.title}</span>
      `;
      bar.addEventListener("click", () => {
        setHeroSlide(idx);
        restartHeroTimer();
      });
      heroBarsEl.appendChild(bar);
    });

    setHeroSlide(0);
    restartHeroTimer();
  }

  function setHeroSlide(index) {
    heroIndex = (index + featured.length) % featured.length;
    const proj = featured[heroIndex];

    heroSlidesEl.querySelectorAll(".hero-slide").forEach((el, i) => {
      el.classList.toggle("is-active", i === heroIndex);
    });

    heroBarsEl.querySelectorAll(".hero-bar-btn").forEach((el, i) => {
      el.classList.remove("is-active");
      void el.offsetWidth; // reset barFill animation
      if (i === heroIndex) el.classList.add("is-active");
    });

    heroCounter.textContent = `${String(heroIndex + 1).padStart(2, "0")} / ${String(featured.length).padStart(2, "0")}`;
    const metaParts = [proj.categoryLabel, proj.location, proj.area && proj.area !== "—" ? proj.area : null, proj.year].filter(Boolean);
    heroCat.innerHTML = metaParts.join(" &middot; ");
    heroTitle.innerHTML = `<span class="reveal-line-inner">${proj.title}</span>`;
    heroSummary.textContent = proj.summary;
  }

  function restartHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroSlide(heroIndex + 1), 6500);
  }

  if (heroOpenBtn) {
    heroOpenBtn.addEventListener("click", () => {
      const proj = featured[heroIndex];
      const globalIdx = projects.findIndex((p) => p.id === proj.id);
      if (globalIdx >= 0) openOverlay(globalIdx);
    });
  }

  // =========================================================================
  // 3. Navigacija sekcija
  // =========================================================================
  function switchPanel(name, updateHash = true) {
    const valid = ["kontakt", "proizvodi", "usluge", "projekti", "alati"];
    const target = valid.includes(name) ? name : "projekti";

    panels.forEach((p) => p.classList.toggle("is-active", p.id === `panel-${target}`));
    document.querySelectorAll(".main-nav .nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === target);
    });
    hideHoverPreview();

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    setTimeout(updateScrollProgress, 50);
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      switchPanel(btn.dataset.nav);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) switchPanel(hash, false);
  });

  // =========================================================================
  // 4. Curtain Scroll Reveal za Asimetričnu Monografiju (20 projekata)
  // =========================================================================
  let revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
  }

  function updateCounts() {
    const counts = { svi: projects.length, arhitektura: 0, dizajn: 0, inzinjering: 0, grafika: 0 };
    projects.forEach((p) => { if (counts[p.category] !== undefined) counts[p.category]++; });
    Object.keys(counts).forEach((k) => {
      const el = document.getElementById(`count-${k}`);
      if (el) el.textContent = counts[k];
    });
  }

  function hideHoverPreview() {
    if (hoverPreview) hoverPreview.classList.remove("is-visible");
  }

  // Asimetrični šablon (ponavlja se na svakih 6 kartica: 7+5, 6+6, 5+7)
  const layoutPattern = ["span-wide", "span-narrow", "span-half", "span-half", "span-narrow", "span-wide"];

  function renderProjects() {
    const list = activeFilter === "svi" ? projects : projects.filter((p) => p.category === activeFilter);
    const gridModifier = siteGrid && siteGrid !== "editorial" ? ` grid-${siteGrid}` : "";
    projectsContainer.className = activeView === "editorial" ? `editorial-grid${gridModifier}` : "index-list";
    projectsContainer.innerHTML = "";
    hideHoverPreview();

    list.forEach((project, idx) => {
      const globalIndex = projects.findIndex((p) => p.id === project.id);

      if (activeView === "editorial") {
        const card = document.createElement("button");
        card.type = "button";
        const spanClass = layoutPattern[idx % layoutPattern.length];
        card.className = `ed-card ${spanClass}`;
        card.innerHTML = `
          <div class="ed-figure">
            <img src="${project.cover}" alt="${project.title}" loading="lazy" />
          </div>
          <div class="ed-caption">
            <div class="ed-caption-left">
              <span class="mono-accent">${project.code}</span>
              <h3 class="ed-title">${project.title}</h3>
            </div>
            <span class="ed-meta">${project.location} &middot; ${project.year}</span>
          </div>
        `;
        card.addEventListener("click", () => openOverlay(globalIndex));
        projectsContainer.appendChild(card);
      } else {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "index-row";
        row.innerHTML = `
          <span class="mono-accent">${project.code}</span>
          <span class="index-title">${project.title}</span>
          <span class="index-cell hide-sm">${project.categoryLabel}</span>
          <span class="index-cell hide-sm">${project.location}</span>
          <span class="index-mono hide-sm">${project.area}</span>
          <span class="index-mono">${project.year}</span>
        `;
        row.addEventListener("click", () => openOverlay(globalIndex));
        row.addEventListener("mouseenter", () => {
          hoverPreviewImg.src = project.cover;
          hoverPreview.classList.add("is-visible");
        });
        row.addEventListener("mousemove", (e) => {
          const x = Math.min(window.innerWidth - 320, e.clientX + 26);
          const y = Math.min(window.innerHeight - 210, Math.max(20, e.clientY - 90));
          hoverPreview.style.left = `${x}px`;
          hoverPreview.style.top = `${y}px`;
        });
        row.addEventListener("mouseleave", hideHoverPreview);
        projectsContainer.appendChild(row);
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProjects();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeView = btn.dataset.view;
      viewButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderProjects();
    });
  });

  // =========================================================================
  // 5. Fullscreen Monografija Projekta (Overlay)
  // =========================================================================
  function getCurrentImages() {
    const p = projects[currentProjectIndex];
    return p.gallery && p.gallery.length ? p.gallery : [p.cover];
  }

  function renderOverlayImage() {
    const p = projects[currentProjectIndex];
    const imgs = getCurrentImages();
    ovMainImg.style.opacity = "0.35";
    ovMainImg.src = imgs[currentImageIndex];
    ovMainImg.alt = `${p.title} — ${currentImageIndex + 1}`;
    requestAnimationFrame(() => { ovMainImg.style.opacity = "1"; });

    ovCounter.textContent = `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(imgs.length).padStart(2, "0")}`;

    ovThumbs.innerHTML = "";
    imgs.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `ov-thumb${i === currentImageIndex ? " is-active" : ""}`;
      btn.innerHTML = `<img src="${src}" alt="Slika ${i + 1}" />`;
      btn.addEventListener("click", () => {
        currentImageIndex = i;
        renderOverlayImage();
      });
      ovThumbs.appendChild(btn);
    });
  }

  function openOverlay(index) {
    hideHoverPreview();
    currentProjectIndex = (index + projects.length) % projects.length;
    currentImageIndex = 0;
    const p = projects[currentProjectIndex];

    ovCode.textContent = p.code;
    ovTitle.textContent = p.title;
    ovCat.textContent = p.categoryLabel;
    ovLoc.textContent = p.location;
    ovArea.textContent = p.area;
    ovYear.textContent = p.year;
    ovStatus.textContent = p.status;
    ovSummary.textContent = p.summary;
    ovDetails.textContent = p.details;

    renderOverlayImage();
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeOverlay() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("ov-close").addEventListener("click", closeOverlay);
  document.getElementById("ov-img-prev").addEventListener("click", () => {
    const imgs = getCurrentImages();
    currentImageIndex = (currentImageIndex - 1 + imgs.length) % imgs.length;
    renderOverlayImage();
  });
  document.getElementById("ov-img-next").addEventListener("click", () => {
    const imgs = getCurrentImages();
    currentImageIndex = (currentImageIndex + 1) % imgs.length;
    renderOverlayImage();
  });
  document.getElementById("ov-proj-prev").addEventListener("click", () => openOverlay(currentProjectIndex - 1));
  document.getElementById("ov-proj-next").addEventListener("click", () => openOverlay(currentProjectIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "Escape") closeOverlay();
    if (e.key === "ArrowLeft") document.getElementById("ov-img-prev").click();
    if (e.key === "ArrowRight") document.getElementById("ov-img-next").click();
  });

  // =========================================================================
  // 6. Proizvodi -> Upit, Kalkulator + CAD SVG, Kontakt forma
  // =========================================================================
  document.querySelectorAll("[data-inquire]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const subjectInput = document.getElementById("cf-subject");
      if (subjectInput) subjectInput.value = `Upit: ${btn.dataset.inquire}`;
      switchPanel("kontakt");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const calcIds = ["parcela", "osnova", "etaze", "visina"];
  const calcInputs = calcIds.map((k) => document.getElementById(`calc-${k}`));
  const calcRanges = calcIds.map((k) => document.getElementById(`range-${k}`));
  const presetButtons = document.querySelectorAll(".preset-btn");
  const cadFootprint = document.getElementById("cad-footprint");
  const cadFootprintHatch = document.getElementById("cad-footprint-hatch");
  const cadDimTop = document.getElementById("cad-dim-top");
  const cadDimTopTxt = document.getElementById("cad-dim-top-txt");
  const cadSetbackLine = document.getElementById("cad-setback-line");
  const cadSetbackTxt = document.getElementById("cad-setback-txt");
  const cadParcelDim = document.getElementById("cad-parcel-dim");
  const cadLabelPct = document.getElementById("cad-label-pct");
  const cadLabelSub = document.getElementById("cad-label-sub");
  const cadStatusBadge = document.getElementById("cad-status-badge");
  const cadHeightTxt = document.getElementById("cad-height-txt");
  const cadFloors = document.getElementById("cad-floors");
  let lastCalcSummary = "";

  function updateCalculator() {
    const parcela = Math.max(1, parseFloat(calcInputs[0].value) || 0);
    const osnova = Math.max(0, parseFloat(calcInputs[1].value) || 0);
    const etaze = Math.max(1, Math.min(12, Math.round(parseFloat(calcInputs[2].value) || 1)));
    const visina = Math.max(2, parseFloat(calcInputs[3].value) || 3);

    const kz = osnova / parcela;
    const brgp = osnova * etaze;
    const ki = brgp / parcela;
    const neto = Math.round(brgp * 0.82);
    const vol = Math.round(brgp * visina);
    const free = Math.max(0, Math.round(parcela - osnova));
    const freePct = Math.max(0, (1 - kz) * 100).toFixed(1);
    const totalH = (etaze * visina).toFixed(1);
    const floorText = etaze === 1 ? "P" : `P+${etaze - 1}`;

    document.getElementById("res-kz").textContent = `${kz.toFixed(2)} (${(kz * 100).toFixed(1)}%)`;
    document.getElementById("res-ki").textContent = ki.toFixed(2);
    document.getElementById("res-brgp").textContent = `${Math.round(brgp).toLocaleString("sr-RS")} m²`;
    document.getElementById("res-neto").textContent = `${neto.toLocaleString("sr-RS")} m²`;
    document.getElementById("res-vol").textContent = `${vol.toLocaleString("sr-RS")} m³`;
    document.getElementById("res-free").textContent = `${free.toLocaleString("sr-RS")} m² (${freePct}%)`;

    lastCalcSummary = `Parcela: ${parcela} m² | Osnova: ${osnova} m² | Spratnost: ${floorText} (H = ${totalH} m) | kz: ${kz.toFixed(2)} (${(kz * 100).toFixed(1)}%) | ki: ${ki.toFixed(2)} | BRGP: ${Math.round(brgp)} m² | Okvirna neto: ~${neto} m²`;

    if (cadFootprint && cadFootprintHatch) {
      const clampedKz = Math.min(1, Math.max(0.02, kz));
      const side = Math.sqrt(clampedKz) * 216;
      const offset = 32 + (216 - side) / 2;
      const warn = kz > 0.6;
      const strokeColor = warn ? "#e6a23c" : "#58b4f5";
      const fillColor = warn ? "rgba(230, 162, 60, 0.14)" : "rgba(88, 180, 245, 0.1)";

      [cadFootprint, cadFootprintHatch].forEach((el) => {
        el.setAttribute("x", offset.toFixed(1));
        el.setAttribute("y", offset.toFixed(1));
        el.setAttribute("width", side.toFixed(1));
        el.setAttribute("height", side.toFixed(1));
      });
      cadFootprint.setAttribute("stroke", strokeColor);
      cadFootprint.setAttribute("fill", fillColor);

      const pSideM = Math.sqrt(parcela);
      const oSideM = Math.sqrt(osnova);
      const setbackM = Math.max(0, (pSideM - oSideM) / 2);

      if (cadDimTop) {
        cadDimTop.setAttribute("x1", offset.toFixed(1));
        cadDimTop.setAttribute("x2", (offset + side).toFixed(1));
        cadDimTop.setAttribute("stroke", strokeColor);
      }
      if (cadDimTopTxt) cadDimTopTxt.textContent = `~${oSideM.toFixed(1)} m`;
      if (cadSetbackLine && cadSetbackTxt) {
        cadSetbackLine.setAttribute("x2", offset.toFixed(1));
        cadSetbackTxt.setAttribute("x", ((32 + offset) / 2).toFixed(1));
        cadSetbackTxt.textContent = offset - 32 > 26 ? `~${setbackM.toFixed(1)} m` : "";
      }
      if (cadParcelDim) cadParcelDim.textContent = `~${pSideM.toFixed(1)} × ${pSideM.toFixed(1)} m`;
      if (cadLabelPct) cadLabelPct.textContent = `${(kz * 100).toFixed(1)}%`;
      if (cadLabelSub) {
        cadLabelSub.textContent = `OBJEKAT (${floorText})`;
        cadLabelSub.setAttribute("fill", strokeColor);
      }
      if (cadStatusBadge) {
        cadStatusBadge.textContent = kz > 1 ? "> 100%" : warn ? "VISOKA ZAUZETOST" : "OK";
        cadStatusBadge.classList.toggle("is-warn", warn);
      }
    }

    if (cadHeightTxt) cadHeightTxt.textContent = `H = ${totalH} m`;
    if (cadFloors) {
      const visibleFloors = Math.min(etaze, 8);
      cadFloors.innerHTML = "";
      for (let i = 0; i < visibleFloors; i++) {
        const bar = document.createElement("div");
        bar.className = "cad-floor-bar";
        bar.style.animationDelay = `${i * 35}ms`;
        bar.textContent = i === 0 ? "P" : `+${i}`;
        cadFloors.appendChild(bar);
      }
    }
  }

  // Sinhronizacija number inputa i klizača
  calcInputs.forEach((input, idx) => {
    const range = calcRanges[idx];
    if (input) {
      input.addEventListener("input", () => {
        if (range) range.value = input.value;
        presetButtons.forEach((b) => b.classList.remove("is-active"));
        updateCalculator();
      });
    }
    if (range) {
      range.addEventListener("input", () => {
        if (input) input.value = range.value;
        presetButtons.forEach((b) => b.classList.remove("is-active"));
        updateCalculator();
      });
    }
  });

  // Brzi preseti
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const vals = btn.dataset.preset.split(",");
      vals.forEach((v, i) => {
        if (calcInputs[i]) calcInputs[i].value = v;
        if (calcRanges[i]) calcRanges[i].value = v;
      });
      presetButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateCalculator();
    });
  });

  // Pošalji parametre u kontakt formu
  const calcSendBtn = document.getElementById("calc-send-btn");
  if (calcSendBtn) {
    calcSendBtn.addEventListener("click", () => {
      const subjectInput = document.getElementById("cf-subject");
      const messageInput = document.getElementById("cf-message");
      if (subjectInput) subjectInput.value = "Upit — Preliminarna provera parcele";
      if (messageInput) messageInput.value = `Preliminarni parametri iz kalkulatora:\n${lastCalcSummary}\n\nDodatne napomene: `;
      switchPanel("kontakt");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Kopiraj proračun u clipboard
  const calcCopyBtn = document.getElementById("calc-copy-btn");
  const calcCopyStatus = document.getElementById("calc-copy-status");
  if (calcCopyBtn) {
    calcCopyBtn.addEventListener("click", () => {
      if (navigator.clipboard && lastCalcSummary) {
        navigator.clipboard.writeText(lastCalcSummary).then(() => {
          if (calcCopyStatus) {
            calcCopyStatus.textContent = "Kopirano.";
            setTimeout(() => { calcCopyStatus.textContent = ""; }, 2200);
          }
        });
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const cfStatus = document.getElementById("cf-status");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const contact = document.getElementById("cf-contact").value.trim();
      const subject = document.getElementById("cf-subject").value.trim() || "Upit — ARKON TEHNOLOGIJA";
      const message = document.getElementById("cf-message").value.trim();
      window.location.href = `mailto:ranko.ivanovic83@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Ime: ${name}\nKontakt: ${contact}\n\n${message}`)}`;
      cfStatus.textContent = "Otvara se email klijent sa porukom.";
    });
  }

  // =========================================================================
  // 7. Dvojezičnost (SR / EN)
  // =========================================================================
  const I18N = {
    sr: {
      nav_projekti: "PROJEKTI", nav_usluge: "USLUGE", nav_proizvodi: "PROIZVODI", nav_alati: "ALATI", nav_kontakt: "KONTAKT",
      hero_open: "Otvori projekat →", hero_all: "Svi projekti ↓",
      cat_eyebrow: "ARHIVA RADOVA · 2021–2025", cat_heading: "Izabrani projekti",
      flt_svi: "Svi", flt_arhitektura: "Arhitektura", flt_dizajn: "Dizajn", flt_inzinjering: "Inžinjering", flt_grafika: "Grafika",
      view_editorial: "Monografija", view_index: "Indeks",
      us_eyebrow: "DELATNOSTI", us_heading: "Usluge studija", us_sub: "Od idejnog koncepta i urbanističkih provera do glavnog projekta, inženjeringa i autorskog nadzora.",
      pr_eyebrow: "TIPSKI SISTEMI", pr_heading: "Proizvodi", pr_sub: "Razrađena tipska i modularna rešenja spremna za brzu prilagodbu konkretnoj parceli i regulacionom planu.",
      al_eyebrow: "PROVERA PARCELE", al_heading: "Arhitektonski kalkulator", al_sub: "Preliminarni proračun koeficijenta zauzetosti (kz), izgrađenosti (ki), BRGP-a i zapremine objekta.",
      ct_eyebrow: "KONTAKT", ct_heading: "Započnimo razgovor o projektu", ct_sub: "Direktno telefonom, putem Viber/WhatsApp poruke, email-a ili kratkog upita ispod.",
      ct_phone_lbl: "TELEFON", ct_direct_lbl: "DIREKTNA PORUKA",
      disciplines_line: "Arhitektura · Dizajn · Inžinjering · Grafika",
      cf_name_lbl: "Ime i prezime *", cf_contact_lbl: "Email ili telefon *", cf_subject_lbl: "Tip projekta",
      cf_msg_lbl: "Kratak opis (lokacija, kvadratura, rok)", cf_submit: "Pošalji upit →",
      ov_close: "Zatvori ×", ov_prev: "← Prethodni", ov_next: "Sledeći →",
      sp_cat: "Kategorija", sp_loc: "Lokacija", sp_area: "Površina", sp_year: "Godina", sp_status: "Status"
    },
    en: {
      nav_projekti: "PROJECTS", nav_usluge: "SERVICES", nav_proizvodi: "PRODUCTS", nav_alati: "TOOLS", nav_kontakt: "CONTACT",
      hero_open: "View project →", hero_all: "All projects ↓",
      cat_eyebrow: "ARCHIVE · 2021–2025", cat_heading: "Selected Projects",
      flt_svi: "All", flt_arhitektura: "Architecture", flt_dizajn: "Design", flt_inzinjering: "Engineering", flt_grafika: "Graphics",
      view_editorial: "Monograph", view_index: "Index",
      us_eyebrow: "DISCIPLINES", us_heading: "Studio Services", us_sub: "From conceptual design and zoning checks to main architectural drawings, engineering, and supervision.",
      pr_eyebrow: "STANDARDIZED SYSTEMS", pr_heading: "Products", pr_sub: "Ready-to-adapt modular and typological architectural systems tailored to your parcel.",
      al_eyebrow: "PARCEL CHECK", al_heading: "Architectural Calculator", al_sub: "Preliminary calculation of site coverage (kz), floor area ratio (ki), gross area, and building volume.",
      ct_eyebrow: "CONTACT", ct_heading: "Start a conversation", ct_sub: "Reach out directly by phone, Viber/WhatsApp, email, or via the brief inquiry form below.",
      ct_phone_lbl: "PHONE", ct_direct_lbl: "DIRECT MESSAGE",
      disciplines_line: "Architecture · Design · Engineering · Graphics",
      cf_name_lbl: "Full name *", cf_contact_lbl: "Email or phone *", cf_subject_lbl: "Project type",
      cf_msg_lbl: "Brief description (location, area, timeline)", cf_submit: "Send inquiry →",
      ov_close: "Close ×", ov_prev: "← Previous", ov_next: "Next →",
      sp_cat: "Category", sp_loc: "Location", sp_area: "Area", sp_year: "Year", sp_status: "Status"
    }
  };

  const langButtons = document.querySelectorAll(".lang-btn");

  function applyLanguage(lang) {
    const activeLang = lang === "en" ? "en" : "sr";
    const dict = I18N[activeLang];
    document.documentElement.lang = activeLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    langButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.lang === activeLang));
    try { localStorage.setItem("arkon_lang", activeLang); } catch (_) {}
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // =========================================================================
  // 8. Tajni ulaz u Admin (5 klikova na © 2026 ARKON TEHNOLOGIJA u PROJEKTI)
  // =========================================================================
  const adminTrigger = document.getElementById("admin-trigger");
  const projectsPanel = document.getElementById("panel-projekti");
  let adminClicks = 0;
  let adminClickTimer = null;

  if (adminTrigger) {
    adminTrigger.addEventListener("click", () => {
      // Radi ISKLJUČIVO kada je aktivna sekcija PROJEKTI
      if (!projectsPanel || !projectsPanel.classList.contains("is-active")) return;

      adminClicks++;
      if (adminClickTimer) clearTimeout(adminClickTimer);
      adminClickTimer = setTimeout(() => { adminClicks = 0; }, 3000);

      if (adminClicks >= 5) {
        adminClicks = 0;
        window.location.href = "admin/";
      }
    });
  }

  // Inicijalizacija (proverava lokalne izmene iz Admin panela -> data/projects.json -> projects.js)
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  try {
    const savedLang = localStorage.getItem("arkon_lang");
    if (savedLang) applyLanguage(savedLang);
  } catch (_) {}

  function initSite() {
    featured = projects.slice(0, 5);
    buildHero();
    updateCounts();
    renderProjects();
    updateCalculator();
    updateScrollProgress();

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash) switchPanel(initialHash, false);
  }

  function applyCustomLogo(logoSrc) {
    const imgEl = document.getElementById("site-logo-img");
    const defEl = document.getElementById("site-logo-default");
    if (!imgEl || !defEl) return;
    if (logoSrc) {
      imgEl.src = logoSrc;
      imgEl.hidden = false;
      defEl.hidden = true;
    } else if (imgEl.getAttribute("src")) {
      imgEl.hidden = false;
      defEl.hidden = true;
    } else {
      imgEl.hidden = true;
      defEl.hidden = false;
    }
  }

  const DATA_VERSION = "real-v1";
  let siteLogo = "";
  let loadedFromAdminCache = false;
  try {
    if (localStorage.getItem("arkon_data_version") !== DATA_VERSION) {
      localStorage.removeItem("arkon_projects_override");
      localStorage.setItem("arkon_data_version", DATA_VERSION);
    }
    const savedLogo = localStorage.getItem("arkon_site_logo");
    if (savedLogo !== null) siteLogo = savedLogo;
    const savedGrid = localStorage.getItem("arkon_site_grid");
    if (savedGrid) siteGrid = savedGrid;
    const override = localStorage.getItem("arkon_projects_override");
    if (override) {
      const parsed = JSON.parse(override);
      if (Array.isArray(parsed) && parsed.length) {
        projects = parsed;
        loadedFromAdminCache = true;
      }
    }
  } catch (_) {}

  if (loadedFromAdminCache) {
    applyCustomLogo(siteLogo);
    initSite();
  } else {
    fetch("data/projects.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.projects) && data.projects.length) {
          projects = data.projects;
        }
        if (data && data.site) {
          if (typeof data.site.logo === "string" && !siteLogo) siteLogo = data.site.logo;
          if (typeof data.site.grid === "string" && !localStorage.getItem("arkon_site_grid")) siteGrid = data.site.grid;
        }
        applyCustomLogo(siteLogo);
        initSite();
      })
      .catch(() => {
        applyCustomLogo(siteLogo);
        initSite();
      });
  }
})();
