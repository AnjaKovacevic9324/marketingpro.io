"use strict";

/* =========================
   ALWAYS HIDE PRELOADER
========================= */
function hidePreloader() {
  const preloader = document.getElementById("preloader");
  if (preloader) preloader.style.display = "none";
}

window.addEventListener("load", hidePreloader);
document.addEventListener("DOMContentLoaded", hidePreloader);


window.addEventListener("error", () => hidePreloader());
window.addEventListener("unhandledrejection", () => hidePreloader());

/* =========================
   SAFE INIT WRAPPER
========================= */
function safeInit(fn, label) {
  try {
    fn();
  } catch (err) {
    console.error(`INIT ERROR (${label}):`, err);
    hidePreloader(); 
  }
}

/* =========================
   RUN AFTER DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {
  safeInit(initStickyHeader, "sticky-header");
  safeInit(initMobileMenu, "mobile-menu");
  safeInit(initTeamSlider, "team-slider");
  safeInit(initBlog, "blog");
  safeInit(initContactForm, "contact-form");
});

/* =========================
   1) STICKY HEADER
========================= */
function initStickyHeader() {
  const header = document.querySelector(".header-area");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) header.classList.add("header-sticky");
    else header.classList.remove("header-sticky");
  });
}

/* =========================
   2) MOBILE MENU TOGGLE
========================= */
function initMobileMenu() {
  const menuTrigger = document.querySelector(".menu-trigger");
  const nav = document.querySelector(".nav");
  if (!menuTrigger || !nav) return;

  menuTrigger.addEventListener("click", () => {
    menuTrigger.classList.toggle("active");

    const isOpen = nav.classList.toggle("open");
    nav.style.display = isOpen ? "block" : "none";
  });
}

