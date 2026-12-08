const CATEGORIES = [
    { id: 'veicoli', file: 'veicoli.json', label: { it: 'VEICOLI', en: 'VEHICLES' }, image: 'img/veicoli.jpg' },
    { id: 'armi', file: 'armi.json', label: { it: 'ARMI', en: 'WEAPONS' }, image: 'img/armi.jpg' },
    { id: 'animali', file: 'animali.json', label: { it: 'ANIMALI', en: 'ANIMALS' }, image: 'img/animali.jpg' },
    { id: 'attrezzatura', file: 'attrezzatura.json', label: { it: 'ATTREZZATURA', en: 'EQUIPMENT' }, image: 'img/attrezzatura.jpg' },
    { id: 'collezioni', file: 'collezioni.json', label: { it: 'COLLEZIONI', en: 'COLLECTIBLES' }, image: 'img/collezioni.jpg' },
    { id: 'attivita', file: 'attivita.json', label: { it: 'ATTIVITÀ', en: 'ACTIVITIES' }, image: 'img/attivita.jpg' },
    { id: 'contatti', file: 'contatti.json', label: { it: 'CONTATTI', en: 'CONTACTS' }, image: 'img/contatti.jpg' },
    { id: 'bande', file: 'bande.json', label: { it: 'BANDE', en: 'GANGS' }, image: 'img/bande.jpg' },
    { id: 'rapine', file: 'rapine.json', label: { it: 'RAPINE', en: 'ROBBERIES' }, image: 'img/rapine.jpg' },
    { id: 'sfide', file: 'sfide.json', label: { it: 'SFIDE', en: 'CHALLENGES' }, image: 'img/sfide.jpg' },
    { id: 'riassunto', file: 'riassunto.json', label: { it: 'RIASSUNTO DELLA STORIA', en: 'STORY RECAP' }, image: 'img/riassunto.jpg' }
];

const DEFAULT_VEHICLE_IMAGE = 'img/veh_placeholder.jpg';
const ICON_ULTIMATE_EDITION = 'img/icon_ultimate_edition.png';
const ICON_VINTAGE_VICE_CITY = 'img/icon_vintage_vice_city.png';
const DEFAULT_GEAR_IMAGE = 'img/gear_placeholder.jpg';

const WORKSHOP_ICONS = {
    'tuner': 'img/icon_shop_tuner.jpg',
    'hot rod': 'img/icon_shop_hot_rod.jpg',
    'di lusso': 'img/icon_shop_di_lusso.jpg',
    'muscle': 'img/icon_shop_muscle.jpg',
    'fuoristrada': 'img/icon_shop_fuoristrada.jpg',
    'lowrider': 'img/icon_shop_lowrider.jpg'
};

const VEHICLE_STRUCTURE = {
    "Auto": [
        "Coupé",
        "Veicoli Muscle",
        "Veicoli Fuoristrada",
        "Pick-Up",
        "Berline",
        "Auto Sportive",
        "Supercar",
        "SUV",
        "Furgoni"
    ],
    "Motocicli, quad e bici": [
    ],
    "Imbarcazioni": [
    ],
    "Velivoli": [
    ],
    "Servizio": [
        "Camion",
        "Veicoli di servizio",
        "Veicoli d'Emergenza",
        "Veicoli Militari",
        "Veicoli Industriali",
        "Veicoli da Trasporto"
    ],
    "Speciali": [
        "Ultra-Lusso",
        "Da Gara su Strada",
        "Stock Car",
        "Moto da Gara",
        "Demolition Derby",
        "Mudder",
        "Donk",
        "Lowrider",
        "Hot Rod",
        "Pompanti e Muscolosi",
        "Rétro",
        "Fuoristrada",
        "Resi Famosi da Pistoni Ardenti",
        "Chopper",
        "Promozionali",
        "Scintillanti",
        "Girlypop",
        "Patriottici",
        "Stile da Palude",
        "Per Veri Leonidiani",
        "Belle Arti",
        "Forze dell'Ordine",
        "A Caccia di Visibilità",
        "Potenza nei Pedali",
        "Nostalgia"
    ]
};

const VEHICLE_TRANSLATIONS = {
    categories: {
        en: {
            "Auto": "Cars",
            "Motocicli, quad e bici": "Bikes",
            "Imbarcazioni": "Watercraft",
            "Velivoli": "Aircraft",
            "Servizio": "Service",
            "Speciali": "Standout"
        }
    },
    subcategories: {
        en: {
            "Coupé": "Coupes",
            "Veicoli Muscle": "Muscle Cars",
            "Veicoli Fuoristrada": "Off-Road Vehicles",
            "Pick-Up": "Pickups",
            "Berline": "Sedans",
            "Auto Sportive": "Sports Cars",
            "Supercar": "Supercars",
            "SUV": "SUVs",
            "Furgoni": "VANs",
            "Camion": "Trucks",
            "Veicoli di servizio": "Utility Vehicles",
            "Veicoli d'Emergenza": "Emergency Vehicles",
            "Veicoli Militari": "Military Vehicles",
            "Veicoli Industriali": "Industrial Vehicles",
            "Veicoli da Trasporto": "Transport Vehicles",
            "Ultra-Lusso": "Ultra-Luxe",
            "Da Gara su Strada": "Street Racer",
            "Stock Car": "Stock Car",
            "Moto da Gara": "Race Bikes",
            "Demolition Derby": "Demolition Derby",
            "Mudder": "Mudder",
            "Donk": "Donks",
            "Lowrider": "Lowriders",
            "Hot Rod": "Hot Rods",
            "Pompanti e Muscolosi": "Ripped & Shredded",
            "Rétro": "Retro",
            "Fuoristrada": "All-Terrain",
            "Resi Famosi da Pistoni Ardenti": "Driveshaft Famous",
            "Chopper": "Chopper",
            "Promozionali": "Topper",
            "Scintillanti": "Blinged Up",
            "Girlypop": "Girlypop",
            "Patriottici": "Patriot",
            "Stile da Palude": "Swamp Style",
            "Per Veri Leonidiani": "Leonida Man",
            "Belle Arti": "Fine Art",
            "Forze dell'Ordine": "Law & Order",
            "A Caccia di Visibilità": "Clout Chaser",
            "Potenza nei Pedali": "Pedal Power",
            "Nostalgia": "Throwback"
        }
    }
};

