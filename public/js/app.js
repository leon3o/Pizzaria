(() => {
    'use strict';

    const menu = JSON.parse(document.getElementById('pizzeria-menu').textContent);

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const screens = $$('.screen');
    const topbar = $('#topbar');
    const stepNodes = $$('#steps li');

    const pizza = $('#pizza');
    const pizzaCrust = $('#pizza-crust');
    const pizzaCrustEdge = $('#pizza-crust-edge');
    const pizzaTop = $('#pizza-top');
    const pizzaDoughTex = $('#pizza-dough-tex');
    const pizzaRimLine = $('#pizza-rim-line');
    const doughClipPath = $('#dough-clip-path');
    const pizzaSauceGroup = $('#pizza-sauce-group');
    const pizzaSauce = $('#pizza-sauce');
    const pizzaSauceGloss = $('#pizza-sauce-gloss');
    const pizzaSauceTex = $('#pizza-sauce-tex');
    const pizzaCheese = $('#pizza-cheese');
    const pizzaToppings = $('#pizza-toppings');
    const pizzaRegion = $('#pizza-region');
    const pizzaCuts = $('#pizza-cuts');

    const station = $('.station');
    const ring = $('#ring');
    const slotBuild = $('#slot-build');
    const slotCut = $('#slot-cut');
    const slotOven = $('#slot-oven');
    const portionPanel = $('#portion');
    const portionOptions = $('.portion__options', portionPanel);

    const nameInput = $('#input-name');
    const tableInput = $('#input-table');
    const startBtn = $('#start-btn');
    const buildChip = $('#build-chip');
    const buildNext = $('#build-next');
    const cutChip = $('#cut-chip');
    const cutNext = $('#cut-next');
    const cutCounter = $('#cut-counter');
    const cutOptions = $('#cut-options');

    /* The kitchen does the cutting; the guest only picks the pattern. */
    const CUT_OPTIONS = {
        whole: { label: 'Utuh', pieces: 1, angles: [], chip: 'Tidak dipotong · pizza utuh' },
        line: { label: 'Garis', pieces: 2, angles: [0], chip: 'Garis · 2 potong' },
        cross: { label: 'Silang', pieces: 4, angles: [-45, 45], chip: 'Silang · 4 potong' },
        plus: { label: 'Plus', pieces: 4, angles: [0, 90], chip: 'Plus · 4 potong' },
        'cross-plus': { label: 'Silang + plus', pieces: 8, angles: [-45, 45, 0, 90], chip: 'Silang + plus · 8 potong' },
    };

    const MAX_PIECES = 64;

    /* Positions are [angle in degrees, radius as a fraction of the sauce]. */
    const PORTIONS = {
        full: {
            label: 'Full',
            max: 8,
            name: 'seluruh pizza',
            wedge: null,
            slots: [[-90, .7], [-45, .7], [0, .7], [45, .7], [90, .7], [135, .7], [180, .7], [225, .7]],
        },
        left: {
            label: 'Setengah kiri',
            max: 4,
            name: 'setengah kiri',
            wedge: [90, 270],
            slots: [[130, .68], [160, .72], [200, .72], [230, .68]],
        },
        right: {
            label: 'Setengah kanan',
            max: 4,
            name: 'setengah kanan',
            wedge: [-90, 90],
            slots: [[-50, .68], [-20, .72], [20, .72], [50, .68]],
        },
        'quarter-tl': {
            label: '¼ kiri atas',
            max: 3,
            name: 'seperempat kiri atas',
            wedge: [180, 270],
            slots: [[196, .68], [225, .74], [252, .68]],
        },
        'quarter-tr': {
            label: '¼ kanan atas',
            max: 3,
            name: 'seperempat kanan atas',
            wedge: [270, 360],
            slots: [[288, .68], [315, .74], [344, .68]],
        },
        'quarter-bl': {
            label: '¼ kiri bawah',
            max: 3,
            name: 'seperempat kiri bawah',
            wedge: [90, 180],
            slots: [[108, .68], [135, .74], [162, .68]],
        },
        'quarter-br': {
            label: '¼ kanan bawah',
            max: 3,
            name: 'seperempat kanan bawah',
            wedge: [0, 90],
            slots: [[18, .68], [45, .74], [72, .68]],
        },
    };

    /* How much surface detail each dough carries. */
    const DOUGH_TEXTURE = {
        traditional: { flour: 0.55, blisters: 0.5, char: 0.3 },
        crispy: { flour: 0.4, blisters: 0.7, char: 0.65 },
        thick: { flour: 0.3, blisters: 0.85, char: 0.3 },
        stuffed: { flour: 0.25, blisters: 0.5, char: 0.25 },
    };

    const state = {
        screen: 'home',
        stage: 'dough',
        portion: 'full',
        name: '',
        table: '',
        code: '',
        dough: null,
        sauce: null,
        cheese: null,
        toppings: [],
        cut: null,
    };

    const STAGES = {
        dough: {
            step: 'Tahap 1 · Adonan',
            title: 'Pilih adonan pizza',
            sub: 'Pilih satu adonan sebagai dasar pizza.',
            next: 'Lanjut ke Saus',
            items: () => menu.doughs,
        },
        sauce: {
            step: 'Tahap 2 · Saus',
            title: 'Pilih saus',
            sub: 'Saus dioleskan ke adonan sebelum keju ditabur.',
            next: 'Lanjut ke Keju',
            items: () => menu.sauces,
        },
        cheese: {
            step: 'Tahap 3 · Keju',
            title: 'Pilih keju',
            sub: 'Setelah keju, topping akan muncul mengelilingi pizza.',
            next: 'Lanjut ke Topping',
            items: () => menu.cheeses,
        },
        topping: {
            step: 'Tahap 4 · Topping',
            title: 'Tambahkan topping',
            sub: 'Pilih minimal satu topping (porsi apa saja), lalu Lanjut. Satu klik menaruh satu porsi penuh; klik kanan mengurangi.',
            next: 'Lanjut ke Pemotongan',
            items: () => menu.toppings,
        },
    };

    const STEP_FOR_SCREEN = { build: 'build', cut: 'cut', oven: 'oven', wait: 'oven', serve: 'serve' };
    const STEP_ORDER = ['build', 'cut', 'oven', 'serve'];

    const WAIT_TOTAL = 8000;
    const WAIT_STEPS = [
        [0, 'Chef memasukkan pizza ke tungku kayu…'],
        [0.28, 'Keju meleleh, pinggiran mulai keemasan…'],
        [0.56, 'Aroma topping panggang mulai tercium…'],
        [0.8, 'Pizza dikeluarkan, dipotong, lalu ditata di box…'],
    ];

    let ovenTimer = null;
    let waitTimer = null;
    let flashTimer = null;
    let dragState = null;
    let trayDrag = null;
    let trayMode = false;
    let lastDragEnd = 0;

    /* ------------------------------------------------------------- helpers */

    const escapeHtml = (value) =>
        String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        }[char]));

    const toppingDef = (id) => menu.toppings.find((item) => item.id === id);

    const toppingCount = (id) => state.toppings.filter((piece) => piece.id === id).length;

    const piecesOf = (id) => state.toppings.filter((piece) => piece.id === id);

    /* Every topping keeps its own portion, so a half portion only affects that topping. */
    const toppingPortion = (id) => {
        const [piece] = piecesOf(id);
        return piece ? piece.portion : null;
    };

    const toppingMax = (id) => PORTIONS[toppingPortion(id) || state.portion].max;

    const clampChannel = (value) => Math.max(0, Math.min(255, Math.round(value)));

    function shade(hex, amount) {
        const raw = hex.replace('#', '');
        const full = raw.length === 3 ? raw.split('').map((char) => char + char).join('') : raw;
        const num = parseInt(full, 16);
        const channels = [(num >> 16) & 255, (num >> 8) & 255, num & 255];
        const mixed = channels.map((channel) => (amount >= 0
            ? channel + (255 - channel) * amount
            : channel * (1 + amount)));
        return '#' + mixed.map((channel) => clampChannel(channel).toString(16).padStart(2, '0')).join('');
    }

    function setStops(selector, colors) {
        $$(`${selector} stop`).forEach((stop, index) => {
            if (colors[index]) stop.setAttribute('stop-color', colors[index]);
        });
    }

    function seedFrom(text) {
        let hash = 2166136261;
        for (let index = 0; index < text.length; index += 1) {
            hash ^= text.charCodeAt(index);
            hash = Math.imul(hash, 16777619);
        }
        return (Math.abs(hash) % 100000) + 1;
    }

    function rngFrom(seed) {
        let value = seed % 2147483647;
        if (value <= 0) value += 2147483646;
        return () => {
            value = (value * 16807) % 2147483647;
            return (value - 1) / 2147483646;
        };
    }

    /* Smooth closed blob so dough and sauce never look like flat circles. */
    function blobPath(radius, wobble, seed, cx = 100, cy = 100, points = 18) {
        const rnd = rngFrom(seed);
        const coords = [];

        for (let index = 0; index < points; index += 1) {
            const angle = (index / points) * Math.PI * 2;
            const distance = radius * (1 + (rnd() - 0.5) * 2 * wobble);
            coords.push([cx + Math.cos(angle) * distance, cy + Math.sin(angle) * distance]);
        }

        let path = `M ${coords[0][0].toFixed(1)} ${coords[0][1].toFixed(1)}`;
        for (let index = 0; index < points; index += 1) {
            const prev = coords[(index - 1 + points) % points];
            const current = coords[index];
            const next = coords[(index + 1) % points];
            const after = coords[(index + 2) % points];
            const c1x = current[0] + (next[0] - prev[0]) / 6;
            const c1y = current[1] + (next[1] - prev[1]) / 6;
            const c2x = next[0] - (after[0] - current[0]) / 6;
            const c2y = next[1] - (after[1] - current[1]) / 6;
            path += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${next[0].toFixed(1)} ${next[1].toFixed(1)}`;
        }

        return `${path} Z`;
    }

    function pizzaRadii() {
        const crust = state.dough ? state.dough.crust : 18;
        const topR = 94 - crust * 0.52;

        return {
            outerR: 94,
            topR,
            /* Sauce now reaches almost to the rim instead of a small disc in the middle. */
            sauceR: topR - 3.5,
        };
    }

    function toppingSummary() {
        const counts = new Map();
        state.toppings.forEach((piece) => counts.set(piece.id, (counts.get(piece.id) || 0) + 1));
        return Array.from(counts.entries())
            .map(([id, count]) => {
                const def = toppingDef(id);
                return `${def ? def.name : id} ×${count}`;
            })
            .join(', ');
    }

    function portionSummary() {
        if (!state.toppings.length) return '—';

        const groups = new Map();
        state.toppings.forEach((piece) => {
            const label = PORTIONS[piece.portion].label;
            const def = toppingDef(piece.id);
            if (!groups.has(label)) groups.set(label, new Set());
            groups.get(label).add(def ? def.name : piece.id);
        });

        return Array.from(groups.entries())
            .map(([label, names]) => `${label}: ${Array.from(names).join(', ')}`)
            .join(' · ');
    }

    function summaryRows() {
        return [
            ['Nama', escapeHtml(state.name)],
            ['Meja', 'No. ' + escapeHtml(state.table)],
            ['Adonan', state.dough ? state.dough.name : '—'],
            ['Saus', state.sauce ? state.sauce.name : '—'],
            ['Keju', state.cheese ? state.cheese.name : '—'],
            ['Porsi', portionSummary()],
            ['Topping', toppingSummary() || 'Tanpa topping'],
            ['Potongan', cutChoice() ? `${cutChoice().pieces} potong · ${cutChoice().label}` : 'Tidak dipotong'],
        ];
    }

    /* -------------------------------------------------------------- screens */

    function showScreen(name) {
        state.screen = name;
        screens.forEach((screen) => screen.classList.toggle('is-active', screen.dataset.screen === name));
        topbar.hidden = name === 'home';
        updateSteps();

        const slot = { build: slotBuild, cut: slotCut, oven: slotOven }[name];
        if (slot && pizza.parentElement !== slot) {
            slot.appendChild(pizza);
        }

        if (name === 'build') {
            renderRing();
        }

        if (name === 'cut') {
            renderCutOptions();
            updateCutUI();
        }

        renderRegion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateSteps() {
        const current = STEP_FOR_SCREEN[state.screen] || null;
        const activeIndex = STEP_ORDER.indexOf(current);

        stepNodes.forEach((node) => {
            const index = STEP_ORDER.indexOf(node.dataset.step);
            node.classList.toggle('is-active', index === activeIndex);
            node.classList.toggle('is-done', activeIndex >= 0 && index < activeIndex);
        });
    }

    /* ---------------------------------------------------------- build stage */

    function syncBuild() {
        const stage = STAGES[state.stage];

        $('#build-step').textContent = stage.step;
        $('#build-title').textContent = stage.title;
        $('#build-sub').textContent = stage.sub;
        buildChip.textContent = chipLabel();
        buildNext.textContent = stage.next;
        buildNext.disabled = !stageComplete();

        renderPortion();
        renderRegion();
    }

    function chipLabel() {
        switch (state.stage) {
            case 'dough':
                return state.dough ? `${state.dough.name} · ${state.dough.note}` : 'Belum ada pilihan';
            case 'sauce':
                return state.sauce ? `${state.sauce.name} · ${state.sauce.note}` : 'Belum ada pilihan';
            case 'cheese':
                return state.cheese ? `${state.cheese.name} · ${state.cheese.note}` : 'Belum ada pilihan';
            default: {
                const pieces = state.toppings.length;
                const portion = PORTIONS[state.portion];
                if (!pieces) return `${portion.label} · 1 klik = ${portion.max} potong`;
                const unique = new Set(state.toppings.map((piece) => piece.id)).size;
                return `${unique} topping · ${pieces} potong`;
            }
        }
    }

    function stageComplete() {
        if (state.stage === 'dough') return Boolean(state.dough);
        if (state.stage === 'sauce') return Boolean(state.sauce);
        if (state.stage === 'cheese') return Boolean(state.cheese);

        /* At least one piece of any topping, in any porsi, before cutting. */
        if (state.stage === 'topping') return state.toppings.length > 0;

        return true;
    }

    function refreshBuild() {
        syncBuild();
        renderRing();
    }

    function renderPortion() {
        const visible = state.stage === 'topping';
        portionPanel.hidden = !visible;
        if (!visible) return;

        $$('.portion__btn', portionPanel).forEach((button) => {
            const active = button.dataset.portion === state.portion;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        /* Keep the chosen porsi in view instead of leaving it half cut off. */
        const active = $('.portion__btn.is-active', portionOptions);
        if (active) {
            const rowRect = portionOptions.getBoundingClientRect();
            const buttonRect = active.getBoundingClientRect();

            if (buttonRect.left < rowRect.left) {
                portionOptions.scrollLeft -= rowRect.left - buttonRect.left + 8;
            } else if (buttonRect.right > rowRect.right) {
                portionOptions.scrollLeft += buttonRect.right - rowRect.right + 8;
            }
        }

        syncScrollEdges(portionOptions, true);
    }

    /* Only changes the portion for toppings added next; placed toppings keep theirs. */
    function setPortion(key) {
        if (!PORTIONS[key] || key === state.portion) return;
        state.portion = key;
        syncBuild();
    }

    function isSelected(item) {
        if (state.stage === 'dough') return Boolean(state.dough) && state.dough.id === item.id;
        if (state.stage === 'sauce') return Boolean(state.sauce) && state.sauce.id === item.id;
        if (state.stage === 'cheese') return Boolean(state.cheese) && state.cheese.id === item.id;
        return toppingCount(item.id) > 0;
    }

    function sauceFleckColor(sauce) {
        if (sauce.texture === 'herb') return '#4d7a31';
        if (sauce.texture === 'pepper') return '#3a2b1e';
        return '#7d1c0c';
    }

    function artFor(item) {
        if (state.stage === 'dough') {
            const innerR = (17.6 - item.crust * 0.42).toFixed(1);
            return `<svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="17.6" fill="${item.rim}"/>
                <circle cx="20" cy="20" r="${innerR}" fill="${item.base}"/>
                <circle cx="20" cy="20" r="${innerR}" fill="none" stroke="${shade(item.rim, -0.08)}" stroke-width=".9" opacity=".65"/>
                <circle cx="13.6" cy="12.6" r="2.1" fill="#fff7e6" opacity=".32"/>
                <circle cx="26" cy="16.4" r="1.5" fill="#fff7e6" opacity=".26"/>
                <circle cx="24.4" cy="28" r="1.9" fill="${shade(item.rim, -0.16)}" opacity=".35"/>
                <circle cx="14.4" cy="25.6" r="1.2" fill="${shade(item.rim, -0.16)}" opacity=".3"/>
            </svg>`;
        }

        if (state.stage === 'sauce') {
            const fleck = sauceFleckColor(item);
            return `<svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="17" fill="${item.color}"/>
                <circle cx="20" cy="20" r="17" fill="none" stroke="${shade(item.color, -0.2)}" stroke-width="1.2"/>
                <ellipse cx="14" cy="13" rx="5.2" ry="3.2" fill="#ffffff" opacity=".2"/>
                <ellipse cx="17.6" cy="26.4" rx="3" ry="1.6" fill="${shade(item.color, -0.14)}" opacity=".45"/>
                <circle cx="23.4" cy="16" r="1" fill="${fleck}" opacity=".75"/>
                <circle cx="17.6" cy="22.4" r=".8" fill="${fleck}" opacity=".6"/>
                <circle cx="26" cy="23.6" r=".7" fill="${fleck}" opacity=".55"/>
            </svg>`;
        }

        if (state.stage === 'cheese') {
            return `<svg viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="17" fill="${item.color}"/>
                <circle cx="20" cy="20" r="17" fill="none" stroke="${item.accent}" stroke-width="1.2"/>
                <circle cx="15" cy="15" r="3.2" fill="${shade(item.color, 0.18)}" opacity=".7"/>
                <circle cx="25" cy="21" r="2.6" fill="${shade(item.color, -0.08)}" opacity=".55"/>
                <circle cx="17.6" cy="26.6" r="2" fill="${shade(item.toast, -0.04)}" opacity=".4"/>
                <ellipse cx="13" cy="11" rx="4" ry="2.6" fill="#ffffff" opacity=".18"/>
            </svg>`;
        }

        return `<svg viewBox="0 0 32 32"><use href="#tope-${item.id}"/></svg>`;
    }

    function binButton(item, size) {
        const button = document.createElement('button');
        const count = state.stage === 'topping' ? toppingCount(item.id) : 0;

        button.type = 'button';
        button.className = `ring-item${isSelected(item) ? ' is-selected' : ''}`;
        button.dataset.id = item.id;
        button.style.setProperty('--size', `${size}px`);
        button.setAttribute('aria-pressed', isSelected(item) ? 'true' : 'false');
        button.innerHTML = `
            <span class="ring-item__art">
                ${artFor(item)}
                ${count > 0 ? `<span class="ring-item__count">${count}</span>` : ''}
            </span>
            <span class="ring-item__label">${item.name}</span>
        `;

        return button;
    }

    function renderRing() {
        const items = STAGES[state.stage].items();
        const width = station.clientWidth;

        if (!width) return;

        /* Too many bins for a ring: lay them out as a swipeable tray instead. */
        const tray = items.length > 8 && width < 520;
        trayMode = tray;
        station.classList.toggle('is-tray', tray);

        if (!tray) {
            trayDrag = null;
            ring.classList.remove('is-grabbing');
            syncScrollEdges(ring, false);
        }

        if (tray) {
            slotBuild.style.width = '';
            ring.innerHTML = '';
            items.forEach((item) => ring.appendChild(binButton(item, 58)));
            syncScrollEdges(ring, true);
            return;
        }

        const twoRings = items.length > 6;
        const size = Math.round(twoRings
            ? Math.min(100, Math.max(46, width * 0.118))
            : Math.min(100, Math.max(62, width * 0.15)));

        /* Leave room for the caption under each bin so nothing spills onto the footer. */
        const outer = width / 2 - size * 0.62;
        let inner = outer;
        let pizzaWidth;

        if (twoRings) {
            inner = outer - size * 1.18;
            pizzaWidth = Math.max(100, Math.min(width * 0.36, (inner - size * 0.55) * 2 - 10));
        } else {
            pizzaWidth = Math.max(140, width * 0.44);
        }

        slotBuild.style.width = `${Math.round(pizzaWidth)}px`;
        ring.innerHTML = '';

        const groups = twoRings
            ? [items.filter((_, index) => index % 2 === 0), items.filter((_, index) => index % 2 === 1)]
            : [items];
        const radii = twoRings ? [outer, inner] : [outer];

        groups.forEach((group, groupIndex) => {
            const radius = radii[groupIndex];
            const step = 360 / group.length;
            const start = -90 + (groupIndex === 1 ? step / 2 : 0);

            group.forEach((item, index) => {
                const angle = ((start + step * index) * Math.PI) / 180;
                const button = binButton(item, size);

                button.style.left = `${(width / 2 + Math.cos(angle) * radius).toFixed(1)}px`;
                button.style.top = `${(width / 2 + Math.sin(angle) * radius).toFixed(1)}px`;

                ring.appendChild(button);
            });
        });
    }

    function refreshBadges() {
        $$('.ring-item', ring).forEach((button) => {
            const count = toppingCount(button.dataset.id);
            const art = $('.ring-item__art', button);
            let badge = $('.ring-item__count', art);

            if (count > 0) {
                if (!badge) {
                    badge = document.createElement('span');
                    badge.className = 'ring-item__count';
                    art.appendChild(badge);
                }
                badge.textContent = count;
                button.classList.add('is-selected');
                button.setAttribute('aria-pressed', 'true');
            } else if (badge) {
                badge.remove();
                button.classList.remove('is-selected');
                button.setAttribute('aria-pressed', 'false');
            }
        });
    }

    function flash(message) {
        clearTimeout(flashTimer);
        buildChip.textContent = message;
        buildChip.classList.add('is-flash');
        flashTimer = setTimeout(() => {
            buildChip.classList.remove('is-flash');
            syncBuild();
        }, 1600);
    }

    /* ------------------------------------------------------------ pizza art */

    function renderBase() {
        const dough = state.dough;
        const id = dough ? dough.id : 'plain';
        const base = dough ? dough.base : '#e9b06a';
        const rim = dough ? dough.rim : '#c8832f';
        const { outerR, topR } = pizzaRadii();
        const seed = seedFrom(id);
        const outerPath = blobPath(outerR, 0.016, seed);
        const topPath = blobPath(topR, 0.022, seed + 11, 100, 100, 22);

        pizzaCrust.setAttribute('d', outerPath);
        pizzaCrustEdge.setAttribute('d', outerPath);
        pizzaTop.setAttribute('d', topPath);
        pizzaRimLine.setAttribute('d', topPath);
        doughClipPath.setAttribute('d', topPath);

        setStops('#doughGrad', [shade(base, 0.34), shade(base, 0.16), base, shade(rim, 0)]);
        setStops('#crustGrad', [shade(base, 0.44), shade(base, 0.14), shade(rim, -0.04), shade(rim, -0.38)]);

        const texture = DOUGH_TEXTURE[id] || DOUGH_TEXTURE.traditional;
        const rnd = rngFrom(seed + 3);
        let html = '';

        if (dough) {
            for (let index = 0; index < 5; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = Math.sqrt(rnd()) * topR * 0.83;
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                const rx = 6 + rnd() * 9;
                html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * (0.5 + rnd() * 0.6)).toFixed(1)}" fill="#fffaf0" opacity="${(0.09 + rnd() * 0.09).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
            }

            const flourCount = Math.round(18 + texture.flour * 22);
            for (let index = 0; index < flourCount; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = Math.sqrt(rnd()) * topR * 0.95;
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                const rx = 1.6 + rnd() * 5.4;
                const ry = rx * (0.45 + rnd() * 0.6);
                html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#fffaf0" opacity="${(0.1 + rnd() * 0.16).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
            }

            const blisterCount = Math.round(10 + texture.blisters * 20);
            for (let index = 0; index < blisterCount; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = topR + (outerR - topR) * (0.16 + rnd() * 0.72);
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                const radius = 1.6 + rnd() * 4.6;
                html += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(1)}" fill="${shade(base, 0.3)}" stroke="${shade(rim, -0.16)}" stroke-width=".7" opacity="${(0.42 + rnd() * 0.28).toFixed(2)}"/>`;
                html += `<circle cx="${(x - radius * 0.28).toFixed(1)}" cy="${(y - radius * 0.34).toFixed(1)}" r="${(radius * 0.4).toFixed(1)}" fill="#fffdf3" opacity=".34"/>`;
            }

            for (let index = 0; index < 9; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = topR + (outerR - topR) * (0.1 + rnd() * 0.8);
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                const rx = 3 + rnd() * 7;
                html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * (0.35 + rnd() * 0.5)).toFixed(1)}" fill="${shade(rim, -0.06)}" opacity="${(0.1 + rnd() * 0.16).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
            }

            const charCount = Math.round(8 + texture.char * 28);
            for (let index = 0; index < charCount; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = Math.sqrt(rnd()) * outerR * 0.98;
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                html += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.5 + rnd() * 1.1).toFixed(1)}" fill="#6d3f12" opacity="${(0.1 + rnd() * 0.2).toFixed(2)}"/>`;
            }

            if (id === 'stuffed') {
                const mid = (outerR + topR) / 2;
                html += `<circle cx="100" cy="100" r="${mid.toFixed(1)}" fill="none" stroke="#f9e8bb" stroke-width="${((outerR - topR) * 0.6).toFixed(1)}" opacity=".42"/>`;
                html += `<circle cx="100" cy="100" r="${(mid + (outerR - topR) * 0.16).toFixed(1)}" fill="none" stroke="#fff6dc" stroke-width="1.4" stroke-dasharray="2 5" opacity=".65"/>`;
            }
        }

        pizzaDoughTex.innerHTML = html;
    }

    function renderSauce() {
        const sauce = state.sauce;

        if (!sauce) {
            pizzaSauceGroup.style.opacity = '0';
            return;
        }

        const { sauceR } = pizzaRadii();
        const seed = seedFrom(sauce.id);
        const rnd = rngFrom(seed + 9);

        pizzaSauce.setAttribute('d', blobPath(sauceR, 0.03, seed));
        pizzaSauce.setAttribute('fill', 'url(#sauceGrad)');
        setStops('#sauceGrad', [shade(sauce.color, 0.24), shade(sauce.color, 0.08), sauce.color, shade(sauce.accent, -0.08)]);
        pizzaSauceGloss.setAttribute('d', blobPath(sauceR * 0.58, 0.16, seed + 5, 86, 82, 12));

        let html = '';

        for (let index = 0; index < 12; index += 1) {
            const angle = rnd() * Math.PI * 2;
            const distance = Math.sqrt(rnd()) * sauceR * 0.86;
            const x = 100 + Math.cos(angle) * distance;
            const y = 100 + Math.sin(angle) * distance;
            const rx = sauceR * (0.07 + rnd() * 0.11);
            html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * (0.5 + rnd() * 0.6)).toFixed(1)}" fill="${shade(sauce.color, -0.13)}" opacity="${(0.16 + rnd() * 0.16).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }

        const fleck = sauceFleckColor(sauce);
        const fleckCount = sauce.texture === 'pepper' ? 34 : 24;
        for (let index = 0; index < fleckCount; index += 1) {
            const angle = rnd() * Math.PI * 2;
            const distance = Math.sqrt(rnd()) * sauceR * 0.92;
            const x = 100 + Math.cos(angle) * distance;
            const y = 100 + Math.sin(angle) * distance;
            const size = 0.5 + rnd() * 1.4;
            html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${size.toFixed(1)}" ry="${(size * 0.62).toFixed(1)}" fill="${fleck}" opacity="${(0.3 + rnd() * 0.3).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }

        if (sauce.texture === 'herb') {
            for (let index = 0; index < 7; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = Math.sqrt(rnd()) * sauceR * 0.8;
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                html += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q3 -3 6 -1 q-2.4 3.2 -6 1z" fill="#3f6b24" opacity="${(0.35 + rnd() * 0.25).toFixed(2)}" transform="rotate(${(rnd() * 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
            }
        }

        pizzaSauceTex.innerHTML = html;
        pizzaSauceGroup.style.opacity = '1';
    }

    function renderCheese() {
        const cheese = state.cheese;

        if (!cheese) {
            pizzaCheese.innerHTML = '';
            pizzaCheese.style.opacity = '0';
            return;
        }

        const { sauceR } = pizzaRadii();
        const seed = seedFrom(cheese.id);
        const rnd = rngFrom(seed + 17);

        setStops('#cheeseGrad', [shade(cheese.color, 0.18), cheese.color, shade(cheese.color, -0.1)]);

        let html = `<path d="${blobPath(sauceR * 0.96, 0.04, seed)}" fill="url(#cheeseGrad)" opacity=".9"/>`;

        for (let index = 0; index < 9; index += 1) {
            const angle = rnd() * Math.PI * 2;
            const distance = Math.sqrt(rnd()) * sauceR * 0.62;
            const x = 100 + Math.cos(angle) * distance;
            const y = 100 + Math.sin(angle) * distance;
            const rx = sauceR * (0.14 + rnd() * 0.18);
            html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * (0.65 + rnd() * 0.5)).toFixed(1)}" fill="${shade(cheese.color, 0.12)}" opacity="${(0.35 + rnd() * 0.3).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }

        for (let index = 0; index < 6; index += 1) {
            const angle = rnd() * Math.PI * 2;
            const distance = sauceR * (0.45 + rnd() * 0.42);
            const x = 100 + Math.cos(angle) * distance;
            const y = 100 + Math.sin(angle) * distance;
            const radius = sauceR * (0.06 + rnd() * 0.1);
            html += `<path d="${blobPath(radius, 0.2, seed + index * 7, x, y, 9)}" fill="${shade(cheese.color, -0.14)}" opacity="${(0.2 + rnd() * 0.2).toFixed(2)}"/>`;
        }

        for (let index = 0; index < 12; index += 1) {
            const angle = rnd() * Math.PI * 2;
            const distance = Math.sqrt(rnd()) * sauceR * 0.88;
            const x = 100 + Math.cos(angle) * distance;
            const y = 100 + Math.sin(angle) * distance;
            html += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(1 + rnd() * 3.4).toFixed(1)}" ry="${(0.8 + rnd() * 2).toFixed(1)}" fill="${shade(cheese.toast, -0.05)}" opacity="${(0.16 + rnd() * 0.22).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }

        if (state.sauce) {
            for (let index = 0; index < 7; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = sauceR * (0.6 + rnd() * 0.34);
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                html += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2.4 + rnd() * 3.6).toFixed(1)}" fill="${shade(state.sauce.color, -0.02)}" opacity=".4"/>`;
            }

            for (let index = 0; index < 9; index += 1) {
                const angle = rnd() * Math.PI * 2;
                const distance = sauceR * (0.72 + rnd() * 0.2);
                const x = 100 + Math.cos(angle) * distance;
                const y = 100 + Math.sin(angle) * distance;
                html += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.4 + rnd() * 2.4).toFixed(1)}" fill="${shade(state.sauce.color, 0.06)}" opacity=".45"/>`;
            }
        }

        html += `<ellipse cx="86" cy="80" rx="${(sauceR * 0.42).toFixed(1)}" ry="${(sauceR * 0.3).toFixed(1)}" fill="#ffffff" opacity=".12"/>`;

        pizzaCheese.innerHTML = html;
        pizzaCheese.style.opacity = '1';
    }

    function slotPoint(def, portionKey, slotIndex, sauceR) {
        const portion = PORTIONS[portionKey] || PORTIONS.full;
        const slots = portion.slots;
        const toppingIndex = menu.toppings.indexOf(def);
        const [angle, factor] = slots[slotIndex % slots.length];
        const shift = ((toppingIndex * 17) % 19) - 9;
        const spread = 0.9 + (toppingIndex % 3) * 0.05;
        const distance = sauceR * factor * spread;
        const radians = ((angle + shift) * Math.PI) / 180;

        return {
            x: 100 + Math.cos(radians) * distance,
            y: 100 + Math.sin(radians) * distance,
            rot: (toppingIndex * 47 + slotIndex * 61) % 360,
        };
    }

    function renderToppings() {
        const { sauceR } = pizzaRadii();

        pizzaToppings.innerHTML = state.toppings
            .map((piece, index) => {
                const def = toppingDef(piece.id);
                if (!def) return '';
                const point = slotPoint(def, piece.portion, piece.slot, sauceR);
                const size = def.size || 16;
                return `<g class="pizza-topping" data-piece="${index}" transform="translate(${point.x.toFixed(1)} ${point.y.toFixed(1)}) rotate(${point.rot})"><use href="#tope-${piece.id}" x="${(-size / 2).toFixed(1)}" y="${(-size / 2).toFixed(1)}" width="${size}" height="${size}"/></g>`;
            })
            .join('');
    }

    function renderRegion() {
        const portion = PORTIONS[state.portion];
        const visible = state.screen === 'build' && state.stage === 'topping' && Boolean(portion.wedge);

        if (!visible) {
            pizzaRegion.setAttribute('opacity', '0');
            return;
        }

        const { sauceR } = pizzaRadii();
        const [start, end] = portion.wedge;
        const radius = sauceR * 0.99;
        const from = (start * Math.PI) / 180;
        const to = (end * Math.PI) / 180;
        const x1 = 100 + Math.cos(from) * radius;
        const y1 = 100 + Math.sin(from) * radius;
        const x2 = 100 + Math.cos(to) * radius;
        const y2 = 100 + Math.sin(to) * radius;
        const large = end - start > 180 ? 1 : 0;

        pizzaRegion.setAttribute('d', `M100 100 L${x1.toFixed(1)} ${y1.toFixed(1)} A${radius.toFixed(1)} ${radius.toFixed(1)} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`);
        pizzaRegion.setAttribute('opacity', '1');
    }

    function renderPizza() {
        renderBase();
        renderSauce();
        renderCheese();
        renderToppings();
        renderRegion();
    }

    function nextFreeSlot(id) {
        const used = piecesOf(id).map((piece) => piece.slot);
        for (let slot = 0; slot < toppingMax(id); slot += 1) {
            if (!used.includes(slot)) return slot;
        }
        return -1;
    }

    function nearestFreeSlot(id, point) {
        const def = toppingDef(id);
        const { sauceR } = pizzaRadii();
        const key = toppingPortion(id) || state.portion;
        const used = piecesOf(id).map((piece) => piece.slot);
        let best = -1;
        let bestDistance = Infinity;

        for (let slot = 0; slot < PORTIONS[key].max; slot += 1) {
            if (used.includes(slot)) continue;
            const candidate = slotPoint(def, key, slot, sauceR);
            const distance = Math.hypot(candidate.x - point.x, candidate.y - point.y);
            if (distance < bestDistance) {
                bestDistance = distance;
                best = slot;
            }
        }

        return best;
    }

    /* Keep slot numbers of one topping gapless so pieces stay evenly spread. */
    function reindex(id) {
        let slot = 0;
        state.toppings = state.toppings.map((piece) => {
            if (piece.id !== id) return piece;
            const next = { ...piece, slot };
            slot += 1;
            return next;
        });
    }

    function clearTopping(id) {
        state.toppings = state.toppings.filter((piece) => piece.id !== id);
    }

    /* Drop a whole portion (8 full / 4 half / 3 quarter) in one go. */
    function placePortion(id, portionKey) {
        const def = toppingDef(id);
        const portion = PORTIONS[portionKey];
        if (!def || !portion) return false;

        const others = state.toppings.filter((piece) => piece.id !== id).length;
        const total = Math.min(portion.max, MAX_PIECES - others);

        if (total <= 0) {
            flash('Pizza sudah penuh, lanjutkan ke pemotongan');
            return false;
        }

        clearTopping(id);

        for (let slot = 0; slot < total; slot += 1) {
            state.toppings.push({ id, portion: portionKey, slot });
        }

        renderToppings();
        refreshBadges();
        syncBuild();
        return true;
    }

    /* One click fills a portion. Same portion again = remove; another portion = switch
       that topping only, other toppings keep their own portion. */
    function toggleTopping(id) {
        const def = toppingDef(id);
        if (!def) return;

        const existing = piecesOf(id);
        const portion = PORTIONS[state.portion];

        if (existing.length && existing[0].portion === state.portion) {
            clearTopping(id);
            renderToppings();
            refreshBadges();
            syncBuild();
            flash(`${def.name} dihapus`);
            return;
        }

        if (placePortion(id, state.portion)) {
            flash(`${def.name} · ${portion.label} (${portion.max} potong)`);
        }
    }

    function decrementTopping(id) {
        const pieces = piecesOf(id);
        const def = toppingDef(id);
        if (!pieces.length) return;

        state.toppings.splice(state.toppings.lastIndexOf(pieces[pieces.length - 1]), 1);
        reindex(id);
        renderToppings();
        refreshBadges();
        syncBuild();

        if (def) flash(`${def.name} · sisa ${pieces.length - 1}`);
    }

    function addTopping(id, point) {
        const def = toppingDef(id);
        if (!def) return;

        const key = toppingPortion(id) || state.portion;
        const max = PORTIONS[key].max;

        if (toppingCount(id) >= max) {
            flash(`Maksimal ${max} ${def.name} untuk porsi ${PORTIONS[key].name}`);
            return;
        }

        if (state.toppings.length >= MAX_PIECES) {
            flash('Pizza sudah penuh, lanjutkan ke pemotongan');
            return;
        }

        const slot = point ? nearestFreeSlot(id, point) : nextFreeSlot(id);
        if (slot < 0) return;

        state.toppings.push({ id, portion: key, slot });
        renderToppings();
        refreshBadges();
        syncBuild();
    }

    function removeTopping(index) {
        const [piece] = state.toppings.splice(index, 1);
        if (!piece) return;

        reindex(piece.id);
        renderToppings();
        refreshBadges();
        syncBuild();
    }

    function resetPizza() {
        state.dough = null;
        state.sauce = null;
        state.cheese = null;
        state.toppings = [];
        state.cut = null;
        state.portion = 'full';

        cutAnimating = false;
        clearTimeout(cutTimer);
        cutTimer = null;
        pizzaCuts.innerHTML = '';
        pizza.classList.remove('is-baked', 'is-baking', 'is-slicing');
        renderCutOptions();
        updateCutUI();
        renderPizza();

        buildChip.textContent = 'Belum ada pilihan';
        buildChip.classList.remove('is-flash');
    }

    /* ---------------------------------------------------------- cut & oven */

    let cutAnimating = false;
    let cutTimer = null;

    function cutChoice() {
        return state.cut ? CUT_OPTIONS[state.cut] : null;
    }

    function clearCuts() {
        state.cut = null;
        cutAnimating = false;
        clearTimeout(cutTimer);
        cutTimer = null;
        pizzaCuts.innerHTML = '';
        pizza.classList.remove('is-slicing');
        renderCutOptions();
        updateCutUI();
    }

    function updateCutUI() {
        const choice = cutChoice();

        if (!choice) {
            cutCounter.textContent = 'Belum dipotong';
            cutChip.textContent = 'Belum dipilih';
            cutNext.disabled = true;
            return;
        }

        cutCounter.textContent = `${choice.pieces} potong`;
        cutChip.textContent = cutAnimating ? 'Memotong pizza…' : choice.chip;
        cutNext.disabled = cutAnimating;
    }

    function renderCutOptions() {
        $$('.cut-option', cutOptions).forEach((button) => {
            const active = button.dataset.cut === state.cut;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function drawCutLines(angles, animate) {
        pizzaCuts.innerHTML = '';

        angles.forEach((degrees, index) => {
            const angle = (degrees * Math.PI) / 180;
            const dx = Math.cos(angle) * 93;
            const dy = Math.sin(angle) * 93;
            const x1 = (100 - dx).toFixed(1);
            const y1 = (100 - dy).toFixed(1);
            const x2 = (100 + dx).toFixed(1);
            const y2 = (100 + dy).toFixed(1);
            const style = animate ? ` style="animation-delay:${(index * 0.24).toFixed(2)}s"` : '';

            pizzaCuts.insertAdjacentHTML(
                'beforeend',
                `<line class="cut-line cut-line--shadow"${style} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` +
                `<line class="cut-line"${style} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
            );
        });
    }

    function applyCut(key) {
        const choice = CUT_OPTIONS[key];
        if (!choice) return;

        clearTimeout(cutTimer);
        cutTimer = null;

        state.cut = key;
        cutAnimating = choice.angles.length > 0;

        drawCutLines(choice.angles, cutAnimating);
        renderCutOptions();
        updateCutUI();

        if (!cutAnimating) return;

        pizza.classList.remove('is-slicing');
        void pizza.offsetWidth;
        pizza.classList.add('is-slicing');

        /* Lanjut unlocks once the last cut has been drawn. */
        cutTimer = setTimeout(() => {
            cutTimer = null;
            cutAnimating = false;
            pizza.classList.remove('is-slicing');
            updateCutUI();
        }, 420 + choice.angles.length * 240);
    }

    function startOven() {
        showScreen('oven');
        clearInterval(ovenTimer);
        clearInterval(waitTimer);
        waitTimer = null;

        let secondsLeft = 5;
        $('#oven-count').textContent = secondsLeft;
        pizza.classList.remove('is-baked');
        pizza.classList.add('is-baking');

        ovenTimer = setInterval(() => {
            secondsLeft -= 1;
            $('#oven-count').textContent = Math.max(secondsLeft, 0);

            if (secondsLeft <= 0) {
                clearInterval(ovenTimer);
                ovenTimer = null;
                pizza.classList.remove('is-baking');
                pizza.classList.add('is-baked');
                startWait();
            }
        }, 1000);
    }

    /* --------------------------------------------------------------- wait */

    function startWait() {
        showScreen('wait');

        $('#wait-title').textContent = 'Mohon tunggu sebentar';
        $('#wait-desc').innerHTML = `Pesanan untuk <strong>${escapeHtml(state.name)}</strong> sedang dimasak chef.`;
        $('#wait-step').textContent = WAIT_STEPS[0][1];

        $('#wait-ticket').innerHTML = summaryRows()
            .map(([label, value]) => `<li><span>${label}</span><span>${value}</span></li>`)
            .join('');

        const serveBtn = $('#serve-btn');
        serveBtn.disabled = true;
        serveBtn.textContent = 'Menunggu pizza matang…';

        const bar = $('#wait-bar');
        const stepLabel = $('#wait-step');
        bar.style.width = '0%';

        clearInterval(waitTimer);

        const started = performance.now();

        waitTimer = setInterval(() => {
            const progress = Math.min(1, (performance.now() - started) / WAIT_TOTAL);
            bar.style.width = `${(progress * 100).toFixed(1)}%`;
            stepLabel.textContent = WAIT_STEPS.filter((step) => progress >= step[0]).pop()[1];

            if (progress >= 1) {
                clearInterval(waitTimer);
                waitTimer = null;
                finishWait();
            }
        }, 100);
    }

    function finishWait() {
        $('#wait-title').textContent = 'Pizza siap!';
        $('#wait-step').textContent = 'Chef menyerahkan pizza ke pelayan.';
        $('#wait-desc').innerHTML = `Antarkan pizza hangat ini ke <strong>Meja ${escapeHtml(state.table)}</strong>.`;

        const serveBtn = $('#serve-btn');
        serveBtn.disabled = false;
        serveBtn.textContent = `Sajikan ke Meja ${state.table}`;
    }

    function showReceipt() {
        showScreen('serve');

        $('#receipt-list').innerHTML = summaryRows()
            .map(([label, value]) => `<div class="receipt__row"><dt>${label}</dt><dd>${value}</dd></div>`)
            .join('');
        $('#serve-table').textContent = `Meja ${state.table}`;
        $('#receipt-code').textContent = state.code;
    }

    /* -------------------------------------------------------------- events */

    function validateHome() {
        const name = nameInput.value.trim();
        const table = Number(tableInput.value);
        startBtn.disabled = name.length < 2 || !Number.isInteger(table) || table < 1 || table > 50;
    }

    nameInput.addEventListener('input', validateHome);
    tableInput.addEventListener('input', validateHome);

    $('#order-form').addEventListener('submit', (event) => {
        event.preventDefault();
        validateHome();
        if (startBtn.disabled) return;

        state.name = nameInput.value.trim();
        state.table = String(Number(tableInput.value));
        state.code = `PX-${100 + Math.floor(Math.random() * 900)}`;
        state.stage = 'dough';

        $('#guest-name').textContent = state.name;
        $('#guest-table').textContent = `Meja ${state.table}`;

        resetPizza();
        refreshBuild();
        showScreen('build');
    });

    ring.addEventListener('click', (event) => {
        const button = event.target.closest('.ring-item');
        if (!button) return;

        const id = button.dataset.id;

        if (state.stage === 'dough') {
            state.dough = menu.doughs.find((item) => item.id === id) || null;
            renderPizza();
        } else if (state.stage === 'sauce') {
            state.sauce = menu.sauces.find((item) => item.id === id) || null;
            renderPizza();
        } else if (state.stage === 'cheese') {
            state.cheese = menu.cheeses.find((item) => item.id === id) || null;
            renderPizza();
        } else {
            if (performance.now() - lastDragEnd < 500) return;
            toggleTopping(id);
            return;
        }

        syncBuild();
        renderRing();
    });

    portionPanel.addEventListener('click', (event) => {
        const button = event.target.closest('.portion__btn');
        if (!button) return;

        /* The end of a pan is not a choice. */
        if (performance.now() - lastRowScroll < 350) return;

        setPortion(button.dataset.portion);
    });

    buildNext.addEventListener('click', () => {
        if (!stageComplete()) return;

        if (state.stage === 'dough') {
            state.stage = 'sauce';
            refreshBuild();
        } else if (state.stage === 'sauce') {
            state.stage = 'cheese';
            refreshBuild();
        } else if (state.stage === 'cheese') {
            state.stage = 'topping';
            refreshBuild();
        } else {
            clearCuts();
            showScreen('cut');
        }
    });

    $('#build-back').addEventListener('click', () => {
        if (state.stage === 'topping') {
            state.stage = 'cheese';
            refreshBuild();
        } else if (state.stage === 'cheese') {
            state.stage = 'sauce';
            refreshBuild();
        } else if (state.stage === 'sauce') {
            state.stage = 'dough';
            refreshBuild();
        } else {
            showScreen('home');
        }
    });

    pizzaToppings.addEventListener('click', (event) => {
        if (state.screen !== 'build' || state.stage !== 'topping') return;

        const piece = event.target.closest('.pizza-topping');
        if (!piece) return;

        removeTopping(Number(piece.dataset.piece));
    });

    /* Right click (or long press) takes one piece back. */
    ring.addEventListener('contextmenu', (event) => {
        if (state.screen !== 'build' || state.stage !== 'topping') return;

        const button = event.target.closest('.ring-item');
        if (!button) return;

        event.preventDefault();
        decrementTopping(button.dataset.id);
    });

    pizzaToppings.addEventListener('contextmenu', (event) => {
        if (state.screen !== 'build' || state.stage !== 'topping') return;

        const piece = event.target.closest('.pizza-topping');
        if (!piece) return;

        event.preventDefault();
        removeTopping(Number(piece.dataset.piece));
    });

    cutOptions.addEventListener('click', (event) => {
        const button = event.target.closest('.cut-option');
        if (!button) return;

        applyCut(button.dataset.cut);
    });

    $('#cut-back').addEventListener('click', () => {
        clearCuts();
        state.stage = 'topping';
        showScreen('build');
        refreshBuild();
    });

    cutNext.addEventListener('click', startOven);

    $('#serve-btn').addEventListener('click', showReceipt);

    $('#restart-btn').addEventListener('click', () => {
        clearInterval(ovenTimer);
        ovenTimer = null;
        clearInterval(waitTimer);
        waitTimer = null;

        state.name = '';
        state.table = '';
        state.code = '';
        state.stage = 'dough';

        nameInput.value = '';
        tableInput.value = '';
        validateHome();

        $('#guest-name').textContent = '—';
        $('#guest-table').textContent = 'Meja —';

        resetPizza();
        syncBuild();
        showScreen('home');
    });

    /* --------------------------------------------------------- scroll rows */

    let lastRowScroll = 0;

    /* Fade the cut-off end of a row so a half-visible button reads as "ada lagi". */
    function syncScrollEdges(element, enabled) {
        const max = element.scrollWidth - element.clientWidth;
        element.classList.toggle('has-start', Boolean(enabled) && max > 1 && element.scrollLeft > 2);
        element.classList.toggle('has-end', Boolean(enabled) && max > 1 && element.scrollLeft < max - 2);
    }

    function scrollRowWithWheel(element, isEnabled) {
        element.addEventListener('wheel', (event) => {
            if (!isEnabled()) return;

            const max = element.scrollWidth - element.clientWidth;
            if (max <= 0) return;

            const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            if (!delta) return;

            const next = Math.min(max, Math.max(0, element.scrollLeft + delta));
            if (next === element.scrollLeft) return;

            element.scrollLeft = next;
            syncScrollEdges(element, true);
            event.preventDefault();
        }, { passive: false });
    }

    /* Mouse users pan a one-line row by dragging it; touch pans natively. */
    function scrollRowWithDrag(element, isEnabled) {
        let drag = null;

        element.addEventListener('pointerdown', (event) => {
            if (event.button !== 0 || event.pointerType === 'touch' || event.pointerType === 'pen') return;
            if (!isEnabled()) return;

            drag = { startX: event.clientX, startY: event.clientY, scrollLeft: element.scrollLeft, moved: false };
        });

        window.addEventListener('pointermove', (event) => {
            if (!drag) return;

            const dx = event.clientX - drag.startX;

            if (!drag.moved) {
                const dy = event.clientY - drag.startY;
                if (Math.abs(dx) < 5 || Math.abs(dx) <= Math.abs(dy)) return;

                drag.moved = true;
                element.classList.add('is-grabbing');
            }

            element.scrollLeft = drag.scrollLeft - dx;
            syncScrollEdges(element, true);
            event.preventDefault();
        });

        const stop = () => {
            if (!drag) return;

            const moved = drag.moved;
            drag = null;
            element.classList.remove('is-grabbing');

            /* Do not let the end of a pan count as a tap on a button. */
            if (moved) lastRowScroll = performance.now();
        };

        window.addEventListener('pointerup', stop);
        window.addEventListener('pointercancel', stop);

        element.addEventListener('scroll', () => syncScrollEdges(element, isEnabled()), { passive: true });
    }

    const portionVisible = () => state.screen === 'build' && state.stage === 'topping';

    scrollRowWithDrag(portionOptions, portionVisible);
    scrollRowWithWheel(portionOptions, portionVisible);

    /* --------------------------------------------------------------- drag */

    function createGhost(id) {
        const ghost = document.createElement('div');
        ghost.className = 'topping-ghost';
        ghost.innerHTML = `<svg viewBox="0 0 32 32"><use href="#tope-${id}"/></svg>`;
        document.body.appendChild(ghost);
        return ghost;
    }

    ring.addEventListener('pointerdown', (event) => {
        if (state.screen !== 'build' || state.stage !== 'topping' || event.button !== 0) return;

        const button = event.target.closest('.ring-item');
        if (!button) return;

        /* The tray is a sideways scroll row, so a mouse drag pans it first. */
        if (trayMode && event.pointerType !== 'touch' && event.pointerType !== 'pen') {
            trayDrag = {
                startX: event.clientX,
                startY: event.clientY,
                scrollLeft: ring.scrollLeft,
                scrolling: false,
                button,
            };
            return;
        }

        dragState = {
            id: button.dataset.id,
            startX: event.clientX,
            startY: event.clientY,
            moved: false,
            ghost: null,
            button,
        };
    });

    window.addEventListener('pointermove', (event) => {
        if (trayDrag) {
            const dx = event.clientX - trayDrag.startX;
            const dy = event.clientY - trayDrag.startY;

            if (!trayDrag.scrolling) {
                if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;

                /* Dragging up towards the pizza still places the topping. */
                if (Math.abs(dy) > Math.abs(dx) * 1.4) {
                    const button = trayDrag.button;
                    const startX = trayDrag.startX;
                    const startY = trayDrag.startY;
                    const ghost = createGhost(button.dataset.id);

                    trayDrag = null;
                    ring.classList.remove('is-grabbing');

                    ghost.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
                    button.classList.add('is-dragging');

                    dragState = {
                        id: button.dataset.id,
                        startX,
                        startY,
                        moved: true,
                        ghost,
                        button,
                    };
                    return;
                }

                trayDrag.scrolling = true;
                ring.classList.add('is-grabbing');
            }

            ring.scrollLeft = trayDrag.scrollLeft - dx;
            event.preventDefault();
            return;
        }

        if (!dragState) return;

        if (!dragState.moved) {
            const travelled = Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY);
            if (travelled < 8) return;
            dragState.moved = true;
            dragState.ghost = createGhost(dragState.id);
            dragState.button.classList.add('is-dragging');
        }

        dragState.ghost.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
        const rect = slotBuild.getBoundingClientRect();
        const inside = event.clientX >= rect.left && event.clientX <= rect.right
            && event.clientY >= rect.top && event.clientY <= rect.bottom;
        slotBuild.classList.toggle('is-drop', inside);
    });

    function endDrag(event, cancelled) {
        if (!dragState) return;

        const drag = dragState;
        dragState = null;

        slotBuild.classList.remove('is-drop');
        drag.button.classList.remove('is-dragging');
        if (drag.ghost) drag.ghost.remove();

        if (!drag.moved || cancelled) return;

        lastDragEnd = performance.now();
        const rect = slotBuild.getBoundingClientRect();
        const inside = event.clientX >= rect.left && event.clientX <= rect.right
            && event.clientY >= rect.top && event.clientY <= rect.bottom;

        if (!inside) {
            flash('Letakkan topping di atas pizza');
            return;
        }

        addTopping(drag.id, {
            x: ((event.clientX - rect.left) / rect.width) * 200,
            y: ((event.clientY - rect.top) / rect.height) * 200,
        });
    }

    function endTrayDrag(cancelled) {
        if (!trayDrag) return;

        const tray = trayDrag;
        trayDrag = null;
        ring.classList.remove('is-grabbing');

        /* A pan that ends over a bin must not also count as a tap on it. */
        if (!cancelled && tray.scrolling) lastDragEnd = performance.now();
    }

    window.addEventListener('pointerup', (event) => {
        endTrayDrag(false);
        endDrag(event, false);
    });
    window.addEventListener('pointercancel', (event) => {
        endTrayDrag(true);
        endDrag(event, true);
    });

    /* A plain wheel scrolls the tray sideways too; it is only one line tall. */
    scrollRowWithWheel(ring, () => trayMode && state.screen === 'build' && state.stage === 'topping');
    ring.addEventListener('scroll', () => syncScrollEdges(ring, trayMode), { passive: true });

    window.addEventListener('resize', () => {
        if (state.screen === 'build') renderRing();
    });

    /* --------------------------------------------------------------- init */

    validateHome();
    renderPizza();
    syncBuild();
})();
