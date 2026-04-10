/**
 * KESHAVI TUTORIAL V4 — CRIMSON OBSIDIAN ENGINE + 19 UPGRADES
 * Premium 3D Scroll, Analytics, FAQ, Pricing, PWA, Referrals & More
 */

document.addEventListener('DOMContentLoaded', () => {
    // Core Features
    initPageIdentity();
    initAccessibilityUpgrades();
    initSeoMetadata();
    initPageEntranceTuning();
    initPreloader();
    initEnquiryCTA();
    initQuickContactCTA();
    initAdmissionsAssistant();
    initThemeSystem();
    init3DScrollReveal();
    initNavbarShrink();
    initStatsCounter();
    initTiltCards();
    initSmoothScroll();
    initScrollProgress();
    initBackToTopControl();
    initTypingAnimation();
    initGalleryFolderBrowser();
    initMouseBgAnimation();
    
    // NEW: 19 Upgrade Features
    initGoogleAnalytics();
    initServiceWorker();
    initLazyLoadingImages();
    initFAQAccordion();
    initCourseComparison();
    initExitIntentModal();
    initReferralTracking();
    initPWAPrompt();
    initGlobalCtaTracking();
});

const EVENT_DEDUPE_WINDOW_MS = 800;
const EVENT_DEDUPE_TTL_MS = 5 * 60 * 1000;
const recentEventTimestamps = new Map();
const ANALYTICS_RETENTION_DAYS = 90;
const ANALYTICS_KEY = 'keshavi-analytics';

function isDoNotTrackEnabled() {
    const dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    return dnt === '1' || dnt === 'yes';
}

function loadAnalyticsStore() {
    try {
        const parsed = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || '{}');
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (err) {
        return {};
    }
}

function pruneOldAnalyticsBuckets(store) {
    const cutoff = Date.now() - (ANALYTICS_RETENTION_DAYS * 24 * 60 * 60 * 1000);

    Object.keys(store).forEach((dayKey) => {
        const bucketTime = Date.parse(`${dayKey}T00:00:00Z`);
        if (!Number.isFinite(bucketTime) || bucketTime < cutoff) {
            delete store[dayKey];
        }
    });
}

function persistAnalyticsStore(store) {
    try {
        localStorage.setItem(ANALYTICS_KEY, JSON.stringify(store));
    } catch (err) {
        // Ignore quota or storage-access errors.
    }
}

/* ================================================
   0.0 ACCESSIBILITY UPGRADES
   - Injects skip link
   - Ensures <main> has a stable target id
   - Adds aria-current to active navigation links
   ================================================ */
function initAccessibilityUpgrades() {
    const main = document.querySelector('main');
    if (main && !main.id) {
        main.id = 'mainContent';
    }

    if (!document.querySelector('.skip-link') && main) {
        const skip = document.createElement('a');
        skip.className = 'skip-link';
        skip.href = `#${main.id}`;
        skip.textContent = 'Skip to main content';
        document.body.insertAdjacentElement('afterbegin', skip);
    }

    document.querySelectorAll('.nav-links a.active, .nav-mobile a.active').forEach((link) => {
        link.setAttribute('aria-current', 'page');
    });
}

/* ================================================
   0. PAGE IDENTITY (for page-tuned transitions)
   ================================================ */
function initPageIdentity() {
    const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const pageMap = {
        'index.html': 'home',
        'about.html': 'about',
        'courses.html': 'courses',
        'faculty.html': 'faculty',
        'gallery.html': 'gallery',
        'contact.html': 'contact'
    };
    const page = pageMap[file] || 'home';
    document.body.classList.add(`page-${page}`);
}

/* ================================================
   0.1 SEO METADATA NORMALIZATION
   ================================================ */