const VEHICLE_SUBCATEGORY_INFO = {
    "Coupé": {
        image: "img/auto_coupe.jpg",
        description: {
            it: "Auto per passeggeri, agili e compatte.",
            en: "Compact, nimble passenger cars."
        }
    },
    "Veicoli Muscle": {
        image: "img/auto_muscle.jpg",
        description: {
            it: "Veicoli rumorosi, potenti e dallo stile aggressivo.",
            en: "Loud, powerful, aggressively styled cars."
        }
    },
    "Veicoli Fuoristrada": {
        image: "img/auto_fuoristrada.jpg",
        description: {
            it: "Veicoli spaziosi, utilizzati per trasportare passeggeri e piccoli carichi.",
            en: "Rugged vehicles designed to handle rough terrain."
        }
    },
    "Pick-Up": {
        image: "img/auto_pickup.jpg",
        description: {
            it: "Furgoni con un pianale posteriore per il trasporto merce.",
            en: "Trucks with a rear cargo bed for transporting goods."
        }
    },
    "Berline": {
        image: "img/auto_berline.jpg",
        description: {
            it: "Auto di medie dimensioni per passeggeri, con bagaglio standard.",
            en: "Midsize passenger cars with a standard trunk."
        }
    },
    "Auto Sportive": {
        image: "img/auto_sportive.jpg",
        description: {
            it: "Auto eleganti, ideate per offrire velocità, accelerazione e manovrabilità.",
            en: "Stylish cars built for speed, acceleration, and handling."
        }
    },
    "Supercar": {
        image: "img/auto_supercar.jpg",
        description: {
            it: "Auto sportive di lusso, dalla velocità e dall'accelerazione eccezionali.",
            en: "Luxury sports cars with exceptional speed and acceleration."
        }
    },
    "SUV": {
        image: "img/auto_suv.jpg",
        description: {
            it: "Veicoli versatili, adatti sia alla guida urbana che fuoristrada.",
            en: "Versatile vehicles suited to both city driving and off-roading."
        }
    },
    "Furgoni": {
        image: "img/auto_furgoni.jpg",
        description: {
            it: "Veicoli spaziosi, utilizzati per trasportare passeggeri e piccoli carichi.",
            en: "Spacious vehicles used for transporting small loads and passengers."
        }
    }
};

const UI_TEXTS = {
    en: {
        pageTitle: 'GTA VI - Progress Tracker',
        langTitle: 'Language',
        prevSection: 'Previous section',
        nextSection: 'Next section',
        backToMenu: '← Progress Menu',
        defaultCategory: 'Category',
        loadingData: 'Loading data...',
        fileNotFound: (file) => `Error.`
    },
    it: {
        pageTitle: 'GTA VI - Sito Progressi',
        langTitle: 'Lingua',
        prevSection: 'Sezione precedente',
        nextSection: 'Sezione successiva',
        backToMenu: '← Menu Progressi',
        defaultCategory: 'Categoria',
        loadingData: 'Caricamento dati...',
        fileNotFound: (file) => `Errore.`
    }
};

function applyStaticTranslations(lang = currentLang) {
    const dict = UI_TEXTS[lang] || UI_TEXTS.en;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key]) {
            el.title = dict[key];
            if (el.hasAttribute('aria-label')) {
                el.setAttribute('aria-label', dict[key]);
            }
        }
    });
    const categoryTitleEl = document.getElementById('current-category-title');
    if (categoryTitleEl) {
        categoryTitleEl.setAttribute(
            'data-prefix',
            lang === 'en' ? 'PROGRESS / ' : 'PROGRESSO / '
        );
    }   
}

let activeVehicleTab = "Auto";
let activeVehicleSubIndex = 0;
let activeVehicleSubFilter = null;

let currentLang = 'en';
let activeIndex = 0;
let currentCategory = CATEGORIES[0];
let savedProgress = JSON.parse(localStorage.getItem('gta6_progress')) || {};

const menuScreenEl = document.getElementById('menu-screen');
const detailScreenEl = document.getElementById('detail-screen');
const carouselEl = document.getElementById('cards-carousel');
const menuCounterEl = document.getElementById('menu-counter');
const backToMenuBtn = document.getElementById('back-to-menu-btn');
const titleEl = document.getElementById('current-category-title');
const contentEl = document.getElementById('content-area');
const progressTextEl = document.getElementById('progress-text');
const progressBarEl = document.getElementById('progress-bar-fill');
const resetBtn = document.getElementById('reset-btn');
const langSelector = document.getElementById('lang-selector');
const menuLangSelector = document.getElementById('menu-lang-selector');
const prevBtnEl = document.getElementById('nav-prev-btn');
const nextBtnEl = document.getElementById('nav-next-btn');

function getGridDelta(key, cols = 3) {
    if (key === 'ArrowRight') return 1;
    if (key === 'ArrowLeft') return -1;
    if (key === 'ArrowDown') return cols;
    if (key === 'ArrowUp') return -cols;
    return 0;
}

function persistProgress() {
    window.savedProgress = savedProgress;

    try {
        localStorage.setItem("gta6_saved_progress", JSON.stringify(savedProgress));
    } catch (e) {
        console.warn("Errore salvataggio localStorage:", e);
    }

    if (window.firebaseSync?.saveProgressToCloud) {
        Promise.resolve(window.firebaseSync.saveProgressToCloud(savedProgress))
            .catch((err) => console.error("Errore salvataggio cloud:", err));
    }
}

function syncGoogleAuthUI(user) {
    const googleAuthBtn = document.getElementById('google-auth-btn');
    const googleUserLabel = document.getElementById('google-user-label');
    const isLoggedIn = Boolean(user);

    if (googleAuthBtn) {
        googleAuthBtn.dataset.loggedIn = isLoggedIn ? 'true' : 'false';
        googleAuthBtn.textContent = isLoggedIn
            ? (currentLang === 'it' ? 'Esci' : 'Sign out')
            : (currentLang === 'it' ? 'Accedi con Google' : 'Sign in with Google');
    }

    if (googleUserLabel) {
        googleUserLabel.textContent = isLoggedIn ? (user.displayName || user.email || '') : '';
    }
}

