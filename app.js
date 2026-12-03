const CATEGORIES = [
    { id: 'veicoli', file: 'veicoli.json', label: { it: 'VEICOLI', en: 'VEHICLES' }, image: 'img/veicoli.jpg' },
    { id: 'armi', file: 'armi.json', label: { it: 'ARMI', en: 'WEAPONS' }, image: 'img/armi.jpg' },
    { id: 'animali', file: 'animali.json', label: { it: 'ANIMALI', en: 'ANIMALS' }, image: 'img/animali.jpg' },
    { id: 'attrezzatura', file: 'attrezzatura.json', label: { it: 'ATTREZZATURA', en: 'GEAR' }, image: 'img/attrezzatura.jpg' },
    { id: 'collezioni', file: 'collezioni.json', label: { it: 'COLLEZIONI', en: 'COLLECTIBLES' }, image: 'img/collezioni.jpg' },
    { id: 'attivita', file: 'attivita.json', label: { it: 'ATTIVITÀ', en: 'ACTIVITIES' }, image: 'img/attivita.jpg' },
    { id: 'contatti', file: 'contatti.json', label: { it: 'CONTATTI', en: 'CONTACTS' }, image: 'img/contatti.jpg' },
    { id: 'bande', file: 'bande.json', label: { it: 'BANDE', en: 'GANGS' }, image: 'img/bande.jpg' },
    { id: 'rapine', file: 'rapine.json', label: { it: 'RAPINE', en: 'HEISTS' }, image: 'img/rapine.jpg' },
    { id: 'sfide', file: 'sfide.json', label: { it: 'SFIDE', en: 'CHALLENGES' }, image: 'img/sfide.jpg' },
    { id: 'riassunto', file: 'riassunto.json', label: { it: 'RIASSUNTO DELLA STORIA', en: 'STORY SUMMARY' }, image: 'img/riassunto.jpg' }
];

const DEFAULT_VEHICLE_IMAGE = 'img/veh_placeholder.jpg';
const ICON_ULTIMATE_EDITION = 'img/icon_ultimate_edition.png';
const ICON_VINTAGE_VICE_CITY = 'img/icon_vintage_vice_city.png';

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
            "Motocicli, quad e bici": "Motorcycles, ATVs & Bicycles",
            "Imbarcazioni": "Boats",
            "Velivoli": "Aircraft",
            "Servizio": "Service",
            "Speciali": "Special"
        }
    },
    subcategories: {
        en: {
            
        }
    }
};

const VEHICLE_SUBCATEGORY_INFO = {
    "Coupé": {
        image: "img/auto_coupe.jpg",
        description: {
            it: "Auto per passeggeri, agili e compatte.",
            en: ""
        }
    },
    "Veicoli Muscle": {
        image: "img/auto_muscle.jpg",
        description: {
            it: "Veicoli rumorosi, potenti e dallo stile aggressivo.",
            en: ""
        }
    },
    "Veicoli Fuoristrada": {
        image: "img/auto_fuoristrada.jpg",
        description: {
            it: "Veicoli spaziosi, utilizzati per trasportare passeggeri e piccoli carichi.",
            en: ""
        }
    },
    "Pick-Up": {
        image: "img/auto_pickup.jpg",
        description: {
            it: "Furgoni con un pianale posteriore per il trasporto merce.",
            en: ""
        }
    },
    "Berline": {
        image: "img/auto_berline.jpg",
        description: {
            it: "Auto di medie dimensioni per passeggeri, con bagaglio standard.",
            en: ""
        }
    },
    "Auto Sportive": {
        image: "img/auto_sportive.jpg",
        description: {
            it: "Auto eleganti, ideate per offrire velocità, accelerazione e manovrabilità.",
            en: ""
        }
    },
    "Supercar": {
        image: "img/auto_supercar.jpg",
        description: {
            it: "Auto sportive di lusso, dalla velocità e dall'accelerazione eccezionali.",
            en: "."
        }
    },
    "SUV": {
        image: "img/auto_suv.jpg",
        description: {
            it: "Veicoli versatili, adatti sia alla guida urbana che fuoristrada.",
            en: ""
        }
    },
    "Furgoni": {
        image: "img/auto_furgoni.jpg",
        description: {
            it: "Veicoli spaziosi, utilizzati per trasportare passeggeri e piccoli carichi.",
            en: ""
        }
    }
};

let activeVehicleTab = "Auto";
let activeVehicleSubIndex = 0;
let activeVehicleSubFilter = null;

let currentLang = 'it';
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
const prevBtnEl = document.getElementById('nav-prev-btn');
const nextBtnEl = document.getElementById('nav-next-btn');