function initSeoMetadata() {
    const canonical = document.querySelector('link[rel="canonical"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const cleanUrl = window.location.protocol === 'file:'
        ? window.location.href.split('#')[0].split('?')[0]
        : `${window.location.origin}${window.location.pathname}`;

    if (canonical) {
        canonical.setAttribute('href', cleanUrl);
    }

    if (ogUrl) {
        ogUrl.setAttribute('content', cleanUrl);
    }

    document.querySelectorAll('script[type="application/ld+json"]').forEach((scriptNode) => {
        try {
            const data = JSON.parse(scriptNode.textContent || '{}');

            if (data && typeof data === 'object' && typeof data.url === 'string') {
                data.url = cleanUrl;
                scriptNode.textContent = JSON.stringify(data, null, 4);
            }
        } catch (err) {
            // Ignore invalid JSON-LD blocks.
        }
    });
}

/* ================================================
   PAGE ENTRANCE TUNING
   ================================================ */
function initPageEntranceTuning() {
    const page = Array.from(document.body.classList).find(cls => cls.startsWith('page-')) || 'page-home';
    const revealNodes = document.querySelectorAll('.reveal-3d');

    revealNodes.forEach((node, idx) => {
        const base = page === 'page-home' ? 0.02 : 0.05;
        node.style.transitionDelay = `${Math.min(0.55, idx * base)}s`;
    });
}

/* ================================================
   PRELOADER WITH LOGO REVEAL
   ================================================ */
function initPreloader() {
    document.body.classList.add('preload-lock');

    const preloader = document.createElement('div');
    preloader.className = 'site-preloader';
    preloader.innerHTML = `
        <div class="preloader-logo-wrap">
            <img class="preloader-logo" src="../images/logo.png" alt="Keshavi Tutorial">
        </div>
        <div class="preloader-progress" aria-hidden="true"></div>
        <div class="preloader-skeleton" aria-hidden="true">
            <span class="skeleton-line skeleton-line-lg"></span>
            <span class="skeleton-line skeleton-line-md"></span>
            <div class="skeleton-mini-grid">
                <span class="skeleton-mini-card"></span>
                <span class="skeleton-mini-card"></span>
                <span class="skeleton-mini-card"></span>
            </div>
        </div>
    `;

    document.body.appendChild(preloader);

    const hide = () => {
        preloader.classList.add('is-hidden');
        document.body.classList.remove('preload-lock');
        setTimeout(() => {
            if (preloader.parentNode) {
                preloader.parentNode.removeChild(preloader);
            }
        }, 700);
    };

    if (document.readyState === 'complete') {
        setTimeout(hide, 600);
    } else {
        window.addEventListener('load', () => setTimeout(hide, 600), { once: true });
        setTimeout(hide, 2200);
    }
}

/* ================================================
   ENQUIRY CTA (Google Form Link)
   ================================================ */
function initEnquiryCTA() {
    // Replace this with your live Google Form link.
    const formUrl = 'https://forms.gle/pFbVf3nUe9aiRQYaA';

    const enquiry = document.createElement('a');
    enquiry.className = 'enquiry-fab';
    enquiry.href = formUrl;
    enquiry.target = '_blank';
    enquiry.rel = 'noopener';
    enquiry.setAttribute('aria-label', 'Open enquiry form');
    enquiry.innerHTML = '<span class="enquiry-fab-icon">📝</span><span class="enquiry-fab-text">Enquiry</span>';

    enquiry.addEventListener('click', () => {
        const key = 'keshavi-contact-metrics';
        const today = new Date().toISOString().slice(0, 10);
        let metrics = {};

        try {
            metrics = JSON.parse(localStorage.getItem(key) || '{}');
        } catch (err) {
            metrics = {};
        }

        if (!metrics[today]) {
            metrics[today] = { whatsapp: 0, call: 0, enquiry: 0 };
        }

        if (typeof metrics[today].enquiry !== 'number') {
            metrics[today].enquiry = 0;
        }

        metrics[today].enquiry += 1;
        localStorage.setItem(key, JSON.stringify(metrics));
        trackEvent('enquiry', 'click');
    });

    document.body.appendChild(enquiry);
}

/* ================================================
   FLOATING QUICK-CONTACT CTA
   ================================================ */
function initQuickContactCTA() {
    const phone = '918779756160';
    const message = encodeURIComponent('Hello Keshavi Tutorial, I want details about admissions and fee structure.');
    const wrapper = document.createElement('div');
    wrapper.className = 'quick-contact';

    wrapper.innerHTML = `
        <a class="quick-contact-link whatsapp" data-channel="whatsapp" href="https://wa.me/${phone}?text=${message}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="currentColor" d="M12 2a10 10 0 0 0-8.69 14.95L2 22l5.2-1.28A10 10 0 1 0 12 2zm0 18a7.97 7.97 0 0 1-4.08-1.12l-.29-.17-3.09.76.82-3.01-.19-.31A8 8 0 1 1 12 20zm4.64-5.72c-.25-.13-1.48-.73-1.71-.81-.23-.08-.39-.13-.56.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.39.11-.52.11-.11.25-.28.38-.42.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.87-.88 2.13 0 1.26.91 2.47 1.04 2.64.13.17 1.8 2.69 4.36 3.77.61.26 1.08.41 1.45.53.61.19 1.16.16 1.6.1.49-.07 1.53-.6 1.74-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z"/>
            </svg>
        </a>
        <a class="quick-contact-link call" data-channel="call" href="tel:+${phone}" aria-label="Call us" title="Call">📞</a>
    `;

    document.body.appendChild(wrapper);

    wrapper.querySelectorAll('[data-channel]').forEach(link => {
        link.addEventListener('click', () => {
            trackContactEvent(link.getAttribute('data-channel'));
        });
    });
}

/* ================================================
   ADMISSIONS ASSISTANT WIDGET
   - One-tap parent guidance flow
   - Prefilled WhatsApp admissions message
   ================================================ */
function initAdmissionsAssistant() {
    if (document.querySelector('.admissions-assistant')) return;

    const phone = '918779756160';
    const wrapper = document.createElement('aside');
    wrapper.className = 'admissions-assistant';
    wrapper.setAttribute('aria-label', 'Admissions assistant');

    wrapper.innerHTML = `
        <button type="button" class="assistant-toggle" aria-expanded="false" aria-controls="assistantPanel">
            Find Right Batch
        </button>
        <div class="assistant-panel" id="assistantPanel" hidden>
            <button type="button" class="assistant-close" aria-label="Close admissions panel">×</button>
            <p class="assistant-label">Admissions Assistant</p>
            <h3>Get a Quick Batch Suggestion</h3>
            <p class="assistant-copy">Share basic details and message our admissions team instantly.</p>
            <label>
                Student Class
                <select class="assistant-field" id="assistantClass">
                    <option value="">Select class</option>
                    <option value="Junior KG - Class 4">Junior KG - Class 4</option>
                    <option value="Class 5 - Class 8">Class 5 - Class 8</option>
                    <option value="Class 9 - Class 10">Class 9 - Class 10</option>
                    <option value="Class 11 - 12 Commerce (With IT)">Class 11 - 12 Commerce (With IT)</option>
                    <option value="Class 11 - 12 Commerce (Without IT)">Class 11 - 12 Commerce (Without IT)</option>
                </select>
            </label>
            <label>
                Medium
                <select class="assistant-field" id="assistantMedium">
                    <option value="">Select medium</option>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Semi-English">Semi-English</option>
                </select>
            </label>
            <label>
                Parent Name (Optional)
                <input class="assistant-field" id="assistantParent" type="text" maxlength="60" placeholder="Enter parent name">
            </label>
            <div class="assistant-actions">
                <button type="button" class="btn-primary" id="assistantWhatsApp">WhatsApp Admissions</button>
                <a class="btn-secondary" id="assistantCall" href="tel:+${phone}">Call Admissions</a>
            </div>
        </div>
    `;

    document.body.appendChild(wrapper);

    const toggle = wrapper.querySelector('.assistant-toggle');
    const panel = wrapper.querySelector('#assistantPanel');
    const classField = wrapper.querySelector('#assistantClass');
    const mediumField = wrapper.querySelector('#assistantMedium');
    const parentField = wrapper.querySelector('#assistantParent');
    const waBtn = wrapper.querySelector('#assistantWhatsApp');
    const callBtn = wrapper.querySelector('#assistantCall');
    const closeBtn = wrapper.querySelector('.assistant-close');

    const setOpen = (nextOpen) => {
        panel.hidden = !nextOpen;
        toggle.setAttribute('aria-expanded', String(nextOpen));
        wrapper.classList.toggle('is-open', nextOpen);
    };

    toggle.addEventListener('click', () => {
        const willOpen = panel.hidden;
        setOpen(willOpen);
        trackEvent('admissions-assistant', willOpen ? 'open' : 'close');
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            setOpen(false);
            trackEvent('admissions-assistant', 'close');
        });
    }

    waBtn.addEventListener('click', () => {
        const studentClass = (classField.value || 'Not selected').trim();
        const medium = (mediumField.value || 'Not selected').trim();
        const parent = (parentField.value || 'Parent').trim() || 'Parent';

        const text = encodeURIComponent(
            `Hello Keshavi Tutorial, this is ${parent}.\nI need admissions guidance.\nStudent class: ${studentClass}.\nPreferred medium: ${medium}.\nPlease suggest the best batch and timings.`
        );

        window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
        trackEvent('admissions-assistant', 'whatsapp-submit');
    });

    if (callBtn) {
        callBtn.addEventListener('click', () => {
            trackEvent('admissions-assistant', 'call-submit');
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) {
            setOpen(false);
            trackEvent('admissions-assistant', 'escape-close');
        }
    });
}

