// DOM Elements
const menuBtn = document.querySelector(".menu-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const navBar = document.querySelector(".navbar");
const body = document.querySelector("body");
const nav = document.querySelector("nav");
const scrollBtn = document.querySelector(".scroll-btn");
const langPt = document.getElementById("lang-pt");
const langEn = document.getElementById("lang-en");

// Navigation logic
if (menuBtn) {
    menuBtn.onclick = function() {
        menuBtn.style.opacity = "0";
        menuBtn.style.pointerEvents = "none";
        navBar.classList.add("active");
        body.style.overflow = "hidden";
    }
}

if (cancelBtn) {
    cancelBtn.onclick = function() {
        menuBtn.style.opacity = "1";
        menuBtn.style.pointerEvents = "auto";
        navBar.classList.remove("active");
        body.style.overflow = "auto";
    }
}

// Side Navigation Menu Links
const navMenuLinks = document.querySelectorAll(".menu li a");
navMenuLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (menuBtn) {
            menuBtn.style.opacity = "1";
            menuBtn.style.pointerEvents = "auto";
        }
        navBar.classList.remove("active");
        body.style.overflow = "auto";
    });
});

// Sticky Navigation and Scroll Button visibility
window.addEventListener("scroll", () => {
    // Sticky Nav
    if (document.documentElement.scrollTop > 20) {
        nav.classList.add("sticky");
    } else {
        // If we are on index.html and at the top, remove sticky
        // (subpages like projects.html have sticky forced in HTML)
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
             nav.classList.remove("sticky");
        }
    }

    // Scroll-to-top Button
    if (document.documentElement.scrollTop > 500) {
        scrollBtn.classList.add("show");
    } else {
        scrollBtn.classList.remove("show");
    }
});

// Internationalization (i18n) Logic
const setLanguage = (lang) => {
    localStorage.setItem("preferred-lang", lang);
    
    // Update active state in switcher
    if (langPt && langEn) {
        langPt.classList.toggle("active", lang === 'pt');
        langEn.classList.toggle("active", lang === 'en');
    }

    // Update all elements with data-i18n attribute
    const translations = window.translations;
    if (!translations || !translations[lang]) return;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            // Check if it's a button or has specific formatting
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
};

// Language Switcher Events
if (langPt) langPt.addEventListener("click", () => setLanguage('pt'));
if (langEn) langEn.addEventListener("click", () => setLanguage('en'));

// Initialize Language
const savedLang = localStorage.getItem("preferred-lang") || (navigator.language.startsWith('en') ? 'en' : 'pt');
setLanguage(savedLang);

// Download CV handler: if the PDF is missing, show a message instead of a 404
const downloadCVLink = document.querySelector(".download-cv-link");
if (downloadCVLink) {
    downloadCVLink.addEventListener("click", async (e) => {
        e.preventDefault();
        const lang = localStorage.getItem("preferred-lang") || savedLang;
        try {
            const res = await fetch(downloadCVLink.href, { method: "HEAD" });
            if (res.ok) {
                const a = document.createElement("a");
                a.href = downloadCVLink.href;
                a.download = "Manuel-Andre-CV.pdf";
                a.click();
                return;
            }
        } catch (_) { /* fall through */ }
        alert(lang === 'en' ?
            "The CV is currently unavailable. Please try again soon." :
            "O CV não está disponível no momento. Por favor, tente novamente em breve.");
    });
}

// Keep footer year current (also after language switches)
const updateYear = () => document.querySelectorAll(".current-year, [data-i18n='footer-text']").forEach(el => {
    if (el.classList.contains("current-year")) el.textContent = new Date().getFullYear();
    else el.textContent = el.textContent.replace(/© \d{4}/, "© " + new Date().getFullYear());
});
updateYear();
[langPt, langEn].forEach(b => b && b.addEventListener("click", updateYear));

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contadores com easing orgânico (requestAnimationFrame)
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const animateCounter = (el, delay = 0) => {
    const target = +el.dataset.target;
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1800;
    el.textContent = 0;
    setTimeout(() => {
        const start = performance.now();
        const tick = now => {
            const t = Math.min((now - start) / duration, 1);
            el.textContent = Math.round(easeOutCubic(t) * target);
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, delay);
};

// Revela elementos ao entrar no ecrã e inicia os contadores dentro deles
const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        const i = +getComputedStyle(el).getPropertyValue("--i") || 0;
        el.querySelectorAll(".counter").forEach(c => animateCounter(c, i * 120 + 200));
        obs.unobserve(el);
    });
}, { threshold: 0.2, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
