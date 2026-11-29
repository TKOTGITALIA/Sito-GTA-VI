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
        setTimeout(syncScrollbarFromCarousel, 0);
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

    try {
        const response = await fetch(`data/${category.file}`);
        if (!response.ok) throw new Error('File non trovato');
        const data = await response.json();

        if (category.id === 'veicoli') {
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

    const grouped = {};
    items.forEach(item => {
        const catKey = item.category || 'Altro';
        const subKey = item.subcategory || 'Generale';

        if (!grouped[catKey]) grouped[catKey] = {};
        if (!grouped[catKey][subKey]) grouped[catKey][subKey] = [];
        grouped[catKey][subKey].push(item);
    });

    const orderedCategories = [
        ...Object.keys(VEHICLE_STRUCTURE),
        ...Object.keys(grouped).filter(k => !VEHICLE_STRUCTURE[k])
    ];

    orderedCategories.forEach(catKey => {
        const subMap = grouped[catKey];
        if (!subMap) return;

        const catSection = document.createElement('section');
        catSection.className = 'vehicle-category-section';

        const catTitle = document.createElement('h2');
        catTitle.className = 'vehicle-category-title';
        catTitle.textContent = translateVehicleCategory(catKey);
        catSection.appendChild(catTitle);

        const definedSubs = VEHICLE_STRUCTURE[catKey] || [];
        const orderedSubs = [
            ...definedSubs,
            ...Object.keys(subMap).filter(s => !definedSubs.includes(s))
        ];

        orderedSubs.forEach(subKey => {
            const subItems = subMap[subKey];
            if (!subItems || subItems.length === 0) return;

            const subSection = document.createElement('div');
            subSection.className = 'subcategory-section';

            const subTitle = document.createElement('h3');
            subTitle.className = 'subcategory-title';
            subTitle.textContent = `${translateVehicleSubcategory(subKey)} (${subItems.length})`;
            subSection.appendChild(subTitle);

            const grid = createItemsGrid(categoryId, subItems, items);
            subSection.appendChild(grid);
            catSection.appendChild(subSection);
        });

        contentEl.appendChild(catSection);
    });

    updateCategoryStats(categoryId, items);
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

const prevBtnEl = document.getElementById('nav-prev-btn');
const nextBtnEl = document.getElementById('nav-next-btn');

function updateNavArrows() {
    if (!prevBtnEl || !nextBtnEl) return;
    prevBtnEl.disabled = activeIndex <= 0;
    nextBtnEl.disabled = activeIndex >= CATEGORIES.length - 1;
}

init();