function trackContactEvent(channel) {
    const key = 'keshavi-contact-metrics';
    const today = new Date().toISOString().slice(0, 10);

    let metrics = {};
    try {
        metrics = JSON.parse(localStorage.getItem(key) || '{}');
    } catch (err) {
        metrics = {};
    }

    if (!metrics[today]) {
        metrics[today] = { whatsapp: 0, call: 0, enquiry: 0 };
    }

    if (channel === 'whatsapp' || channel === 'call') {
        metrics[today][channel] += 1;
    }

    localStorage.setItem(key, JSON.stringify(metrics));
    trackEvent(channel, 'click');
}

/* ================================================
   1. DARK / LIGHT THEME SYSTEM
   - Defaults to system preference
   - Persists choice in localStorage
   ================================================ */
function initThemeSystem() {
    const root = document.documentElement;
    const desktopBtn = document.getElementById('themeToggleDesktop');
    const mobileBtn = document.getElementById('themeToggleMobile');
    const STORAGE_KEY = 'keshavi-theme';
    const lightSchemeQuery = window.matchMedia('(prefers-color-scheme: light)');

    // Determine initial theme
    const stored = localStorage.getItem(STORAGE_KEY);
    let theme;

    if (stored) {
        theme = stored;
    } else {
        // System preference
        theme = lightSchemeQuery.matches ? 'light' : 'dark';
    }

    applyTheme(theme, false);

    // Listen for system preference changes (Safari < 14 uses addListener).
    const handleSchemeChange = (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? 'light' : 'dark', true);
        }
    };

    if (typeof lightSchemeQuery.addEventListener === 'function') {
        lightSchemeQuery.addEventListener('change', handleSchemeChange);
    } else if (typeof lightSchemeQuery.addListener === 'function') {
        lightSchemeQuery.addListener(handleSchemeChange);
    }

    function toggle() {
        const current = root.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next, true);
    }

    function applyTheme(mode, animate) {
        if (animate) {
            root.classList.add('theme-transition');
            setTimeout(() => root.classList.remove('theme-transition'), 500);
        }
        root.setAttribute('data-theme', mode);
    }

    if (desktopBtn) desktopBtn.addEventListener('click', toggle);
    if (mobileBtn) mobileBtn.addEventListener('click', toggle);
}

/* ================================================
   2. 3D SCROLL REVEAL ENGINE
   - IntersectionObserver-based
   - Adds .revealed class when elements enter viewport
   - Elements scroll out and back in with 3D transforms
   ================================================ */
function init3DScrollReveal() {
    const elements = document.querySelectorAll('.reveal-3d');

    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('revealed'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            } else {
                // Only re-hide if element is below viewport (scrolling down towards it again)
                const rect = entry.boundingClientRect;
                if (rect.top > 0) {
                    entry.target.classList.remove('revealed');
                }
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

/* ================================================
   4. NAVBAR SHRINK ON SCROLL
   ================================================ */
function initNavbarShrink() {
    const nav = document.getElementById('navDesktop');
    if (!nav) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 80) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/* ================================================
   5. STATS COUNTER ANIMATION
   - Counts up when visible
   ================================================ */
function initStatsCounter() {
    const counters = document.querySelectorAll('[data-count]');

    if (!counters.length) return;

    // Keep timeline-based counters accurate year-over-year.
    const currentYear = new Date().getFullYear();
    counters.forEach((counter) => {
        const startYearRaw = counter.getAttribute('data-start-year');
        if (!startYearRaw) return;

        const startYear = parseInt(startYearRaw, 10);
        if (!Number.isFinite(startYear)) return;

        const computedYears = Math.max(1, currentYear - startYear);
        counter.setAttribute('data-count', String(computedYears));
    });

    let animated = false;

    if (!('IntersectionObserver' in window)) {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            animateCounter(counter, Number.isFinite(target) ? target : 0);
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-count'), 10);
                    animateCounter(counter, target);
                });
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = current.toLocaleString() + (target >= 100 ? '+' : '+');

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString() + '+';
        }
    }

    requestAnimationFrame(update);
}

/* ================================================
   7. 3D TILT CARDS (Mouse follow)
   - Subtle 3D perspective tilt on hover
   ================================================ */
function initTiltCards() {
    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.01)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
    });
}

/* ================================================
   8. SMOOTH SCROLL FOR ANCHOR LINKS
   ================================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ================================================
   9. SCROLL PROGRESS BAR
   ================================================ */
function initScrollProgress() {
    const progress = document.getElementById('scrollProgress');
    if (!progress) return;

    const onScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progress.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* ================================================
   10. HERO TYPING ACCENT
   ================================================ */
function initTypingAnimation() {
    const target = document.getElementById('typingTarget');
    if (!target) return;

    const word = 'Redefined.';
    target.textContent = '';

    let i = 0;
    const type = () => {
        if (i <= word.length) {
            target.textContent = word.slice(0, i);
            i += 1;
            setTimeout(type, 90);
        }
    };

    type();
}

/* ================================================
   MOUSE-FOLLOW BACKGROUND SPOTLIGHT
   ================================================ */
function initMouseBgAnimation() {
    const spotlight = document.querySelector('.mouse-bg-spotlight');
    if (!spotlight) return;

    let rafId = null;
    let targetX = '50%';
    let targetY = '35%';

    const applyPosition = () => {
        spotlight.style.setProperty('--mouse-x', targetX);
        spotlight.style.setProperty('--mouse-y', targetY);
        rafId = null;
    };

    const onMove = (event) => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;

        targetX = `${x.toFixed(2)}%`;
        targetY = `${y.toFixed(2)}%`;

        if (rafId === null) {
            rafId = window.requestAnimationFrame(applyPosition);
        }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', () => {
        targetX = '50%';
        targetY = '35%';
        if (rafId === null) {
            rafId = window.requestAnimationFrame(applyPosition);
        }
    }, { passive: true });

    applyPosition();
}