function init() {
    window.savedProgress = savedProgress;
    applyStaticTranslations(currentLang);
    renderMenuCards();
    updateCounter();

    const googleAuthBtn = document.getElementById('google-auth-btn');
    if (googleAuthBtn) {
        syncGoogleAuthUI(null);
        googleAuthBtn.addEventListener('click', async () => {
            try {
                if (googleAuthBtn.dataset.loggedIn === 'true') {
                    await window.firebaseSync?.logoutFromGoogle();
                } else {
                    await window.firebaseSync?.loginWithGoogle();
                }
            } catch (err) {
                console.error(err);
            }
        });
    }

    window.onFirebaseUserReady = (user) => {
        savedProgress = window.savedProgress || savedProgress;
        syncGoogleAuthUI(user);
        renderMenuCards();
        updateCounter();
        if (!detailScreenEl.classList.contains('hidden') && currentCategory) {
            loadCategory(currentCategory);
        }
    };

    if (prevBtnEl && nextBtnEl) {
        prevBtnEl.addEventListener('click', () => {
            if (activeIndex > 0) {
                setActiveCard(activeIndex - 1, true);
            }
        });

        nextBtnEl.addEventListener('click', () => {
            if (activeIndex < CATEGORIES.length - 1) {
                setActiveCard(activeIndex + 1, true);
            }
        });
    }

    backToMenuBtn.addEventListener('click', () => {
        detailScreenEl.classList.add('hidden');
        menuScreenEl.classList.remove('hidden');
        renderMenuCards();
        updateCounter();
    });

    if (langSelector) {
        langSelector.value = currentLang;
        langSelector.addEventListener('change', (e) => {
            applyLanguageChange(e.target.value);
        });
    }

    if (menuLangSelector) {
        menuLangSelector.value = currentLang;
        menuLangSelector.addEventListener('change', (e) => {
            applyLanguageChange(e.target.value);
        });
    }

    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === 'select' || tag === 'input' || tag === 'textarea') return;

        if (!menuScreenEl.classList.contains('hidden')) {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                if (activeIndex < CATEGORIES.length - 1) {
                    setActiveCard(activeIndex + 1, true);
                }
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (activeIndex > 0) {
                    setActiveCard(activeIndex - 1, true);
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                const targetCategory = CATEGORIES[activeIndex];
                if (targetCategory && !isComingSoonCategory(targetCategory)) {
                    openCategory(targetCategory, activeIndex);
                }
            }
            return;
        }

        if (!detailScreenEl.classList.contains('hidden')) {
            const delta = getGridDelta(e.key, 3);
            if (!delta) return;

            const autoCards = contentEl.querySelectorAll('.auto-sub-card');
            if (autoCards.length > 0) {
                e.preventDefault();
                const nextSubIdx = Math.max(0, Math.min(activeVehicleSubIndex + delta, autoCards.length - 1));
                activeVehicleSubIndex = nextSubIdx;
                autoCards.forEach((c, i) => c.classList.toggle('active', i === nextSubIdx));

                const subs = VEHICLE_STRUCTURE["Auto"] || [];
                const subKey = subs[nextSubIdx];
                if (subKey) {
                    const titleElSub = contentEl.querySelector('.auto-info-title');
                    const descElSub = contentEl.querySelector('.auto-info-desc');
                    const countElSub = contentEl.querySelector('.auto-discovered-count');
                    const footerElSub = contentEl.querySelector('.auto-grid-counter');

                    if (titleElSub) titleElSub.textContent = translateVehicleSubcategory(subKey).toUpperCase();
                    const meta = VEHICLE_SUBCATEGORY_INFO[subKey];
                    if (descElSub) descElSub.textContent = meta ? getLocalizedText(meta.description, currentLang) : '';
                    if (countElSub) {
                        const subItems = window.__currentCategoryItems?.filter(i => i.category === "Auto" && i.subcategory === subKey) || [];
                        const completed = subItems.filter(i => savedProgress['veicoli']?.[getItemId('veicoli', i)]).length;
                        countElSub.innerHTML = `<strong>${completed}</strong> / ${subItems.length}`;
                    }
                    if (footerElSub) footerElSub.textContent = `${nextSubIdx + 1} / ${subs.length}`;
                }

                if (autoCards[nextSubIdx]) {
                    autoCards[nextSubIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                return;
            }

            const itemCards = contentEl.querySelectorAll('.veh-thumb-card, .gear-thumb-card');
            if (itemCards.length > 0) {
                e.preventDefault();
                const currentActive = Array.from(itemCards).findIndex(c => c.classList.contains('active'));
                const startIdx = currentActive >= 0 ? currentActive : 0;
                const targetIdx = Math.max(0, Math.min(startIdx + delta, itemCards.length - 1));
                itemCards[targetIdx].dispatchEvent(new Event('mouseenter'));
                itemCards[targetIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                return;
            }

            const genericCards = contentEl.querySelectorAll('.item-card');
            if (genericCards.length > 0) {
                e.preventDefault();
                const currentFocused = Array.from(genericCards).indexOf(document.activeElement);
                const nextIdx = Math.max(0, Math.min((currentFocused >= 0 ? currentFocused : 0) + delta, genericCards.length - 1));
                genericCards[nextIdx].setAttribute('tabindex', '0');
                genericCards[nextIdx].focus({ preventScroll: false });
                genericCards[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    });
}

function renderMenuCards() {
    carouselEl.innerHTML = '';

    CATEGORIES.forEach((cat, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `game-card ${idx === activeIndex ? 'active' : ''}`;
        if (cat.image) {
            card.style.backgroundImage = `url('${cat.image}')`;
        }

        const comingSoon = isComingSoonCategory(cat);
        card.classList.toggle('coming-soon', comingSoon);
        card.setAttribute('aria-disabled', comingSoon ? 'true' : 'false');

        if (comingSoon) {
            const badge = document.createElement('span');
            badge.className = 'coming-soon-badge';
            badge.textContent = getComingSoonLabel();
            card.appendChild(badge);
        }

        const label = document.createElement('span');
        label.className = 'game-card-label';
        label.textContent = getLocalizedText(cat.label, currentLang);

        card.appendChild(label);

        card.addEventListener('mouseenter', () => {
            activeIndex = idx;
            highlightCardOnly(idx);
            updateCounter();
        });

        card.addEventListener('click', () => {
            if (isComingSoonCategory(cat)) return;
            openCategory(cat, idx);
        });

        carouselEl.appendChild(card);
    });
}

function highlightCardOnly(idx) {
    const cards = carouselEl.querySelectorAll('.game-card');
    cards.forEach((c, i) => {
        c.classList.toggle('active', i === idx);
    });
}

function setActiveCard(idx, shouldScroll = false) {
    activeIndex = idx;
    highlightCardOnly(idx);
    updateCounter();

    if (shouldScroll) {
        const targetCard = carouselEl.children[idx];
        if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
    }
}

function updateCounter() {
    menuCounterEl.textContent = `${activeIndex + 1} / ${CATEGORIES.length}`;
    updateNavArrows();
}

function openCategory(category, idx) {
    activeIndex = idx;
    currentCategory = category;
    menuScreenEl.classList.add('hidden');
    detailScreenEl.classList.remove('hidden');
    loadCategory(category);
}

function slugifyVehicleName(itName) {
    if (!itName) return '';
    return 'veh_' + itName
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
}

function slugifyGearName(itName) {
    if (!itName) return '';
    return 'gear_' + itName
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
}

function getItemId(categoryId, item) {
    if (categoryId === 'veicoli') {
        const itName = typeof item.name === 'object' ? item.name.it : item.name;
        return slugifyVehicleName(itName) || item.id;
    }
    if (categoryId === 'attrezzatura') {
        const itName = typeof item.name === 'object' ? item.name.it : item.name;
        return item.id || slugifyGearName(itName);
    }
    return item.id;
}

function getGearImagePath(item) {
    const itName = typeof item?.name === 'object'
        ? (item.name.it || item.name.en || '')
        : (item?.name || '');
    const slug = slugifyGearName(itName);
    return slug ? `img/${slug}.jpg` : DEFAULT_GEAR_IMAGE;
}

function getVehicleImagePath(item) {
    if (item && typeof item.image === 'string' && item.image.trim() !== '') {
        return item.image.trim();
    }
    const id = getItemId('veicoli', item);
    return id ? `img/${id}.jpg` : DEFAULT_VEHICLE_IMAGE;
}

function applyVehicleCardImage(card, imagePath) {
    const probe = new Image();
    probe.onload = () => {
        card.style.backgroundImage = `url('${imagePath}')`;
    };
    probe.onerror = () => {
        card.style.backgroundImage = `url('${DEFAULT_VEHICLE_IMAGE}')`;
    };
    probe.src = imagePath;
}

function hasUltimateEdition(item) {
    return Boolean(item && (item['ultimate edition'] === true || item.ultimate_edition === true));
}

function hasVintageViceCity(item) {
    return Boolean(item && (item['vintage vice city'] === true || item.vintage_vice_city === true));
}

function getWorkshopIconPath(workshopText) {
    if (!workshopText || typeof workshopText !== 'string') return '';
    const normalized = workshopText.trim().toLowerCase();
    return WORKSHOP_ICONS[normalized] || '';
}

function renderVehicleEditionBadges(container, item, noteEl) {
    container.innerHTML = '';
    if (!item) return;

    const editions = [];
    if (hasUltimateEdition(item)) {
        editions.push({
            src: ICON_ULTIMATE_EDITION,
            alt: 'Ultimate Edition',
            tooltip: currentLang === 'it'
                ? 'Veicolo esclusivo alla Ultimate Edition.'
                : 'Exclusive to the Ultimate Edition.'
        });
    }
    if (hasVintageViceCity(item)) {
        editions.push({
            src: ICON_VINTAGE_VICE_CITY,
            alt: 'Pacchetto Vintage Vice City',
            tooltip: currentLang === 'it'
                ? 'Veicolo esclusivo al Pacchetto Vintage Vice City.'
                : 'Exclusive to the Vintage Vice City Pack.'
        });
    }

    editions.forEach(ed => {
        const img = document.createElement('img');
        img.src = ed.src;
        img.alt = ed.alt;
        img.tabIndex = 0;
        img.className = 'veh-edition-badge';
        img.addEventListener('mouseenter', () => {
            if (noteEl) noteEl.textContent = ed.tooltip;
        });
        img.addEventListener('mouseleave', () => {
            if (noteEl) noteEl.textContent = '';
        });
        img.addEventListener('focus', () => {
            if (noteEl) noteEl.textContent = ed.tooltip;
        });
        img.addEventListener('blur', () => {
            if (noteEl) noteEl.textContent = '';
        });
        container.appendChild(img);
    });
}

function translateVehicleCategory(itCategory, lang = currentLang) {
    if (!itCategory) return '';
    if (lang === 'it') return itCategory;
    return VEHICLE_TRANSLATIONS.categories[lang]?.[itCategory] || itCategory;
}

function translateVehicleSubcategory(itSubcategory, lang = currentLang) {
    if (!itSubcategory) return '';
    if (lang === 'it') return itSubcategory;
    return VEHICLE_TRANSLATIONS.subcategories[lang]?.[itSubcategory] || itSubcategory;
}

async function loadCategory(category) {
    titleEl.textContent = getLocalizedText(category.label, currentLang);
    contentEl.innerHTML = '<p>Caricamento dati...</p>';

    const categoryHeaderEl = document.querySelector('.category-header');
    if (categoryHeaderEl) {
        categoryHeaderEl.classList.toggle('hidden', category.id === 'veicoli' || category.id === 'attrezzatura');
    }

    try {
        const response = await fetch(`data/${category.file}`);
        if (!response.ok) throw new Error('File non trovato');
        const data = await response.json();

        if (category.id === 'veicoli') {
            activeVehicleTab = "Auto";
            activeVehicleSubIndex = 0;
            activeVehicleSubFilter = null;
            renderVehicles(category.id, data.items);
        } else {
            renderItems(category.id, data.items);
        }
    } catch (error) {
        contentEl.innerHTML = `<p style="color: #ff2a85;">Errore nel caricamento di <b>data/${category.file}</b>. Assicurati che il file esista e di usare un server locale (es. Live Server).</p>`;
        updateProgressBar(0, 0);
    }
}

function renderVehicles(categoryId, items) {
    contentEl.innerHTML = '';

    if (!savedProgress[categoryId]) {
        savedProgress[categoryId] = {};
    }

    const tabs = Object.keys(VEHICLE_STRUCTURE);
    const tabsBar = document.createElement('div');
    tabsBar.className = 'vehicle-tabs-bar';

    tabs.forEach(tabKey => {
        const isLockedTab = isComingSoonVehicleTab(tabKey);

        const tabWrapper = document.createElement('div');
        tabWrapper.className = `vehicle-tab-item ${isLockedTab ? 'coming-soon' : ''}`;

        if (isLockedTab) {
            const topLabel = document.createElement('span');
            topLabel.className = 'vehicle-tab-soon-label';
            topLabel.textContent = getComingSoonLabel();
            tabWrapper.appendChild(topLabel);
        }

        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.disabled = isLockedTab;
        tabBtn.className = `vehicle-tab-btn ${tabKey === activeVehicleTab ? 'active' : ''} ${isLockedTab ? 'coming-soon' : ''}`;
        tabBtn.textContent = translateVehicleCategory(tabKey).toUpperCase();

        if (!isLockedTab) {
            tabBtn.addEventListener('click', () => {
                activeVehicleTab = tabKey;
                activeVehicleSubIndex = 0;
                activeVehicleSubFilter = null;
                renderVehicles(categoryId, items);
            });
        }

        tabWrapper.appendChild(tabBtn);
        tabsBar.appendChild(tabWrapper);
    });

    contentEl.appendChild(tabsBar);

    if (activeVehicleTab === "Auto" && !activeVehicleSubFilter) {
        renderAutoSubcategoryMenu(categoryId, items);
        return;
    }

    if (activeVehicleTab === "Auto" && activeVehicleSubFilter) {
        const subItems = items.filter(
            i => i.category === "Auto" && i.subcategory === activeVehicleSubFilter
        );
        renderVehicleSubcategoryDetail(categoryId, items, subItems, {
            parentLabel: translateVehicleCategory("Auto").toUpperCase(),
            titleLabel: translateVehicleSubcategory(activeVehicleSubFilter).toUpperCase(),
            defaultClass: translateVehicleSubcategory(activeVehicleSubFilter).toUpperCase(),
            onBack: () => {
                activeVehicleSubFilter = null;
                renderVehicles(categoryId, items);
            }
        });
        return;
    }

    if (["Motocicli, quad e bici", "Imbarcazioni", "Velivoli"].includes(activeVehicleTab)) {
        const flatItems = items.filter(i => i.category === activeVehicleTab);
        renderVehicleSubcategoryDetail(categoryId, items, flatItems, {
            parentLabel: translateVehicleCategory("VEICOLI").toUpperCase(),
            titleLabel: translateVehicleCategory(activeVehicleTab).toUpperCase(),
            defaultClass: translateVehicleCategory(activeVehicleTab).toUpperCase(),
            onBack: () => {
                activeVehicleTab = "Auto";
                activeVehicleSubIndex = 0;
                activeVehicleSubFilter = null;
                renderVehicles(categoryId, items);
            }
        });
        return;
    }

    const tabItems = items.filter(i => i.category === activeVehicleTab);
    const grid = createItemsGrid(categoryId, tabItems, items);
    contentEl.appendChild(grid);
    updateCategoryStats(categoryId, tabItems);
}

function renderVehicleSubcategoryDetail(categoryId, allItems, subItems, config) {
    const wrapper = document.createElement('div');
    wrapper.className = 'veh-detail-layout';

    const leftCol = document.createElement('div');
    leftCol.className = 'veh-detail-left';

    const breadcrumb = document.createElement('div');
    breadcrumb.className = 'veh-breadcrumb';
    breadcrumb.innerHTML = `<span class="veh-bc-cat">${config.parentLabel}</span><span class="veh-bc-sep">/</span><span class="veh-bc-sub">${config.titleLabel}</span>`;
    breadcrumb.title = currentLang === 'it' ? 'Indietro' : 'Back';
    breadcrumb.addEventListener('click', config.onBack);

    const scrollWrap = document.createElement('div');
    scrollWrap.className = 'veh-grid-scroll-wrap';

    const grid = document.createElement('div');
    grid.className = 'veh-thumb-grid';

    const track = document.createElement('div');
    track.className = 'veh-v-scrollbar';

    const thumb = document.createElement('div');
    thumb.className = 'veh-v-scrollbar-thumb';
    track.appendChild(thumb);

    const counterEl = document.createElement('div');
    counterEl.className = 'veh-detail-counter';

    const rightCol = document.createElement('div');
    rightCol.className = 'veh-detail-right';

    const topInfo = document.createElement('div');
    topInfo.className = 'veh-info-top';

    const titleRow = document.createElement('div');
    titleRow.className = 'veh-info-title-row';

    const vehTitle = document.createElement('h2');
    vehTitle.className = 'veh-info-title';

    const vehBadges = document.createElement('div');
    vehBadges.className = 'veh-edition-badges';

    titleRow.appendChild(vehTitle);
    titleRow.appendChild(vehBadges);

    const vehLine = document.createElement('div');
    vehLine.className = 'veh-info-line';

    const vehDesc = document.createElement('p');
    vehDesc.className = 'veh-info-desc';

    const editionNote = document.createElement('p');
    editionNote.className = 'veh-edition-note';

    topInfo.appendChild(titleRow);
    topInfo.appendChild(vehLine);
    topInfo.appendChild(vehDesc);
    topInfo.appendChild(editionNote);

    const bottomSpecs = document.createElement('div');
    bottomSpecs.className = 'veh-specs-list';

    function makeSpecRow(labelText) {
        const row = document.createElement('div');
        row.className = 'veh-spec-row';
        const lbl = document.createElement('span');
        lbl.className = 'veh-spec-label';
        lbl.textContent = labelText;

        const valWrap = document.createElement('span');
        valWrap.className = 'veh-spec-value-wrap';

        const val = document.createElement('span');
        val.className = 'veh-spec-value';

        const icon = document.createElement('img');
        icon.className = 'veh-spec-icon hidden';
        icon.alt = '';

        valWrap.appendChild(val);
        valWrap.appendChild(icon);

        row.appendChild(lbl);
        row.appendChild(valWrap);
        return { row, val, icon };
    }

    const classSpec = makeSpecRow(currentLang === 'it' ? 'CLASSE' : 'CLASS');
    const periodSpec = makeSpecRow(currentLang === 'it' ? 'PERIODO' : 'ERA');
    const shopSpec = makeSpecRow(currentLang === 'it' ? 'OFFICINA SPECIALIZZATA' : 'SPECIALTY SHOP');

    const discoveredRow = document.createElement('div');
    discoveredRow.className = 'veh-spec-row veh-discovered-toggle';
    const discLbl = document.createElement('span');
    discLbl.className = 'veh-spec-label';
    discLbl.textContent = currentLang === 'it' ? 'SCOPERTO' : 'DISCOVERED';
    const discStatus = document.createElement('span');
    discStatus.className = 'veh-spec-value';
    discoveredRow.appendChild(discLbl);
    discoveredRow.appendChild(discStatus);

    bottomSpecs.appendChild(classSpec.row);
    bottomSpecs.appendChild(periodSpec.row);
    bottomSpecs.appendChild(shopSpec.row);
    bottomSpecs.appendChild(discoveredRow);

    rightCol.appendChild(topInfo);
    rightCol.appendChild(bottomSpecs);

    let selectedIdx = 0;

    function syncScrollbar() {
        const maxScroll = grid.scrollHeight - grid.clientHeight;
        if (maxScroll <= 0) {
            thumb.style.height = '100%';
            thumb.style.transform = 'translateY(0px)';
            return;
        }
        const ratio = grid.clientHeight / grid.scrollHeight;
        const thumbH = Math.max(36, Math.round(track.clientHeight * ratio));
        const maxTop = track.clientHeight - thumbH;
        const topPx = Math.round((grid.scrollTop / maxScroll) * maxTop);
        thumb.style.height = `${thumbH}px`;
        thumb.style.transform = `translateY(${topPx}px)`;
    }

    function isVehicleLocked(item) {
        if (!item || item.locked) return true;
        const n = getLocalizedText(item.name, currentLang);
    return !n;
}

    function getSpecValue(field) {
    return getLocalizedText(field, currentLang);
}

    function setSpecRowVisibility(specObj, textValue, iconPath = '') {
        const hasText = Boolean(textValue);
        specObj.row.classList.toggle('hidden', !hasText);

        if (!hasText) {
            specObj.val.textContent = '';
            if (specObj.icon) {
                specObj.icon.src = '';
                specObj.icon.alt = '';
                specObj.icon.classList.add('hidden');
            }
            return;
        }

        specObj.val.textContent = textValue.toUpperCase();

        if (specObj.icon) {
            if (iconPath) {
                specObj.icon.src = iconPath;
                specObj.icon.alt = textValue;
                specObj.icon.classList.remove('hidden');
            } else {
                specObj.icon.src = '';
                specObj.icon.alt = '';
                specObj.icon.classList.add('hidden');
            }
        }
    }

    function selectVehicleAt(idx, shouldScroll = false) {
        if (!subItems.length) {
            vehTitle.textContent = '—';
            vehBadges.innerHTML = '';
            editionNote.textContent = '';
            vehDesc.textContent = '';
            setSpecRowVisibility(classSpec, '');
            setSpecRowVisibility(periodSpec, '');
            setSpecRowVisibility(shopSpec, '');
            discStatus.textContent = '—';
            counterEl.textContent = '0 / 0';
            return;
        }

        selectedIdx = Math.max(0, Math.min(idx, subItems.length - 1));
        const item = subItems[selectedIdx];
        const locked = isVehicleLocked(item);
        const itemId = getItemId(categoryId, item);
        const isChecked = !locked && !!savedProgress[categoryId]?.[itemId];

        const cards = grid.querySelectorAll('.veh-thumb-card');
        cards.forEach((c, i) => {
            c.classList.toggle('active', i === selectedIdx);
            const cLocked = isVehicleLocked(subItems[i]);
            const cId = getItemId(categoryId, subItems[i]);
            c.classList.toggle('completed', !cLocked && !!savedProgress[categoryId]?.[cId]);
        });

        editionNote.textContent = '';

        if (locked) {
            vehTitle.textContent = currentLang === 'it' ? 'NON SCOPERTO' : 'UNDISCOVERED';
            vehBadges.innerHTML = '';
            vehDesc.textContent = currentLang === 'it'
                ? 'Elemento non ancora conosciuto.'
                : 'Item not discovered.';
            setSpecRowVisibility(classSpec, '');
            setSpecRowVisibility(periodSpec, '');
            setSpecRowVisibility(shopSpec, '');
            discStatus.textContent = currentLang === 'it' ? 'NO' : 'NO';
        } else {
            vehTitle.textContent = getLocalizedText(item.name, currentLang).toUpperCase();
            vehDesc.textContent = getLocalizedText(item.description, currentLang);
            renderVehicleEditionBadges(vehBadges, item, editionNote);

            const clsVal = getSpecValue(item.class);
            const perVal = getSpecValue(item.period);
            const shpVal = getSpecValue(item.workshop);
            const shopIconPath = getWorkshopIconPath(shpVal);

            setSpecRowVisibility(classSpec, clsVal);
            setSpecRowVisibility(periodSpec, perVal);
            setSpecRowVisibility(shopSpec, shpVal, shopIconPath);

            discStatus.textContent = isChecked
                ? (currentLang === 'it' ? 'SÌ' : 'YES')
                : (currentLang === 'it' ? 'NO' : 'NO');
        }

        counterEl.textContent = `${selectedIdx + 1} / ${subItems.length}`;

        if (shouldScroll && cards[selectedIdx]) {
            cards[selectedIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    function toggleCurrentVehicle() {
        if (!subItems.length) return;
        const item = subItems[selectedIdx];
        if (isVehicleLocked(item)) return;
        const itemId = getItemId(categoryId, item);
        savedProgress[categoryId][itemId] = !savedProgress[categoryId][itemId];
        persistProgress();
        selectVehicleAt(selectedIdx, false);
        updateCategoryStats(categoryId, subItems);
    }

    discoveredRow.addEventListener('click', toggleCurrentVehicle);

    subItems.forEach((item, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        const locked = isVehicleLocked(item);
        const isChecked = !locked && !!savedProgress[categoryId]?.[getItemId(categoryId, item)];
        card.className = `veh-thumb-card ${idx === selectedIdx ? 'active' : ''} ${isChecked ? 'completed' : ''} ${locked ? 'locked' : ''}`;

        const rawName = getLocalizedText(item?.name, currentLang);
        const hasNoName = !rawName.trim();

        if (hasNoName) {
            card.style.backgroundImage = `url('${DEFAULT_VEHICLE_IMAGE}')`;
        } else if (locked) {
            card.innerHTML = `<span class="veh-lock-icon" aria-hidden="true">🔒</span>`;
        } else {
            applyVehicleCardImage(card, getVehicleImagePath(item));
        }

        card.addEventListener('mouseenter', () => selectVehicleAt(idx, false));
        card.addEventListener('click', () => {
            if (selectedIdx === idx) {
                toggleCurrentVehicle();
            } else {
                selectVehicleAt(idx, false);
            }
        });

        grid.appendChild(card);
    });

    grid.addEventListener('scroll', syncScrollbar);
    window.addEventListener('resize', syncScrollbar);

    scrollWrap.appendChild(grid);
    scrollWrap.appendChild(track);

    leftCol.appendChild(scrollWrap);
    leftCol.appendChild(counterEl);

    wrapper.appendChild(leftCol);
    wrapper.appendChild(rightCol);
    contentEl.appendChild(wrapper);

    selectVehicleAt(0, false);
    setTimeout(syncScrollbar, 0);
    updateCategoryStats(categoryId, subItems);
}

function renderAutoSubcategoryMenu(categoryId, items) {
    const subs = VEHICLE_STRUCTURE["Auto"] || [];
    const wrapper = document.createElement('div');
    wrapper.className = 'auto-menu-layout';

    const leftCol = document.createElement('div');
    leftCol.className = 'auto-menu-left';

    const grid = document.createElement('div');
    grid.className = 'auto-sub-grid';

    const rightCol = document.createElement('div');
    rightCol.className = 'auto-menu-right';

    const infoBox = document.createElement('div');
    infoBox.className = 'auto-info-box';

    const infoTitle = document.createElement('h2');
    infoTitle.className = 'auto-info-title';

    const infoLine = document.createElement('div');
    infoLine.className = 'auto-info-line';

    const infoDesc = document.createElement('p');
    infoDesc.className = 'auto-info-desc';

    infoBox.appendChild(infoTitle);
    infoBox.appendChild(infoLine);
    infoBox.appendChild(infoDesc);

    const discoveredRow = document.createElement('div');
    discoveredRow.className = 'auto-discovered-row';

    const discoveredLabel = document.createElement('span');
    discoveredLabel.className = 'auto-discovered-label';
    discoveredLabel.textContent = currentLang === 'it' ? 'SCOPERTI' : 'DISCOVERED';

    const discoveredCount = document.createElement('span');
    discoveredCount.className = 'auto-discovered-count';

    discoveredRow.appendChild(discoveredLabel);
    discoveredRow.appendChild(discoveredCount);

    rightCol.appendChild(infoBox);
    rightCol.appendChild(discoveredRow);

    const footerCounter = document.createElement('div');
    footerCounter.className = 'auto-grid-counter';

    function updateSelectedSub(idx) {
        activeVehicleSubIndex = idx;
        const subKey = subs[idx];
        const cards = grid.querySelectorAll('.auto-sub-card');
        cards.forEach((c, i) => c.classList.toggle('active', i === idx));

        infoTitle.textContent = translateVehicleSubcategory(subKey).toUpperCase();
        const meta = VEHICLE_SUBCATEGORY_INFO[subKey];
        infoDesc.textContent = meta ? getLocalizedText(meta.description, currentLang) : '';

        const subItems = items.filter(i => i.category === "Auto" && i.subcategory === subKey);
        const completed = subItems.filter(i => savedProgress[categoryId]?.[getItemId(categoryId, i)]).length;
        discoveredCount.innerHTML = `<strong>${completed}</strong> / ${subItems.length}`;
        footerCounter.textContent = `${idx + 1} / ${subs.length}`;
    }

    subs.forEach((subKey, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `auto-sub-card ${idx === activeVehicleSubIndex ? 'active' : ''}`;

        const meta = VEHICLE_SUBCATEGORY_INFO[subKey];
        if (meta && meta.image) {
            card.style.backgroundImage = `url('${meta.image}')`;
        }

        const badge = document.createElement('span');
        badge.className = 'auto-sub-badge';
        badge.innerHTML = '❐';
        card.appendChild(badge);

        card.addEventListener('mouseenter', () => updateSelectedSub(idx));
        card.addEventListener('click', () => {
            activeVehicleSubIndex = idx;
            activeVehicleSubFilter = subKey;
            renderVehicles(categoryId, items);
        });

        grid.appendChild(card);
    });

    leftCol.appendChild(grid);
    leftCol.appendChild(footerCounter);
    wrapper.appendChild(leftCol);
    wrapper.appendChild(rightCol);
    contentEl.appendChild(wrapper);

    updateSelectedSub(activeVehicleSubIndex);
}

function renderItems(categoryId, items) {
    contentEl.innerHTML = '';

    if (!savedProgress[categoryId]) {
        savedProgress[categoryId] = {};
    }

    if (categoryId === 'attrezzatura') {
        renderGearSection(categoryId, items);
        return;
    }

    const hasSubcategories = items.some(item => item.category);

    if (hasSubcategories) {
        const groups = {};
        items.forEach(item => {
            const groupName = item.category
                ? (getLocalizedText(item.category, currentLang) || 'Altro')
                : 'Altro';
            if (!groups[groupName]) groups[groupName] = [];
            groups[groupName].push(item);
        });

        for (const [groupName, groupItems] of Object.entries(groups)) {
            const section = document.createElement('section');
            section.className = 'subcategory-section';

            const subTitle = document.createElement('h3');
            subTitle.className = 'subcategory-title';
            subTitle.textContent = `${groupName} (${groupItems.length})`;
            section.appendChild(subTitle);

            const grid = createItemsGrid(categoryId, groupItems, items);
            section.appendChild(grid);
            contentEl.appendChild(section);
        }
    } else {
        const grid = createItemsGrid(categoryId, items, items);
        contentEl.appendChild(grid);
    }

    updateCategoryStats(categoryId, items);
}

function createItemsGrid(categoryId, displayItems, allCategoryItems) {
    const grid = document.createElement('div');
    grid.className = 'items-grid';

    displayItems.forEach(item => {
        const itemId = getItemId(categoryId, item);
        const isChecked = !!savedProgress[categoryId][itemId];
        const card = document.createElement('div');
        card.className = `item-card ${isChecked ? 'completed' : ''}`;

        const name = getLocalizedText(item.name, currentLang);
        const desc = getLocalizedText(item.description, currentLang);

        if (categoryId === 'attrezzatura') {
            const imgPath = getGearImagePath(item);
            card.innerHTML = `
                <input type="checkbox" ${isChecked ? 'checked' : ''}>
                <img class="gear-card-thumb" src="${imgPath}" alt="${name}">
                <div>
                    <div class="item-title">${name}</div>
                    ${desc ? `<div class="item-sub">${desc}</div>` : ''}
                </div>
            `;

            const thumbImg = card.querySelector('.gear-card-thumb');
            thumbImg.addEventListener('error', () => {
                if (thumbImg.src.endsWith(DEFAULT_GEAR_IMAGE)) return;
                thumbImg.src = DEFAULT_GEAR_IMAGE;
            }, { once: true });
        } else {
            card.innerHTML = `
                <input type="checkbox" ${isChecked ? 'checked' : ''}>
                <div>
                    <div class="item-title">${name}</div>
                    ${desc ? `<div class="item-sub">${desc}</div>` : ''}
                </div>
            `;
        }

        card.addEventListener('click', (e) => {
            const checkbox = card.querySelector('input[type="checkbox"]');
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
            }
            savedProgress[categoryId][itemId] = checkbox.checked;
            persistProgress();

            card.classList.toggle('completed', checkbox.checked);
            updateCategoryStats(categoryId, allCategoryItems);
        });

        grid.appendChild(card);
    });

    return grid;
}

function updateCategoryStats(categoryId, items) {
    const total = items.length;
    const completed = items.filter(item => savedProgress[categoryId]?.[getItemId(categoryId, item)]).length;
    updateProgressBar(completed, total);
}

function updateProgressBar(completed, total) {
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    progressTextEl.textContent = `${completed} / ${total} (${percent}%)`;
    progressBarEl.style.width = `${percent}%`;
}

function updateNavArrows() {
    if (!prevBtnEl || !nextBtnEl) return;
    prevBtnEl.disabled = activeIndex <= 0;
    nextBtnEl.disabled = activeIndex >= CATEGORIES.length - 1;
}

function renderGearSection(categoryId, items) {
    contentEl.innerHTML = '';

    if (!savedProgress[categoryId]) {
        savedProgress[categoryId] = {};
    }

    const gearList = Array.isArray(items) ? items : [];
    let selectedIdx = 0;

    const wrapper = document.createElement('div');
    wrapper.className = 'gear-detail-layout';

    const leftCol = document.createElement('div');
    leftCol.className = 'gear-detail-left';

    const grid = document.createElement('div');
    grid.className = 'gear-thumb-grid';

    const counterEl = document.createElement('div');
    counterEl.className = 'gear-detail-counter';

    const rightCol = document.createElement('div');
    rightCol.className = 'gear-detail-right';

    const infoBox = document.createElement('div');
    infoBox.className = 'gear-info-top';

    const gearTitle = document.createElement('h2');
    gearTitle.className = 'gear-info-title';

    const gearLine = document.createElement('div');
    gearLine.className = 'gear-info-line';

    const gearDesc = document.createElement('p');
    gearDesc.className = 'gear-info-desc';

    infoBox.appendChild(gearTitle);
    infoBox.appendChild(gearLine);
    infoBox.appendChild(gearDesc);

    const discoveredRow = document.createElement('div');
    discoveredRow.className = 'gear-spec-row gear-discovered-toggle';

    const discLbl = document.createElement('span');
    discLbl.className = 'gear-spec-label';
    discLbl.textContent = currentLang === 'it' ? 'SCOPERTO' : 'DISCOVERED';

    const discStatus = document.createElement('span');
    discStatus.className = 'gear-spec-value';

    discoveredRow.appendChild(discLbl);
    discoveredRow.appendChild(discStatus);

    rightCol.appendChild(infoBox);
    rightCol.appendChild(discoveredRow);

    function applyGearCardImage(card, imagePath) {
        const probe = new Image();
        probe.onload = () => {
            card.style.backgroundImage = `url('${imagePath}')`;
        };
        probe.onerror = () => {
            card.style.backgroundImage = `url('${DEFAULT_GEAR_IMAGE}')`;
        };
        probe.src = imagePath;
    }

    function selectGearAt(idx) {
        if (!gearList.length) {
            gearTitle.textContent = '—';
            gearDesc.textContent = '';
            discStatus.textContent = '—';
            counterEl.textContent = '0 / 0';
            return;
        }

        selectedIdx = Math.max(0, Math.min(idx, gearList.length - 1));
        const item = gearList[selectedIdx];
        const itemId = getItemId(categoryId, item);
        const isChecked = !!savedProgress[categoryId]?.[itemId];

        const cards = grid.querySelectorAll('.gear-thumb-card');
        cards.forEach((c, i) => {
            c.classList.toggle('active', i === selectedIdx);
            const cId = getItemId(categoryId, gearList[i]);
            c.classList.toggle('completed', !!savedProgress[categoryId]?.[cId]);
        });

        const rawName = getLocalizedText(item?.name, currentLang);
        const rawDesc = getLocalizedText(item?.description, currentLang);

        gearTitle.textContent = (rawName || '—').toUpperCase();
        gearDesc.textContent = rawDesc;
        discStatus.textContent = isChecked
            ? (currentLang === 'it' ? 'SÌ' : 'YES')
            : (currentLang === 'it' ? 'NO' : 'NO');
        counterEl.textContent = `${selectedIdx + 1} / ${gearList.length}`;
    }

    function toggleCurrentGear() {
        if (!gearList.length) return;
        const item = gearList[selectedIdx];
        const itemId = getItemId(categoryId, item);
        savedProgress[categoryId][itemId] = !savedProgress[categoryId][itemId];
        persistProgress();
        selectGearAt(selectedIdx);
        updateCategoryStats(categoryId, gearList);
    }

    discoveredRow.addEventListener('click', toggleCurrentGear);

    gearList.forEach((item, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        const itemId = getItemId(categoryId, item);
        const isChecked = !!savedProgress[categoryId]?.[itemId];
        card.className = `gear-thumb-card ${idx === selectedIdx ? 'active' : ''} ${isChecked ? 'completed' : ''}`;

        applyGearCardImage(card, getGearImagePath(item));

        card.addEventListener('mouseenter', () => selectGearAt(idx));
        card.addEventListener('click', () => {
            if (selectedIdx === idx) {
                toggleCurrentGear();
            } else {
                selectGearAt(idx);
            }
        });

        grid.appendChild(card);
    });

    leftCol.appendChild(grid);
    leftCol.appendChild(counterEl);

    wrapper.appendChild(leftCol);
    wrapper.appendChild(rightCol);
    contentEl.appendChild(wrapper);

    selectGearAt(0);
    updateCategoryStats(categoryId, gearList);
}

function applyLanguageChange(newLang) {
    currentLang = newLang;

    if (langSelector && langSelector.value !== newLang) {
        langSelector.value = newLang;
    }
    if (menuLangSelector && menuLangSelector.value !== newLang) {
        menuLangSelector.value = newLang;
    }

    applyStaticTranslations(currentLang);
    renderMenuCards();
    if (!detailScreenEl.classList.contains('hidden')) {
        loadCategory(currentCategory);
    }
}

function isComingSoonCategory(category) {
    const blocked = [
        'armi',
        'animali',
        'collezioni',
        'attivita',
        'attività',
        'contatti',
        'bande',
        'rapine',
        'sfide',
        'riassunto della storia'
    ];
    const id = String(category?.id || '').trim().toLowerCase();
    const labelIt = String(category?.label?.it || '').trim().toLowerCase();
    return blocked.includes(id) || blocked.includes(labelIt);
}

function isComingSoonVehicleTab(tabKey) {
    const blocked = ['servizio', 'speciali'];
    return blocked.includes(String(tabKey || '').trim().toLowerCase());
}

function getComingSoonLabel() {
    return currentLang === 'it' ? 'Presto disponibile' : 'Coming soon';
}

function getLocalizedText(obj, lang = currentLang) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj.trim();
    const val = obj[lang];
    return typeof val === 'string' ? val.trim() : '';
}

init();