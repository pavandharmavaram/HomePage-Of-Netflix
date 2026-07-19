/**
 * script.js
 * ---------
 * Handles:
 *  - Navbar background change on scroll
 *  - Mobile hamburger menu toggle
 *  - Hero banner auto-rotation
 *  - Rendering movie rows from data.js
 *  - Horizontal scroll (drag + arrow buttons) for each row
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initHamburgerMenu();
  initHero();
  renderAllRows();
  initRowArrows();
  initSmoothScroll();
});

/* ---------------- Navbar background on scroll ---------------- */
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  const toggle = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
}

/* ---------------- Mobile hamburger menu ---------------- */
function initHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  const backdrop = document.getElementById("menuBackdrop");

  const closeMenu = () => {
    menu.classList.remove("open");
    backdrop.classList.remove("visible");
    hamburger.classList.remove("active");
  };

  hamburger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    backdrop.classList.toggle("visible", isOpen);
    hamburger.classList.toggle("active", isOpen);
  });

  backdrop.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
}

/* ---------------- Hero banner rotation ---------------- */
function initHero() {
  const heroBg = document.getElementById("heroBg");
  const titleEl = document.querySelector(".hero-title");
  const tagEl = document.querySelector(".hero-original");
  const metaEl = document.querySelector(".hero-meta");
  const descEl = document.querySelector(".hero-desc");

  let current = 0;

  function applySlide(slide) {
    heroBg.style.backgroundImage = `url('${slide.image}')`;
    titleEl.textContent = slide.title;
    tagEl.textContent = slide.tag;
    descEl.textContent = slide.desc;
    metaEl.innerHTML = slide.meta
      .split(" · ")
      .map((m) => `<span>${m}</span>`)
      .join(" · ");
  }

  applySlide(HERO_SLIDES[current]);

  setInterval(() => {
    current = (current + 1) % HERO_SLIDES.length;
    heroBg.style.opacity = 0;
    setTimeout(() => {
      applySlide(HERO_SLIDES[current]);
      heroBg.style.opacity = 1;
    }, 400);
  }, 6000);
}

/* ---------------- Render movie rows ---------------- */
function renderAllRows() {
  document.querySelectorAll(".row").forEach((rowEl) => {
    const key = rowEl.dataset.row;
    const items = ROWS[key] || [];
    const track = rowEl.querySelector(".row-track");

    track.innerHTML = items
      .map(
        (item) => `
        <div class="card" tabindex="0">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="card-overlay">
            <span class="card-title">${item.title}</span>
            <div class="card-actions">
              <button class="card-btn" title="Play">▶</button>
              <button class="card-btn" title="Add to My List">+</button>
              <button class="card-btn" title="Like">👍</button>
            </div>
          </div>
        </div>`
      )
      .join("");
  });
}

/* ---------------- Row arrow scrolling ---------------- */
function initRowArrows() {
  document.querySelectorAll(".row-track-wrap").forEach((wrap) => {
    const track = wrap.querySelector(".row-track");
    const leftBtn = wrap.querySelector(".row-arrow.left");
    const rightBtn = wrap.querySelector(".row-arrow.right");

    const scrollAmount = () => track.clientWidth * 0.9;

    leftBtn.addEventListener("click", () => {
      track.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    });
    rightBtn.addEventListener("click", () => {
      track.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    });

    // Enable click-and-drag scrolling on desktop
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener("mousedown", (e) => {
      isDown = true;
      track.classList.add("dragging");
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    ["mouseleave", "mouseup"].forEach((evt) =>
      track.addEventListener(evt, () => {
        isDown = false;
        track.classList.remove("dragging");
      })
    );
    track.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.2;
      track.scrollLeft = scrollLeft - walk;
    });
  });
}

/* ---------------- Smooth scroll for in-page nav links ---------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
}