/* ================================================
   11. FOLDER-STYLE GALLERY BROWSER
   - Click folder -> subfolder -> image thumbnails
   - Leaf folders read images from JSON manifests
   ================================================ */
async function initGalleryFolderBrowser() {
    const galleryView = document.getElementById('galleryView');
    const breadcrumb = document.getElementById('breadcrumb');
    const collectionsEl = document.getElementById('galleryCollections');
    const backBtn = document.getElementById('galleryBackBtn');
    const homeBtn = document.getElementById('galleryHomeBtn');
    const nodeInfo = document.getElementById('galleryNodeInfo');
    if (!galleryView || !breadcrumb) return;

    const root = {
        name: 'Gallery',
        icon: '🏠',
        type: 'folder',
        children: [
            {
                name: 'Classrooms',
                icon: '🏫',
                type: 'folder',
                preview: '../images/classroom/poisar/image1.jpeg',
                children: [
                    {
                        name: 'Poisar',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/classroom/poisar/image1.jpeg',
                        images: [
                            '../images/classroom/poisar/image1.jpeg',
                            '../images/classroom/poisar/image2.jpeg',
                            '../images/classroom/poisar/image3.jpeg',
                            '../images/classroom/poisar/image4.jpeg',
                            '../images/classroom/poisar/image5.jpeg',
                            '../images/classroom/poisar/image6.jpeg'
                        ]
                    },
                    {
                        name: 'Thakur Village',
                        icon: '📂',
                        type: 'leaf-inline',
                        images: [
                            '../images/classroom/thakur-village/image1.jpeg',
                            '../images/classroom/thakur-village/image2.jpeg'
                        ]
                    },
                    {
                        name: 'Andheri',
                        icon: '📂',
                        type: 'leaf-inline',
                        comingSoon: true,
                        images: [
                        ]
                    }
                ]
            },
            {
                name: 'Students',
                icon: '🎓',
                type: 'folder',
                preview: '../images/students/class10/image1.jpeg',
                children: [
                    {
                        name: 'Class 10',
                        icon: '📂',
                        type: 'leaf-inline',
                        images: [
                            '../images/students/class10/image1.jpeg',
                            '../images/students/class10/image2.jpeg',
                            '../images/students/class10/image3.jpeg',
                            '../images/students/class10/image4.jpeg',
                            '../images/students/class10/image5.jpeg',
                            '../images/students/class10/image6.jpeg',
                            '../images/students/class10/image7.jpeg'
                        ]
                    },
                    {
                        name: 'Class 12',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/students/class12/image1.jpeg',
                        images: [
                            '../images/students/class12/image1.jpeg',
                            '../images/students/class12/image2.jpeg',
                            '../images/students/class12/image3.jpeg'
                        ]
                    },
                    {
                        name: 'Others',
                        icon: '📂',
                        type: 'leaf-inline',
                        images: [
                            '../images/students/others/image1.jpeg',
                            '../images/students/others/image2.jpeg',
                            '../images/students/others/image3.jpeg',
                            '../images/students/others/image4.jpeg',
                            '../images/students/others/image5.jpeg'
                        ]
                    }
                ]
            },
            {
                name: 'Events',
                icon: '🎉',
                type: 'folder',
                preview: '../images/events/drawingcomp1/image1.jpeg',
                children: [
                    {
                        name: 'Drawing Competition 1',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/events/drawingcomp1/image1.jpeg',
                        images: [
                            '../images/events/drawingcomp1/image1.jpeg',
                            '../images/events/drawingcomp1/image2.jpeg',
                            '../images/events/drawingcomp1/image3.jpeg',
                            '../images/events/drawingcomp1/image4.jpeg',
                            '../images/events/drawingcomp1/image5.jpeg',
                            '../images/events/drawingcomp1/image6.jpeg',
                            '../images/events/drawingcomp1/image7.jpeg',
                            '../images/events/drawingcomp1/image8.jpeg',
                            '../images/events/drawingcomp1/image9.jpeg',
                            '../images/events/drawingcomp1/image10.jpeg',
                            '../images/events/drawingcomp1/image11.jpeg',
                            '../images/events/drawingcomp1/image12.jpeg'
                        ]
                    },
                    {
                        name: 'Drawing Competition 2',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/events/drawingcomp2/image1.jpeg',
                        images: [
                            '../images/events/drawingcomp2/image1.jpeg',
                            '../images/events/drawingcomp2/image2.jpeg',
                            '../images/events/drawingcomp2/image3.jpeg',
                            '../images/events/drawingcomp2/image4.jpeg'
                        ]
                    },
                    {
                        name: 'Farewell 2026',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/events/farewell2026/image1.jpeg',
                        images: [
                            '../images/events/farewell2026/image1.jpeg',
                            '../images/events/farewell2026/image2.jpeg',
                            '../images/events/farewell2026/image3.jpeg',
                            '../images/events/farewell2026/image4.jpeg',
                            '../images/events/farewell2026/image5.jpeg',
                            '../images/events/farewell2026/image6.jpeg'
                        ]
                    },
                    {
                        name: 'Food Festival',
                        icon: '📂',
                        type: 'leaf-inline',
                        preview: '../images/events/foodfestival/image1.jpeg',
                        images: [
                            '../images/events/foodfestival/image1.jpeg',
                            '../images/events/foodfestival/image2.jpeg',
                            '../images/events/foodfestival/image3.jpeg',
                            '../images/events/foodfestival/image4.jpeg'
                        ]
                    }
                ]
            }
        ]
    };

    let currentPath = [root];
    let currentImages = [];
    let currentIndex = -1;
    let touchStartX = 0;

    async function getLeafImages(node) {
        if (node.type === 'leaf-inline') return node.images || [];
        return [];
    }

    async function getFolderPreview(node) {
        if (!node) return '';

        if (node.type === 'leaf-inline' || node.type === 'leaf') {
            const images = await getLeafImages(node);
            return images[0] || '';
        }

        if (node.type === 'folder' && Array.isArray(node.children)) {
            for (const child of node.children) {
                const preview = await getFolderPreview(child);
                if (preview) return preview;
            }
        }

        return '';
    }

    async function getNodeImageCount(node) {
        if (!node) return 0;

        if (node.type === 'leaf-inline' || node.type === 'leaf') {
            const images = await getLeafImages(node);
            return images.length;
        }

        if (node.type === 'folder' && Array.isArray(node.children)) {
            let total = 0;
            for (const child of node.children) {
                total += await getNodeImageCount(child);
            }
            return total;
        }

        return 0;
    }

    function renderBreadcrumb() {
        const visiblePath = currentPath.slice(1);
        const crumbParts = [];
        const hasVisiblePath = visiblePath.length > 0;

        if (hasVisiblePath) {
            crumbParts.push('<button class="gx-crumb-btn" data-crumb="0">Collections</button>');
            crumbParts.push('<span class="crumb-sep">›</span>');
        } else {
            crumbParts.push('<span class="gx-crumb-current">Collections</span>');
        }

        visiblePath.forEach((node, idx) => {
            const isLast = idx === visiblePath.length - 1;
            const actualIndex = idx + 1;
            const label = `${node.icon || '📁'} ${node.name}`;

            if (isLast) {
                crumbParts.push(`<span class="gx-crumb-current">${label}</span>`);
            } else {
                crumbParts.push(`<button class="gx-crumb-btn" data-crumb="${actualIndex}">${label}</button>`);
                crumbParts.push('<span class="crumb-sep">›</span>');
            }
        });

        breadcrumb.innerHTML = crumbParts.join('');

        breadcrumb.querySelectorAll('[data-crumb]').forEach(btn => {
            btn.addEventListener('click', () => {
                const i = Number(btn.getAttribute('data-crumb'));
                currentPath = currentPath.slice(0, i + 1);
                render();
            });
        });
    }

    function renderExplorerTools(summaryText) {
        if (homeBtn) {
            homeBtn.disabled = currentPath.length <= 1;
        }
        if (backBtn) {
            backBtn.disabled = currentPath.length <= 1;
        }
        if (nodeInfo) {
            nodeInfo.textContent = summaryText || 'Ready';
        }
    }

    function renderCollections() {
        if (!collectionsEl) return;
        const activeRoot = currentPath[1] ? currentPath[1].name : '';
        collectionsEl.innerHTML = (root.children || [])
            .map((folder) => {
                const isActive = activeRoot === folder.name;
                return `<button class="gx-chip ${isActive ? 'active' : ''}" data-collection="${folder.name}">${folder.name}</button>`;
            })
            .join('');

        collectionsEl.querySelectorAll('[data-collection]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const name = btn.getAttribute('data-collection');
                const next = root.children.find((item) => item.name === name);
                if (!next) return;
                currentPath = [root, next];
                render();
            });
        });
    }

    async function render() {
        const current = currentPath[currentPath.length - 1];
        renderBreadcrumb();
        renderCollections();

        if (current.type === 'leaf' || current.type === 'leaf-inline') {
            const images = await getLeafImages(current);
            currentImages = images;
            galleryView.innerHTML = images.length
                ? images.map((src, idx) => `
                    <div class="gallery-thumb reveal-3d" data-index="${idx}" data-image="${src}">
                        <img src="${src}" alt="Gallery image" loading="lazy" decoding="async">
                    </div>`).join('')
                : `<div class="glass-card" style="padding:1rem;">No images found in this folder.</div>`;

            galleryView.querySelectorAll('[data-image]').forEach(el => {
                el.addEventListener('click', () => {
                    const idx = Number(el.getAttribute('data-index'));
                    openLightboxByIndex(idx);
                });
            });

            renderExplorerTools(`${images.length} ${images.length === 1 ? 'image' : 'images'} in ${current.name}`);
        } else {
            currentImages = [];
            currentIndex = -1;
            const folders = current.children || [];
            const folderCardsRaw = await Promise.all(
                folders.map(async (folder) => {
                    const imageCount = await getNodeImageCount(folder);
                    if (!imageCount && !folder.comingSoon) {
                        return '';
                    }
                    const preview = folder.preview || await getFolderPreview(folder);
                    const comingSoonLabel = folder.comingSoon
                        ? '<div class="gx-folder-soon">Images coming soon</div>'
                        : '';
                    return `
                <div class="gx-folder-card reveal-3d" data-folder="${folder.name}">
                    <div class="gx-folder-cover">
                        ${preview
                            ? `<img src="${preview}" alt="${folder.name} preview" loading="lazy" decoding="async">`
                            : `<div class="gx-folder-cover-empty">${folder.name}</div>`}
                    </div>
                    <div class="gx-folder-title">${folder.name}</div>
                    ${comingSoonLabel}
                </div>`;
                })
            );

            const folderCards = folderCardsRaw.filter(Boolean);

            galleryView.innerHTML = folderCards.join('');

            renderExplorerTools(`${folderCards.length} ${folderCards.length === 1 ? 'folder' : 'folders'} in ${current.name === 'Gallery' ? 'Collections' : current.name}`);

            galleryView.querySelectorAll('[data-folder]').forEach(el => {
                el.addEventListener('click', () => {
                    const name = el.getAttribute('data-folder');
                    const next = folders.find(item => item.name === name);
                    if (!next) return;
                    currentPath.push(next);
                    render();
                });
            });
        }

        galleryView.querySelectorAll('.reveal-3d').forEach((node, idx) => {
            setTimeout(() => node.classList.add('revealed'), idx * 40);
        });
    }

    function openLightboxByIndex(index) {
        if (!currentImages.length) return;
        currentIndex = Math.max(0, Math.min(currentImages.length - 1, index));
        openLightbox(currentImages[currentIndex]);
    }

    function openLightbox(src) {
        const lb = document.getElementById('lightbox');
        const img = document.getElementById('lightboxImg');
        if (!lb || !img) return;
        img.src = src;
        lb.classList.add('active');
    }

    function showNext() {
        if (!currentImages.length) return;
        currentIndex = (currentIndex + 1) % currentImages.length;
        openLightbox(currentImages[currentIndex]);
    }

    function showPrev() {
        if (!currentImages.length) return;
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        openLightbox(currentImages[currentIndex]);
    }

    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const lb = document.getElementById('lightbox');

    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            currentPath = [root];
            render();
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            if (currentPath.length <= 1) return;
            currentPath = currentPath.slice(0, -1);
            render();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => lb && lb.classList.remove('active'));
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', showPrev);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', showNext);
    }

    if (lb) {
        lb.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                e.currentTarget.classList.remove('active');
            }
        });

        lb.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        lb.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const delta = endX - touchStartX;
            if (Math.abs(delta) < 40) return;
            if (delta < 0) showNext();
            if (delta > 0) showPrev();
        }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
        const active = lb && lb.classList.contains('active');
        if (!active) return;
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'Escape') lb.classList.remove('active');
    });

    render();
}