/* =========================
   3) TEAM SLIDER (1 card per view + dots)
========================= */
function initTeamSlider() {
  const teamSlider = document.querySelector(".team-slider");
  const teamTrack = document.querySelector(".team-track");
  const teamSlides = document.querySelectorAll(".team-slide");
  const prevBtn = document.querySelector(".team-prev");
  const nextBtn = document.querySelector(".team-next");
  const dotsWrap = document.querySelector(".team-dots");

  if (!teamSlider || !teamTrack || teamSlides.length === 0) return;

  let index = 0;
  let timer = null;
  teamTrack.style.display = "flex";
  teamTrack.style.transition = "transform 0.5s ease";
  teamTrack.style.willChange = "transform";

  teamSlides.forEach((s) => {
    s.style.flex = "0 0 100%";
    s.style.maxWidth = "100%";
  });

  function setActiveDot(i) {
    if (!dotsWrap) return;
    const dots = dotsWrap.querySelectorAll(".team-dot");
    dots.forEach((d, di) => d.classList.toggle("active", di === i));
  }

  function go(i) {
    const max = teamSlides.length - 1;
    if (i < 0) i = max;
    if (i > max) i = 0;
    index = i;
    teamTrack.style.transform = `translateX(-${index * 100}%)`;
    setActiveDot(index);
  }

  function next() { go(index + 1); }
  function prev() { go(index - 1); }

  function startAuto() {
    stopAuto();
    timer = setInterval(next, 3000);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  // dots init
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    teamSlides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "team-dot";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => {
        go(i);
        startAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { prev(); startAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { next(); startAuto(); });

  teamSlider.addEventListener("mouseenter", stopAuto);
  teamSlider.addEventListener("mouseleave", startAuto);

  go(0);
  startAuto();
}

/* =========================
   4) BLOG – DYNAMIC CARDS
========================= */
function initBlog() {
  const blogContainer = document.querySelector(".blog-list");
  if (!blogContainer) return;

  const blogData = [
    {
      title: "5 Ways to Boost Your Brand Awareness",
      date: "2026-01-15",
      tag: "Branding",
      img: "assets/images/blog1.jpg",
      excerpt:
        "Brand awareness isn’t about being loud — it’s about being consistent. Here are 5 practical moves you can apply this week.",
      full:
        "Start by standardizing your visual identity across all channels (logo usage, fonts, colors and tone of voice). Build a repeatable content rhythm (education, proof, personality). Use micro-collaborations with niche creators, amplify social proof, and measure branded search + returning visitors."
    },
    {
      title: "Event Marketing: What Actually Works in 2026",
      date: "2026-01-18",
      tag: "Events",
      img: "assets/images/blog2.jpg",
      excerpt:
        "Events can be expensive — unless you design them as a funnel. Turn one event into weeks of content and leads.",
      full:
        "Define personas and one clear offer (audit/consult/demo). Capture content intentionally. Follow up within 24h with recap + next step. Repurpose into a series and track qualified leads + booked calls."
    },
    {
      title: "PR & Media: Credibility That Converts",
      date: "2026-01-22",
      tag: "PR",
      img: "assets/images/blog3.jpg",
      excerpt:
        "PR isn’t only for big brands. Smart media positioning increases trust — and trust increases conversion.",
      full:
        "Build a media kit and pitch outlets with a newsworthy angle. Use data and insights. Once you get coverage, place it on homepage/pricing/proposals/ads to reduce purchase anxiety."
    }
  ];

  blogContainer.innerHTML = "";

  blogData.forEach((post, i) => {
    const d = new Date(post.date);
    const niceDate = isNaN(d.getTime())
      ? post.date
      : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

    const article = document.createElement("article");
    article.className = "blog-card";
    article.innerHTML = `
      <div class="blog-img">
        <img src="${post.img}" alt="${post.title}">
      </div>
      <div class="blog-content">
        <div class="blog-meta">
          <span>${post.tag}</span>
          <time datetime="${post.date}">${niceDate}</time>
        </div>
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <p class="blog-full" id="blog-full-${i}" style="display:none">${post.full}</p>
        <div class="blog-actions">
          <button class="main-button" type="button" data-target="blog-full-${i}">Read More</button>
        </div>
      </div>
    `;
    blogContainer.appendChild(article);
  });

  blogContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-target]");
    if (!btn) return;

    const id = btn.getAttribute("data-target");
    const full = document.getElementById(id);
    if (!full) return;

    const isOpen = full.style.display !== "none";
    full.style.display = isOpen ? "none" : "block";
    btn.textContent = isOpen ? "Read More" : "Show Less";
  });
}
(function initContactForm() {
  const form = document.querySelector(".contact-form");
  const messages = document.getElementById("form-messages");
  if (!form || !messages) return;

  function field(n) {
    return form.querySelector(`[name="${n}"]`);
  }

  function setError(n, msg) {
    const el = field(n);
    const holder = form.querySelector(`.error-text[data-for="${n}"]`);
    if (holder) holder.textContent = msg || "";
    if (el) el.classList.toggle("error", !!msg);
  }

  function clearAll() {
    form.querySelectorAll(".error-text").forEach(e => (e.textContent = ""));
    form.querySelectorAll(".error").forEach(e => e.classList.remove("error"));
  }

  function show(ok, text) {
    messages.innerHTML = `<p class="${ok ? "msg-ok" : "msg-bad"}">${text}</p>`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAll();
    messages.innerHTML = "";

    const first = (field("name")?.value || "").trim();
    const last  = (field("lastname")?.value || "").trim();
    const email = (field("email")?.value || "").trim();
    const msg   = (field("message")?.value || "").trim();
    const pack  = form.querySelector(`input[name="package"]:checked`);

    const nameRegex = /^[A-ZČĆŠĐŽ][a-zčćšđž]{2,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let bad = false;

    if (!nameRegex.test(first)) { setError("name", "Min 3 letters, starts uppercase."); bad = true; }
    if (!nameRegex.test(last))  { setError("lastname", "Min 3 letters, starts uppercase."); bad = true; }
    if (!emailRegex.test(email)){ setError("email", "Enter a valid email address."); bad = true; }
    if (!pack)                  { setError("package", "Select a package."); bad = true; }
    if (msg.length < 10)        { setError("message", "Message must have at least 10 characters."); bad = true; }

    if (bad) {
      show(false, "Please fix the highlighted fields.");
      return;
    }

    
    show(true, "✅ Successfully sent!");
    form.reset();
  });
})();
/* =========================
   NAV ACTIVE LINK ON SCROLL
========================= */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav a");

function setActiveNav() {
  let scrollY = window.pageYOffset + 150; 

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollY >= sectionTop &&
      scrollY < sectionTop + sectionHeight
    ) {
      navLinks.forEach(link => link.classList.remove("active"));

      const activeLink = document.querySelector(
        `.nav a[href="#${sectionId}"]`
      );

      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);