function init() {
    renderMenuCards();
    updateCounter();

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

    resetBtn.addEventListener('click', () => {
        if (confirm('Vuoi davvero cancellare tutti i progressi salvati?')) {
            savedProgress = {};
            localStorage.removeItem('gta6_progress');
            loadCategory(currentCategory);
        }
    });

    if (langSelector) {
        langSelector.addEventListener('change', (e) => {
            currentLang = e.target.value;
            renderMenuCards();
            if (!detailScreenEl.classList.contains('hidden')) {
                loadCategory(currentCategory);
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (menuScreenEl.classList.contains('hidden')) return;

        if (e.key === 'ArrowRight' && activeIndex < CATEGORIES.length - 1) {
            setActiveCard(activeIndex + 1, true);
        } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
            setActiveCard(activeIndex - 1, true);
        } else if (e.key === 'Enter') {
            openCategory(CATEGORIES[activeIndex], activeIndex);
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

        const label = document.createElement('span');
        label.className = 'game-card-label';
        label.textContent = cat.label[currentLang] || cat.label.it;

        card.appendChild(label);

        card.addEventListener('mouseenter', () => {
            activeIndex = idx;
            highlightCardOnly(idx);
            updateCounter();
        });

        card.addEventListener('click', () => {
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

function getItemId(categoryId, item) {
    if (categoryId === 'veicoli') {
        const itName = typeof item.name === 'object' ? item.name.it : item.name;
        return slugifyVehicleName(itName) || item.id;
    }
    return item.id;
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
    titleEl.textContent = category.label[currentLang] || category.label.it;
    contentEl.innerHTML = '<p>Caricamento dati...</p>';

    const categoryHeaderEl = document.querySelector('.category-header');
    if (categoryHeaderEl) {
        categoryHeaderEl.classList.toggle('hidden', category.id === 'veicoli');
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
        const tabBtn = document.createElement('button');
        tabBtn.type = 'button';
        tabBtn.className = `vehicle-tab-btn ${tabKey === activeVehicleTab ? 'active' : ''}`;
        tabBtn.textContent = translateVehicleCategory(tabKey).toUpperCase();
        tabBtn.addEventListener('click', () => {
            activeVehicleTab = tabKey;
            activeVehicleSubIndex = 0;
            activeVehicleSubFilter = null;
            renderVehicles(categoryId, items);
        });
        tabsBar.appendChild(tabBtn);
    });

    contentEl.appendChild(tabsBar);

    if (activeVehicleTab === "Auto" && !activeVehicleSubFilter) {
        renderAutoSubcategoryMenu(categoryId, items);
        return;
    }

    if (activeVehicleTab === "Auto" && activeVehicleSubFilter) {
        tabsBar.classList.add('hidden');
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
        tabsBar.classList.add('hidden');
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
        const val = document.createElement('span');
        val.className = 'veh-spec-value';
        row.appendChild(lbl);
        row.appendChild(val);
        return { row, val };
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
        const n = item.name?.[currentLang] || item.name?.it || '';
        return !n.trim();
    }

    function selectVehicleAt(idx, shouldScroll = false) {
        if (!subItems.length) {
            vehTitle.textContent = '—';
            vehBadges.innerHTML = '';
            editionNote.textContent = '';
            vehDesc.textContent = '';
            classSpec.val.textContent = '—';
            periodSpec.val.textContent = '—';
            shopSpec.val.textContent = '—';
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
            vehTitle.textContent = currentLang === 'it' ? 'ELEMENTO NON SCOPERTO' : 'UNDISCOVERED ITEM';
            vehBadges.innerHTML = '';
            vehDesc.textContent = currentLang === 'it'
                ? 'Scopri questo elemento per ottenere più dettagli.'
                : 'Discover this item to view more details.';
            classSpec.val.textContent = '—';
            periodSpec.val.textContent = '—';
            shopSpec.val.textContent = '—';
            discStatus.textContent = currentLang === 'it' ? 'NO' : 'NO';
        } else {
            vehTitle.textContent = (item.name?.[currentLang] || item.name?.it || '').toUpperCase();
            renderVehicleEditionBadges(vehBadges, item, editionNote);
            vehDesc.textContent = item.description?.[currentLang] || item.description?.it || '';

            const clsVal = typeof item.class === 'object'
                ? (item.class?.[currentLang] || item.class?.it)
                : (item.class || config.defaultClass);
            const perVal = typeof item.period === 'object'
                ? (item.period?.[currentLang] || item.period?.it)
                : (item.period || '—');
            const shpVal = typeof item.workshop === 'object'
                ? (item.workshop?.[currentLang] || item.workshop?.it)
                : (item.workshop || '—');

            classSpec.val.textContent = (clsVal || '—').toUpperCase();
            periodSpec.val.textContent = (perVal || '—').toUpperCase();
            shopSpec.val.textContent = (shpVal || '—').toUpperCase();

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
        localStorage.setItem('gta6_progress', JSON.stringify(savedProgress));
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

        if (locked) {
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

    leftCol.appendChild(breadcrumb);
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
        infoDesc.textContent = meta
            ? (meta.description[currentLang] || meta.description.it)
            : '';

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

    const hasSubcategories = items.some(item => item.category);

    if (hasSubcategories) {
        const groups = {};
        items.forEach(item => {
            const groupName = item.category
                ? (item.category[currentLang] || item.category['it'])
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

        const name = item.name[currentLang] || item.name['it'];
        const desc = item.description ? (item.description[currentLang] || item.description['it']) : '';

        card.innerHTML = `
            <input type="checkbox" ${isChecked ? 'checked' : ''}>
            <div>
                <div class="item-title">${name}</div>
                ${desc ? `<div class="item-sub">${desc}</div>` : ''}
            </div>
        `;

        card.addEventListener('click', (e) => {
            const checkbox = card.querySelector('input[type="checkbox"]');
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
            }
            savedProgress[categoryId][itemId] = checkbox.checked;
            localStorage.setItem('gta6_progress', JSON.stringify(savedProgress));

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

init();