/* ====================================================                   === NEW FEATURES: 19 UPGRADES ===
   ==================================================== */

/* 12. GOOGLE ANALYTICS */
function initGoogleAnalytics() {
    if (isDoNotTrackEnabled()) {
        return;
    }

    // GA tracking: stores pageview and events in localStorage for analysis
    const today = new Date().toISOString().slice(0, 10);
    const analytics = loadAnalyticsStore();
    pruneOldAnalyticsBuckets(analytics);

    if (!analytics[today]) {
        analytics[today] = { pageviews: 0, events: {} };
    }

    analytics[today].pageviews = (analytics[today].pageviews || 0) + 1;
    persistAnalyticsStore(analytics);

    const gaMeta = document.querySelector('meta[name="ga-measurement-id"]');
    const gaId = gaMeta ? gaMeta.getAttribute('content').trim() : '';
    const validGaId = /^G-[A-Z0-9]+$/.test(gaId);

    // Bootstrap GA only when a real measurement ID is provided in page metadata.
    if (validGaId && typeof window.gtag !== 'function') {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function(){ window.dataLayer.push(arguments); };
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(gaScript);

        window.gtag('js', new Date());
        window.gtag('config', gaId);
    }

    // Pageview is already tracked by gtag('config') in each page.
}

function trackEvent(action, label) {
    if (isDoNotTrackEnabled()) {
        return;
    }

    const safeAction = String(action || 'unknown');
    const safeLabel = String(label || '');
    const dedupeKey = `${safeAction}::${safeLabel}`;
    const now = Date.now();
    const previous = recentEventTimestamps.get(dedupeKey) || 0;

    // Prevent accidental rapid-fire duplicate event tracking on repeated taps.
    if (now - previous < EVENT_DEDUPE_WINDOW_MS) {
        return;
    }

    recentEventTimestamps.set(dedupeKey, now);

    if (recentEventTimestamps.size > 200) {
        for (const [key, timestamp] of recentEventTimestamps.entries()) {
            if (now - timestamp > EVENT_DEDUPE_TTL_MS) {
                recentEventTimestamps.delete(key);
            }
        }
    }

    const today = new Date().toISOString().slice(0, 10);
    const analytics = loadAnalyticsStore();
    pruneOldAnalyticsBuckets(analytics);

    if (!analytics[today]) {
        analytics[today] = { pageviews: 0, events: {} };
    }

    if (!analytics[today].events[safeAction]) {
        analytics[today].events[safeAction] = 0;
    }

    analytics[today].events[safeAction]++;
    persistAnalyticsStore(analytics);

    if (typeof window.gtag === 'function') {
        window.gtag('event', safeAction, {
            event_category: 'engagement',
            event_label: safeLabel
        });
    }
}

function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('../service-worker.js', {
            updateViaCache: 'none'
        }).catch((error) => {
            console.warn('Service worker registration failed:', error);
        });
    }, { once: true });
}

/* 12.5 BACK TO TOP BUTTON */
function initBackToTopControl() {
    if (document.getElementById('backToTop')) return;

    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.className = 'back-to-top';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Back to top');
    btn.textContent = '↑';

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        trackEvent('back-to-top', 'click');
    });

    document.body.appendChild(btn);

    const toggle = () => {
        const shouldShow = window.scrollY > 500;
        btn.classList.toggle('visible', shouldShow);
    };

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
}

/* 13. LAZY LOADING IMAGES */
function initLazyLoadingImages() {
    const allImages = document.querySelectorAll('img');
    allImages.forEach((img) => {
        const isCriticalBrandImage = img.closest('.nav-logo, .mobile-logo, .footer-logo') || img.closest('header');

        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', isCriticalBrandImage ? 'eager' : 'lazy');
        }
        if (!img.hasAttribute('decoding')) {
            img.setAttribute('decoding', 'async');
        }
        if (!img.hasAttribute('fetchpriority') && isCriticalBrandImage) {
            img.setAttribute('fetchpriority', 'high');
        }
    });

    document.querySelectorAll('iframe').forEach((frame) => {
        if (!frame.hasAttribute('loading')) {
            frame.setAttribute('loading', 'lazy');
        }
    });

    if (!('IntersectionObserver' in window)) return;

    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

/* 14. FAQ ACCORDION */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item, index) => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');
        
        if (!trigger || !content) return;

        const contentId = `faq-content-${index + 1}`;
        const triggerId = `faq-trigger-${index + 1}`;
        trigger.id = triggerId;
        trigger.setAttribute('aria-expanded', 'false');
        trigger.setAttribute('aria-controls', contentId);
        content.id = contentId;
        content.setAttribute('role', 'region');
        content.setAttribute('aria-labelledby', triggerId);

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQs
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherContent = otherItem.querySelector('.faq-content');
                    const otherTrigger = otherItem.querySelector('.faq-trigger');
                    if (otherContent) {
                        otherContent.style.maxHeight = '0px';
                    }
                    if (otherTrigger) {
                        otherTrigger.setAttribute('aria-expanded', 'false');
                    }
                }
            });

            // Toggle current
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = '0px';
                trigger.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                trigger.setAttribute('aria-expanded', 'true');
            }

            trackEvent('faq', 'toggle');
        });
    });
}

/* 15. PRICING CALCULATOR */
/* 16. COURSE COMPARISON TABLE */
function initCourseComparison() {
    const comparisonBox = document.getElementById('courseComparison');
    if (!comparisonBox) return;

    const checkboxes = comparisonBox.querySelectorAll('input[type="checkbox"]');
    const comparisonResult = comparisonBox.querySelector('.comparison-result');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const selected = Array.from(checkboxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            if (selected.length === 0) {
                if (comparisonResult) {
                    comparisonResult.innerHTML = '<p>Select courses to compare</p>';
                }
                return;
            }

            // Build comparison table
            const courseData = {
                'jkg-4': {
                    name: 'Junior KG - Class 4',
                    schedule: 'Full Academic Year',
                    boardFocus: 'Foundation (All Boards)',
                    mediums: 'English, Hindi, Semi-English',
                    track: 'Early Learning Foundation'
                },
                '5-8': {
                    name: 'Class 5 - Class 8',
                    schedule: 'Full Academic Year',
                    boardFocus: 'State Board + CBSE + ICSE',
                    mediums: 'English, Hindi, Semi-English',
                    track: 'Middle School Strong Base'
                },
                '9-10': {
                    name: 'Class 9 - Class 10',
                    schedule: 'June-March Cycle',
                    boardFocus: 'Maharashtra SSC Major Focus',
                    mediums: 'English, Hindi, Semi-English',
                    track: 'Board Exam Intensive'
                },
                '11-12-it': {
                    name: '11-12 Commerce (With IT)',
                    schedule: '2-Year Structured Path',
                    boardFocus: 'Maharashtra HSC Major Focus',
                    mediums: 'English, Hindi, Semi-English',
                    track: 'Commerce + IT'
                },
                '11-12-core': {
                    name: '11-12 Commerce (Without IT)',
                    schedule: '2-Year Structured Path',
                    boardFocus: 'Maharashtra HSC Major Focus',
                    mediums: 'English, Hindi, Semi-English',
                    track: 'Core Commerce'
                }
            };

            let html = '<table class="comparison-table"><tr><th>Feature</th>';
            selected.forEach(courseId => {
                html += `<th>${courseData[courseId]?.name || courseId}</th>`;
            });
            html += '</tr>';

            html += '<tr><td>Schedule</td>';
            selected.forEach(courseId => {
                html += `<td>${courseData[courseId]?.schedule || '-'}</td>`;
            });
            html += '</tr>';

            html += '<tr><td>Board Focus</td>';
            selected.forEach(courseId => {
                html += `<td>${courseData[courseId]?.boardFocus || '-'}</td>`;
            });
            html += '</tr>';

            html += '<tr><td>Mediums</td>';
            selected.forEach(courseId => {
                html += `<td>${courseData[courseId]?.mediums || '-'}</td>`;
            });
            html += '</tr>';

            html += '<tr><td>Program Track</td>';
            selected.forEach(courseId => {
                html += `<td>${courseData[courseId]?.track || '-'}</td>`;
            });
            html += '</tr></table>';

            if (comparisonResult) {
                comparisonResult.innerHTML = html;
            }

            trackEvent('course-comparison', 'compare');
        });
    });
}

/* 17. EXIT INTENT MODAL */
function initExitIntentModal() {
    let shown = false;
    let activeOverlay = null;

    document.addEventListener('mouseout', (e) => {
        if (shown) return;
        if (e.clientY > 10) return; // Only trigger near top
        
        shown = true;
        showExitModal();
    });

    function showExitModal() {
        const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const modalHtml = `
            <div class="exit-modal-overlay" id="exitModal" role="dialog" aria-modal="true" aria-labelledby="exitModalTitle" aria-describedby="exitModalDesc">
                <div class="exit-modal-content glass-card" tabindex="-1">
                    <button class="exit-modal-close" aria-label="Close">✕</button>
                    <h2 id="exitModalTitle">Wait! Special Offer Inside!</h2>
                    <p id="exitModalDesc">Join 1000+ successful students. Get <strong>10% OFF</strong> on your first month.</p>
                    <p style="font-size: 0.9em; opacity: 0.8;">Use code: <strong>KESHAVI10</strong></p>
                    <button class="exit-modal-btn primary js-exit-explore">Explore Courses</button>
                    <button class="exit-modal-btn secondary js-exit-dismiss">No, thanks</button>
                </div>
            </div>
        `;

        const modal = document.createElement('div');
        modal.innerHTML = modalHtml;
        activeOverlay = modal.firstElementChild;
        document.body.appendChild(activeOverlay);

        const overlay = activeOverlay;
        const panel = overlay.querySelector('.exit-modal-content');
        const closeBtn = overlay.querySelector('.exit-modal-close');
        const dismissBtn = overlay.querySelector('.js-exit-dismiss');
        const exploreBtn = overlay.querySelector('.js-exit-explore');

        const closeModal = (label) => {
            if (!overlay.isConnected) return;
            overlay.remove();
            activeOverlay = null;
            if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
                previouslyFocused.focus();
            }
            trackEvent('exit-modal', label);
        };

        const onOverlayKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeModal('close');
            }
        };

        overlay.addEventListener('keydown', onOverlayKeyDown);
        if (panel) {
            panel.focus();
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                closeModal('close');
            });
        }

        if (dismissBtn) {
            dismissBtn.addEventListener('click', () => {
                closeModal('dismiss');
            });
        }

        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => {
                trackEvent('exit-modal', 'explore-courses');
                window.location.href = 'courses.html';
            });
        }

        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    closeModal('close');
                }
            });
        }

        trackEvent('exit-modal', 'shown');
    }
}

/* 22. REFERRAL TRACKING */
function initReferralTracking() {
    const urlParams = new URLSearchParams(window.location.search);
    const referralCode = urlParams.get('ref');

    if (referralCode) {
        let referrals = JSON.parse(localStorage.getItem('keshavi-referrals') || '{}');
        const today = new Date().toISOString().slice(0, 10);

        if (!referrals[referralCode]) {
            referrals[referralCode] = { clicks: 0, signups: 0, lastClick: null };
        }

        referrals[referralCode].clicks++;
        referrals[referralCode].lastClick = today;

        localStorage.setItem('keshavi-referrals', JSON.stringify(referrals));

        // Display referral badge
        const badge = document.createElement('div');
        const badgeCode = document.createElement('strong');
        badge.className = 'referral-badge';
        badge.append('You were referred via code: ');
        badgeCode.textContent = referralCode;
        badge.appendChild(badgeCode);
        document.body.appendChild(badge);

        trackEvent('referral', referralCode);
    }
}

/* 23. PWA INSTALLATION PROMPT */
function initPWAPrompt() {
    let deferredPrompt;
    const dismissKey = 'keshavi-pwa-dismiss-until';
    const installedKey = 'keshavi-pwa-installed';
    let fallbackTimer = null;

    const displayModeStandalone = typeof window.matchMedia === 'function'
        ? window.matchMedia('(display-mode: standalone)').matches
        : false;
    const isStandalone = displayModeStandalone || window.navigator.standalone;
    if (isStandalone || localStorage.getItem(installedKey) === '1') {
        return;
    }

    const dismissUntil = Number(localStorage.getItem(dismissKey) || '0');
    if (dismissUntil && Date.now() < dismissUntil) {
        return;
    }

    const removePrompt = () => {
        const existing = document.querySelector('.pwa-prompt');
        if (existing) {
            existing.remove();
        }
    };

    const showFallbackPrompt = () => {
        if (deferredPrompt || document.querySelector('.pwa-prompt')) {
            return;
        }

        removePrompt();

        const userAgent = navigator.userAgent || '';
        const isIOS = /iPhone|iPad|iPod/i.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const isMacSafari = /Macintosh/i.test(userAgent) && /Safari/i.test(userAgent) && !/Chrome|Chromium|Edg|OPR/i.test(userAgent);
        const fallbackText = isIOS
            ? 'On iPhone or iPad, open the Share menu and tap Add to Home Screen.'
            : isMacSafari
                ? 'On Safari for macOS, open File and choose Add to Dock.'
                : 'Open the browser menu and choose Install app or Add to home screen.';

        const promptBox = document.createElement('div');
        promptBox.className = 'pwa-prompt glass-card';
        promptBox.innerHTML = `
            <div class="pwa-prompt-head">
                <div class="pwa-prompt-icon" aria-hidden="true">📲</div>
                <div class="pwa-prompt-copy-wrap">
                    <span class="pwa-prompt-kicker">Install App</span>
                    <strong>Keshavi Tutorial</strong>
                    <span>${fallbackText}</span>
                </div>
            </div>
            <div class="pwa-prompt-actions">
                <button class="btn-primary js-pwa-install-fallback">Install App</button>
                <button class="btn-secondary js-pwa-dismiss">Later</button>
            </div>
        `;

        document.body.appendChild(promptBox);

        const installFallbackBtn = promptBox.querySelector('.js-pwa-install-fallback');
        const dismissBtn = promptBox.querySelector('.js-pwa-dismiss');

        installFallbackBtn.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                deferredPrompt = null;
                trackEvent('pwa', outcome === 'accepted' ? 'install' : 'dismiss');
                removePrompt();
                return;
            }

            // Fallback browsers must use manual install from browser/share menu.
            trackEvent('pwa', 'install-help');
        });

        dismissBtn.addEventListener('click', () => {
            localStorage.setItem(dismissKey, String(Date.now() + 3 * 24 * 60 * 60 * 1000));
            removePrompt();
            trackEvent('pwa', 'dismiss');
        });

        window.setTimeout(() => {
            if (document.body.contains(promptBox)) {
                removePrompt();
            }
        }, 30000);
    };

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;

        if (fallbackTimer) {
            window.clearTimeout(fallbackTimer);
            fallbackTimer = null;
        }

        removePrompt();

        const promptBox = document.createElement('div');
        promptBox.className = 'pwa-prompt glass-card';
        promptBox.innerHTML = `
            <div class="pwa-prompt-head">
                <div class="pwa-prompt-icon" aria-hidden="true">📲</div>
                <div class="pwa-prompt-copy-wrap">
                    <span class="pwa-prompt-kicker">Install App</span>
                    <strong>Keshavi Tutorial</strong>
                    <span>One tap launch from home screen.</span>
                </div>
            </div>
            <div class="pwa-prompt-actions">
                <button class="btn-primary js-pwa-install">Install now</button>
                <button class="btn-secondary js-pwa-dismiss">Later</button>
            </div>
        `;

        document.body.appendChild(promptBox);

        const installBtn = promptBox.querySelector('.js-pwa-install');
        const dismissBtn = promptBox.querySelector('.js-pwa-dismiss');

        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) {
                removePrompt();
                return;
            }
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            deferredPrompt = null;
            removePrompt();
            trackEvent('pwa', outcome === 'accepted' ? 'install' : 'dismiss');
        });

        dismissBtn.addEventListener('click', () => {
            // Keep dismissed for 3 days across all pages.
            localStorage.setItem(dismissKey, String(Date.now() + 3 * 24 * 60 * 60 * 1000));
            removePrompt();
            trackEvent('pwa', 'dismiss');
        });

        // Auto-hide if ignored, so it does not feel stuck.
        window.setTimeout(() => {
            if (document.body.contains(promptBox)) {
                removePrompt();
            }
        }, 30000);
    });

    window.addEventListener('load', () => {
        fallbackTimer = window.setTimeout(showFallbackPrompt, 3500);
    }, { once: true });

    window.addEventListener('appinstalled', () => {
        localStorage.setItem(installedKey, '1');
        removePrompt();
        trackEvent('pwa', 'installed');
    });
}

/* 24. GLOBAL CTA TRACKING (CALL / WHATSAPP / MAP / EXPLORE COURSES) */
function initGlobalCtaTracking() {
    const bindClickTracking = (selector, action, label) => {
        document.querySelectorAll(selector).forEach((node) => {
            if (node.dataset.gtagTracked === '1') return;
            node.dataset.gtagTracked = '1';
            node.addEventListener('click', () => {
                trackEvent(action, label);
            });
        });
    };

    // Call links everywhere except controls that already have dedicated tracking.
    bindClickTracking('a[href^="tel:"]:not(#assistantCall):not(.quick-contact-link)', 'call', 'cta-click');

    // WhatsApp links everywhere except controls that already have dedicated tracking.
    bindClickTracking('a[href*="wa.me/"]:not(.quick-contact-link)', 'whatsapp', 'cta-click');

    // Map open links from contact page and location links.
    bindClickTracking('a[href*="google.com/maps"], a[href*="maps.google.com"]', 'map', 'open');

    // Home page Explore Courses hero CTA.
    bindClickTracking('.hero-buttons a[href="courses.html"]', 'explore-courses', 'home-hero');
}
