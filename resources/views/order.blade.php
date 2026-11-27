<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $brand['name'] }} — Pesan Pizza</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/app.css') }}?v={{ filemtime(public_path('css/app.css')) }}">
</head>
<body>

<svg class="svg-sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
        <radialGradient id="tp-pep" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#e0664f"/>
            <stop offset="45%" stop-color="#c53a2a"/>
            <stop offset="100%" stop-color="#8e1f14"/>
        </radialGradient>
        <radialGradient id="tp-saus" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#b5763c"/>
            <stop offset="60%" stop-color="#8f5528"/>
            <stop offset="100%" stop-color="#663817"/>
        </radialGradient>
        <linearGradient id="tp-mush" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stop-color="#e2c193"/>
            <stop offset="55%" stop-color="#c69f6b"/>
            <stop offset="100%" stop-color="#a67c48"/>
        </linearGradient>
        <linearGradient id="tp-onion" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fbf0fb"/>
            <stop offset="60%" stop-color="#e6cfe6"/>
            <stop offset="100%" stop-color="#c9a8cd"/>
        </linearGradient>
        <linearGradient id="tp-bacon" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stop-color="#c14a34"/>
            <stop offset="55%" stop-color="#a2371f"/>
            <stop offset="100%" stop-color="#7a2411"/>
        </linearGradient>
        <linearGradient id="tp-ham" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stop-color="#f7bfc2"/>
            <stop offset="55%" stop-color="#e7969c"/>
            <stop offset="100%" stop-color="#cb6f78"/>
        </linearGradient>
        <radialGradient id="tp-gpep" cx="34%" cy="28%" r="74%">
            <stop offset="0%" stop-color="#77b95a"/>
            <stop offset="55%" stop-color="#4f8f3d"/>
            <stop offset="100%" stop-color="#2f6124"/>
        </radialGradient>
        <radialGradient id="tp-olive" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#5d4552"/>
            <stop offset="60%" stop-color="#3b2a33"/>
            <stop offset="100%" stop-color="#221820"/>
        </radialGradient>
        <radialGradient id="tp-tomato" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#ea6a4b"/>
            <stop offset="55%" stop-color="#d8432f"/>
            <stop offset="100%" stop-color="#a92b1c"/>
        </radialGradient>
        <linearGradient id="tp-pine" x1="0" y1="0" x2="0.3" y2="1">
            <stop offset="0%" stop-color="#fbdc6b"/>
            <stop offset="55%" stop-color="#f0c33f"/>
            <stop offset="100%" stop-color="#cfa326"/>
        </linearGradient>
        <linearGradient id="tp-chick" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stop-color="#f2dcb8"/>
            <stop offset="55%" stop-color="#e0c195"/>
            <stop offset="100%" stop-color="#b8915c"/>
        </linearGradient>
        <radialGradient id="tp-jal" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#6aa84f"/>
            <stop offset="60%" stop-color="#3f7d34"/>
            <stop offset="100%" stop-color="#264f1e"/>
        </radialGradient>
        <radialGradient id="tp-banana" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#f2e284"/>
            <stop offset="60%" stop-color="#d9c23f"/>
            <stop offset="100%" stop-color="#ab9722"/>
        </radialGradient>
        <radialGradient id="tp-red" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#d95b45"/>
            <stop offset="60%" stop-color="#b0301f"/>
            <stop offset="100%" stop-color="#7d1a10"/>
        </radialGradient>
        <linearGradient id="tp-spin" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="#77b35a"/>
            <stop offset="55%" stop-color="#3f7d3a"/>
            <stop offset="100%" stop-color="#255522"/>
        </linearGradient>
        <linearGradient id="tp-pros" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stop-color="#f6c3c2"/>
            <stop offset="50%" stop-color="#e98e96"/>
            <stop offset="100%" stop-color="#c56c75"/>
        </linearGradient>
    </defs>

    <symbol id="icon-slice" viewBox="0 0 32 32">
        <path d="M16 3 27 26a1.5 1.5 0 0 1-1.8 2.1C21 27 18.6 26.3 16 26.3s-5 .7-9.2 1.8A1.5 1.5 0 0 1 5 26z" fill="#f5c25b" stroke="#7a3a12" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M8.5 23.5c2.4-.7 4.8-1 7.5-1s5.1.3 7.5 1" stroke="#a8621f" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <circle cx="15" cy="12" r="2" fill="#c62b2b"/>
        <circle cx="19.5" cy="18" r="1.8" fill="#c62b2b"/>
        <circle cx="12.5" cy="19" r="1.6" fill="#c62b2b"/>
    </symbol>

    <symbol id="icon-clock" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" fill="#fff6e2" stroke="#7a3a12" stroke-width="2.4"/>
        <path d="M16 9v7l5 3" fill="none" stroke="#c62b2b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>

    <symbol id="icon-check" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="#2f6b3f"/>
        <path d="M9.5 16.5l4.5 4.5 8.5-9" fill="none" stroke="#fff6e2" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>

    <symbol id="tope-pepperoni" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#tp-pep)"/>
        <circle cx="16" cy="16" r="13" fill="none" stroke="#801b10" stroke-width="1.3"/>
        <circle cx="16" cy="16" r="10.4" fill="none" stroke="#a3281a" stroke-width="1" opacity=".75"/>
        <ellipse cx="11.4" cy="10.8" rx="3.6" ry="2.3" fill="#f39a7f" opacity=".35" transform="rotate(-22 11.4 10.8)"/>
        <circle cx="20.5" cy="11.6" r=".85" fill="#7c1a10" opacity=".85"/>
        <circle cx="22.6" cy="18.6" r=".7" fill="#7c1a10" opacity=".75"/>
        <circle cx="12.8" cy="21.4" r=".8" fill="#7c1a10" opacity=".8"/>
        <circle cx="18.4" cy="23" r=".6" fill="#7c1a10" opacity=".6"/>
        <path d="M6.8 20.4a9.6 9.6 0 0 0 8.9 8.2" fill="none" stroke="#f0a48d" stroke-width="1" opacity=".28"/>
    </symbol>

    <symbol id="tope-sausage" viewBox="0 0 32 32">
        <path d="M6.4 12.6c1.2-4 5.2-6.2 9.4-5.1 3.4.9 5.2 3.1 8.9 2.7 3.5-.4 5.9 2.2 5.4 5.6-.6 4.4-4.6 8.3-9.6 9.2-4.9.9-9.6-1.6-11.8-5.5-1.3-2.3-3-4.3-2.3-6.9z" fill="url(#tp-saus)" stroke="#5e3216" stroke-width="1.2"/>
        <path d="M9.6 13.2c1.4-2 4-3 6.7-2.4" fill="none" stroke="#c99057" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
        <circle cx="19.4" cy="17.2" r="1.7" fill="#a86b34"/>
        <circle cx="13" cy="20" r="1.3" fill="#a86b34"/>
        <circle cx="22" cy="22.4" r="1" fill="#7d4a1e" opacity=".8"/>
        <circle cx="17.4" cy="24" r=".8" fill="#7d4a1e" opacity=".7"/>
        <path d="M9 24.6c3 1.6 6.6 2 9.8 1" stroke="#5e3216" stroke-width=".8" fill="none" opacity=".4"/>
    </symbol>

    <symbol id="tope-mushroom" viewBox="0 0 32 32">
        <path d="M14 17.4h6.4l2 8.2a3.2 3.2 0 0 1-6.2 1.6z" fill="#f0ddbb" stroke="#c3a377" stroke-width="1.1"/>
        <path d="M3.6 15.6C3.6 9.4 9.2 4.4 16 4.4s12.4 5 12.4 11.2c0 2.4-2.3 3.6-4.8 3.6H8.4c-2.5 0-4.8-1.2-4.8-3.6z" fill="url(#tp-mush)" stroke="#966f3e" stroke-width="1.2"/>
        <path d="M8.6 17.6c-.6-5.6 2.6-9.8 7.4-10.6" fill="none" stroke="#e8cda4" stroke-width="1.5" opacity=".55" stroke-linecap="round"/>
        <path d="M17 6.8c4.2.8 6.8 4.4 6.4 9.4" fill="none" stroke="#a8834f" stroke-width=".9" opacity=".5"/>
        <path d="M14 19.4h6.6M14.6 22.6h5.4" stroke="#c9ad83" stroke-width=".9" opacity=".8"/>
    </symbol>

    <symbol id="tope-onion" viewBox="0 0 32 32">
        <path d="M5.6 24.6C5.6 15.2 9.8 7.4 16 7.4s10.4 7.8 10.4 17.2" fill="none" stroke="url(#tp-onion)" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M5.6 24.6C5.6 15.2 9.8 7.4 16 7.4s10.4 7.8 10.4 17.2" fill="none" stroke="#b08bb8" stroke-width=".9" stroke-linecap="round" opacity=".8"/>
        <path d="M10.6 25.4C10.6 18.4 12.8 12.8 16 12.8s5.4 5.6 5.4 12.6" fill="none" stroke="url(#tp-onion)" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M10.6 25.4C10.6 18.4 12.8 12.8 16 12.8s5.4 5.6 5.4 12.6" fill="none" stroke="#c9a8cd" stroke-width=".8" opacity=".7"/>
    </symbol>

    <symbol id="tope-bacon" viewBox="0 0 32 32">
        <path d="M2.6 22.4c4.2-5 8.4 1.8 12.4-2.4 3.6-3.8 7.4-7.6 14.4-5.4v6.6c-4.8 2.6-8.4-1.6-12.2 2.6-3.4 3.8-7.6 6.4-11.8 4.2-2.2-1.1-2.8-3.2-2.8-5.6z" fill="url(#tp-bacon)" stroke="#6d2010" stroke-width="1.1"/>
        <path d="M4.8 17.6c3.2-3.4 6.2.4 9.2-2.2 2.8-2.4 4.8-5 8.8-4.4" fill="none" stroke="#f6d7c8" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
        <path d="M6.4 24.8c2.6 1 5.4.4 7.8-1.4M17 23.4c2.4-1.4 4.6-1.6 6.8-.6" stroke="#f0c3ad" stroke-width="1" opacity=".5" fill="none"/>
    </symbol>

    <symbol id="tope-ham" viewBox="0 0 32 32">
        <rect x="5" y="8.4" width="22" height="15.2" rx="7" fill="url(#tp-ham)" stroke="#b95f68" stroke-width="1.2"/>
        <rect x="9.4" y="11.8" width="13" height="8.4" rx="4.2" fill="#f9cdd0" opacity=".7"/>
        <path d="M11.4 15.4h9.4M12 18.6h7.4" stroke="#f4b9bd" stroke-width="1.1" stroke-linecap="round" opacity=".9"/>
        <path d="M6.4 12.6c2.4-2 6-3 9.6-2.6" fill="none" stroke="#fbd8da" stroke-width="1.2" opacity=".6"/>
    </symbol>

    <symbol id="tope-greenpepper" viewBox="0 0 32 32">
        <path d="M24.6 6.6a10.6 10.6 0 1 0 0 18.8" fill="none" stroke="url(#tp-gpep)" stroke-width="5.2" stroke-linecap="round"/>
        <path d="M24.6 6.6a10.6 10.6 0 1 0 0 18.8" fill="none" stroke="#7fc064" stroke-width="1.2" stroke-linecap="round" opacity=".55"/>
        <path d="M24.2 8.6a8.4 8.4 0 0 0-6.6-2" fill="none" stroke="#d6f0c4" stroke-width="1" opacity=".45" stroke-linecap="round"/>
    </symbol>

    <symbol id="tope-olive" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" fill="none" stroke="url(#tp-olive)" stroke-width="6.6"/>
        <circle cx="16" cy="16" r="12" fill="none" stroke="#1c1419" stroke-width="1.2" opacity=".7"/>
        <circle cx="16" cy="16" r="8.6" fill="none" stroke="#0f0b0e" stroke-width=".8" opacity=".45"/>
        <path d="M8.6 9.6a9 9 0 0 1 6.4-3" fill="none" stroke="#8a6f7e" stroke-width="1.1" opacity=".5" stroke-linecap="round"/>
    </symbol>

    <symbol id="tope-tomato" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12.6" fill="url(#tp-tomato)" stroke="#8f2416" stroke-width="1.2"/>
        <circle cx="16" cy="16" r="9.2" fill="#e8705a"/>
        <circle cx="16" cy="16" r="9.2" fill="none" stroke="#f7b3a0" stroke-width=".8" opacity=".5"/>
        <g fill="#f8d98f">
            <ellipse cx="12.6" cy="13.4" rx="1.5" ry="1" transform="rotate(-28 12.6 13.4)"/>
            <ellipse cx="19" cy="12.8" rx="1.4" ry=".95" transform="rotate(24 19 12.8)"/>
            <ellipse cx="20" cy="19.4" rx="1.5" ry="1" transform="rotate(66 20 19.4)"/>
            <ellipse cx="13.4" cy="20.2" rx="1.4" ry=".95" transform="rotate(120 13.4 20.2)"/>
            <ellipse cx="16" cy="16" rx="1.4" ry="1" transform="rotate(10 16 16)"/>
        </g>
        <path d="M9.6 10.6a8 8 0 0 1 4.6-2.4" fill="none" stroke="#f9c0ae" stroke-width=".9" opacity=".5"/>
    </symbol>

    <symbol id="tope-pineapple" viewBox="0 0 32 32">
        <path d="M7 9.6h18l-2.8 15.6a2.6 2.6 0 0 1-2.5 2.1H12.3a2.6 2.6 0 0 1-2.5-2.1z" fill="url(#tp-pine)"/>
        <path d="M7 9.6h18l-2.8 15.6a2.6 2.6 0 0 1-2.5 2.1H12.3a2.6 2.6 0 0 1-2.5-2.1z" fill="none" stroke="#b8912a" stroke-width="1.1"/>
        <path d="M10.4 13.4h11.4M11 17.6h10.2M12 21.6h8.2M13 25h6" stroke="#e2b52f" stroke-width="1" stroke-linecap="round" opacity=".85"/>
        <path d="M9.6 10.6c1.4 6 2.2 10.8 2 14.6" stroke="#fbe79a" stroke-width="1.1" opacity=".5" fill="none"/>
    </symbol>

    <symbol id="tope-chicken" viewBox="0 0 32 32">
        <path d="M5.4 16.4c0-4.8 4.8-8.6 10.6-8.6s10.6 3.8 10.6 8.6-4.8 8.4-10.6 8.4S5.4 21.2 5.4 16.4z" fill="url(#tp-chick)" stroke="#a9854f" stroke-width="1.1"/>
        <path d="M9.6 13.2c2.6 1.6 4.2 1.6 6.6 0s4.2-1 6.4.6" fill="none" stroke="#9c7745" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>
        <path d="M10.4 19.4c2.6-1.4 4-1.4 6 0s3.8 1 6-.4" fill="none" stroke="#9c7745" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>
        <circle cx="13" cy="16.2" r=".7" fill="#7d5a2c" opacity=".6"/>
        <circle cx="20.4" cy="17.4" r=".6" fill="#7d5a2c" opacity=".55"/>
        <path d="M9 11.4c2.4-1.6 5.2-2.2 7.8-1.8" fill="none" stroke="#fbebcd" stroke-width="1" opacity=".55"/>
    </symbol>

    <symbol id="tope-jalapeno" viewBox="0 0 32 32">
        <path d="M23.4 6.4a10 10 0 1 0 0 19.2" fill="none" stroke="url(#tp-jal)" stroke-width="4.8" stroke-linecap="round"/>
        <path d="M23.4 6.4a10 10 0 1 0 0 19.2" fill="none" stroke="#7cc25e" stroke-width="1.1" stroke-linecap="round" opacity=".45"/>
        <g fill="#f4e7a4">
            <ellipse cx="14.6" cy="12.8" rx="1.2" ry=".8" transform="rotate(-30 14.6 12.8)"/>
            <ellipse cx="12.2" cy="18.6" rx="1.1" ry=".75" transform="rotate(30 12.2 18.6)"/>
            <ellipse cx="16.4" cy="21.6" rx="1" ry=".7" transform="rotate(80 16.4 21.6)"/>
        </g>
    </symbol>

    <symbol id="tope-bananapepper" viewBox="0 0 32 32">
        <path d="M23.6 7a9.6 9.6 0 1 0 0 18" fill="none" stroke="url(#tp-banana)" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M23.6 7a9.6 9.6 0 1 0 0 18" fill="none" stroke="#fff2a8" stroke-width="1.1" stroke-linecap="round" opacity=".45"/>
    </symbol>

    <symbol id="tope-redpepper" viewBox="0 0 32 32">
        <path d="M8.2 7.2a10.2 10.2 0 1 1 0 17.6" fill="none" stroke="url(#tp-red)" stroke-width="5" stroke-linecap="round"/>
        <path d="M8.2 7.2a10.2 10.2 0 1 1 0 17.6" fill="none" stroke="#e8755f" stroke-width="1.1" stroke-linecap="round" opacity=".4"/>
    </symbol>

    <symbol id="tope-spinach" viewBox="0 0 32 32">
        <path d="M16 3.4c7.2 6.2 9.8 15 0 25.2C6.2 18.6 8.8 9.6 16 3.4z" fill="url(#tp-spin)" stroke="#20491d" stroke-width="1.1"/>
        <path d="M16 7.4v17" stroke="#a8d190" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>
        <path d="M16 12.4c2-1.8 3.8-2.6 5.6-2.8M16 17c-2-1.6-3.8-2.4-5.6-2.6M16 21.4c1.6-1.4 3-2 4.4-2.2" fill="none" stroke="#9ccb85" stroke-width=".9" stroke-linecap="round" opacity=".7"/>
        <path d="M11.4 21.6c-1-3.4-.4-6.6 1.6-9.4" fill="none" stroke="#c8e6b4" stroke-width=".9" opacity=".4"/>
    </symbol>

    <symbol id="tope-prosciutto" viewBox="0 0 32 32">
        <path d="M3.2 20.8c5-8.4 16.8-13 25.4-7.8-1.6 8.8-11.8 15-20.4 11.2-2.6-1.2-4.6-2.2-5-3.4z" fill="url(#tp-pros)" stroke="#b25f68" stroke-width="1.1"/>
        <path d="M7.2 19.4c4-4.8 10.6-7.8 15.8-7" fill="none" stroke="#fbe0da" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>
        <path d="M11 24c3-3.2 7.2-5 10.8-4.6M15.6 11.2c2.6-1.4 5.4-1.8 8-1.4" fill="none" stroke="#f7cfc9" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>
        <path d="M5.4 22.6c2.4 1.8 5.6 2.6 8.6 2.2" fill="none" stroke="#8f3f47" stroke-width=".9" opacity=".35"/>
    </symbol>
</svg>

<div class="page-stripe" aria-hidden="true"></div>

<div class="app" id="app">

    <header class="topbar" id="topbar" hidden>
        <div class="topbar__brand">
            <span class="topbar__mark"><svg><use href="#icon-slice"/></svg></span>
            <span class="topbar__name">{{ $brand['name'] }}</span>
        </div>

        <ol class="steps" id="steps">
            <li data-step="build">Rakit</li>
            <li data-step="cut">Potong</li>
            <li data-step="oven">Panggang</li>
            <li data-step="serve">Sajikan</li>
        </ol>

        <div class="topbar__guest">
            <strong id="guest-name">—</strong>
            <span id="guest-table">Meja —</span>
        </div>
    </header>

    {{-- 1. Beranda --}}
    <section class="screen screen--home is-active" data-screen="home">
        <div class="home-card">
            <div class="logo">
                <div class="logo__mark">
                    <svg class="logo__slice"><use href="#icon-slice"/></svg>
                </div>
                <p class="logo__since">{{ $brand['since'] }}</p>
                <h1 class="logo__name">{{ $brand['name'] }}</h1>
                <p class="logo__tag">{{ $brand['tagline'] }} · Pizza dari tungku kayu</p>
            </div>

            <form class="order-form" id="order-form" novalidate>
                <label class="field">
                    <span>Nama Pemesan</span>
                    <input id="input-name" type="text" name="name" placeholder="Contoh: Maya" maxlength="30" autocomplete="name">
                </label>
                <label class="field">
                    <span>No. Meja</span>
                    <input id="input-table" type="number" name="table" placeholder="12" min="1" max="50" step="1" inputmode="numeric">
                </label>
                <button class="btn btn--primary btn--xl" type="submit" id="start-btn" disabled>Pesan</button>
                <p class="hint">Isi nama dan nomor meja dulu, ya.</p>
            </form>
        </div>
    </section>

    {{-- 2. Perakitan pizza --}}
    <section class="screen screen--build" data-screen="build">
        <div class="station-head">
            <span class="eyebrow" id="build-step">Tahap 1 · Adonan</span>
            <h2 id="build-title">Pilih adonan pizza</h2>
            <p id="build-sub">Pilih satu adonan sebagai dasar pizza.</p>
        </div>

        <div class="station">
            <div class="ring" id="ring"></div>
            <div class="pizza-slot station__pizza" id="slot-build">
                <svg class="pizza" id="pizza" viewBox="0 0 200 200" role="img" aria-label="Pizza pesanan">
                    <defs>
                        <radialGradient id="doughGrad" cx="38%" cy="28%" r="78%">
                            <stop offset="0%" stop-color="#f8e6c6"/>
                            <stop offset="38%" stop-color="#f0cf9c"/>
                            <stop offset="72%" stop-color="#e3b374"/>
                            <stop offset="100%" stop-color="#c98a44"/>
                        </radialGradient>
                        <linearGradient id="crustGrad" x1="0.15" y1="0" x2="0.6" y2="1">
                            <stop offset="0%" stop-color="#f0d3a4"/>
                            <stop offset="45%" stop-color="#d99f5a"/>
                            <stop offset="82%" stop-color="#bd7833"/>
                            <stop offset="100%" stop-color="#95521f"/>
                        </linearGradient>
                        <radialGradient id="sauceGrad" cx="34%" cy="28%" r="78%">
                            <stop offset="0%" stop-color="#cf4a35"/>
                            <stop offset="40%" stop-color="#bd3a2b"/>
                            <stop offset="72%" stop-color="#b3271c"/>
                            <stop offset="100%" stop-color="#801810"/>
                        </radialGradient>
                        <linearGradient id="cheeseGrad" x1="0.2" y1="0" x2="0.8" y2="1">
                            <stop offset="0%" stop-color="#fdf6e2"/>
                            <stop offset="52%" stop-color="#f6e7bd"/>
                            <stop offset="100%" stop-color="#e3c98b"/>
                        </linearGradient>
                        <radialGradient id="shineGrad" cx="34%" cy="24%" r="62%">
                            <stop offset="0%" stop-color="#ffffff" stop-opacity=".5"/>
                            <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
                        </radialGradient>
                        <filter id="grain" x="0" y="0" width="200" height="200">
                            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="9" result="noise"/>
                            <feColorMatrix in="noise" type="saturate" values="0"/>
                            <feComponentTransfer><feFuncA type="linear" slope=".6"/></feComponentTransfer>
                        </filter>
                        <clipPath id="doughClip"><path id="dough-clip-path" d=""/></clipPath>
                    </defs>

                    <ellipse cx="100" cy="112" rx="93" ry="87" fill="#6b340f" opacity=".17"/>
                    <path class="pizza__crust" id="pizza-crust" d="" fill="url(#crustGrad)"/>
                    <path class="pizza__crust-edge" id="pizza-crust-edge" d="" fill="none" stroke="#8a4a17" stroke-width="1.6" opacity=".45"/>
                    <path class="pizza__top" id="pizza-top" d="" fill="url(#doughGrad)"/>
                    <g class="pizza__dough-tex" id="pizza-dough-tex"></g>
                    <g clip-path="url(#doughClip)" style="mix-blend-mode:multiply">
                        <rect x="0" y="0" width="200" height="200" filter="url(#grain)" opacity=".22"/>
                    </g>
                    <path class="pizza__rim-line" id="pizza-rim-line" d="" fill="none" stroke="#b8792f" stroke-width="1.1" opacity=".45"/>

                    <g class="pizza__sauce" id="pizza-sauce-group" opacity="0">
                        <path id="pizza-sauce" d=""/>
                        <path id="pizza-sauce-gloss" d="" fill="url(#shineGrad)" opacity=".5"/>
                        <g id="pizza-sauce-tex"></g>
                    </g>

                    <g class="pizza__cheese" id="pizza-cheese" opacity="0"></g>
                    <g class="pizza__toppings" id="pizza-toppings"></g>
                    <path class="pizza__region" id="pizza-region" d="" opacity="0"/>
                    <g class="pizza__cuts" id="pizza-cuts"></g>
                    <ellipse class="pizza__sheen" cx="84" cy="70" rx="48" ry="34" fill="url(#shineGrad)" opacity=".2"/>
                </svg>
            </div>
        </div>

        <div class="portion" id="portion" hidden>
            <div class="portion__head">
                <p>Porsi topping berikutnya</p>
                <span>Klik = 1 porsi penuh · klik kanan = kurangi 1</span>
            </div>
            <div class="portion__options" role="group" aria-label="Pilih porsi topping">
                <button type="button" class="portion__btn is-active" data-portion="full" aria-pressed="true">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <circle class="part" cx="12" cy="12" r="6.4"/>
                    </svg>
                    Full <small>maks 8</small>
                </button>
                <button type="button" class="portion__btn" data-portion="left" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 V3 A9 9 0 0 0 12 21 Z"/>
                    </svg>
                    Setengah kiri <small>maks 4</small>
                </button>
                <button type="button" class="portion__btn" data-portion="right" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 V3 A9 9 0 0 1 12 21 Z"/>
                    </svg>
                    Setengah kanan <small>maks 4</small>
                </button>
                <button type="button" class="portion__btn" data-portion="quarter-tl" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 V3 A9 9 0 0 0 3 12 Z"/>
                    </svg>
                    ¼ kiri atas <small>maks 3</small>
                </button>
                <button type="button" class="portion__btn" data-portion="quarter-tr" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 V3 A9 9 0 0 1 21 12 Z"/>
                    </svg>
                    ¼ kanan atas <small>maks 3</small>
                </button>
                <button type="button" class="portion__btn" data-portion="quarter-bl" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 H3 A9 9 0 0 0 12 21 Z"/>
                    </svg>
                    ¼ kiri bawah <small>maks 3</small>
                </button>
                <button type="button" class="portion__btn" data-portion="quarter-br" aria-pressed="false">
                    <svg class="portion__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <circle class="crust" cx="12" cy="12" r="9"/>
                        <path class="part" d="M12 12 H21 A9 9 0 0 1 12 21 Z"/>
                    </svg>
                    ¼ kanan bawah <small>maks 3</small>
                </button>
            </div>
        </div>

        <div class="station-foot">
            <button type="button" class="btn btn--ghost" id="build-back">Kembali</button>
            <p class="station-foot__chip" id="build-chip">Belum ada pilihan</p>
            <button type="button" class="btn btn--primary" id="build-next" disabled>Lanjut</button>
        </div>
    </section>

    {{-- 3. Pemotongan --}}
    <section class="screen screen--cut" data-screen="cut">
        <div class="station-head">
            <span class="eyebrow">Tahap 5 · Pemotongan</span>
            <h2>Pilih potongan pizza</h2>
            <p>Pilih satu opsi: dapur memotongnya otomatis dengan animasi. Boleh juga tidak dipotong sama sekali.</p>
        </div>

        <div class="cut-stage">
            <div class="pizza-slot cut-slot" id="slot-cut"></div>
            <div class="cut-counter" id="cut-counter">Belum dipotong</div>
        </div>

        <div class="cut-options" id="cut-options" role="group" aria-label="Opsi potongan">
            <button type="button" class="cut-option" data-cut="whole" aria-pressed="false">
                <svg class="cut-option__icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="crust" cx="12" cy="12" r="8.4"/></svg>
                Utuh <small>tanpa potong</small>
            </button>
            <button type="button" class="cut-option" data-cut="line" aria-pressed="false">
                <svg class="cut-option__icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="crust" cx="12" cy="12" r="8.4"/><path class="blade" d="M4 12H20"/></svg>
                Garis <small>2 potong</small>
            </button>
            <button type="button" class="cut-option" data-cut="cross" aria-pressed="false">
                <svg class="cut-option__icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="crust" cx="12" cy="12" r="8.4"/><path class="blade" d="M6.2 6.2L17.8 17.8M17.8 6.2L6.2 17.8"/></svg>
                Silang <small>4 potong</small>
            </button>
            <button type="button" class="cut-option" data-cut="plus" aria-pressed="false">
                <svg class="cut-option__icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="crust" cx="12" cy="12" r="8.4"/><path class="blade" d="M4 12H20M12 4V20"/></svg>
                Plus <small>4 potong</small>
            </button>
            <button type="button" class="cut-option" data-cut="cross-plus" aria-pressed="false">
                <svg class="cut-option__icon" viewBox="0 0 24 24" aria-hidden="true"><circle class="crust" cx="12" cy="12" r="8.4"/><path class="blade" d="M6.2 6.2L17.8 17.8M17.8 6.2L6.2 17.8M4 12H20M12 4V20"/></svg>
                Silang + plus <small>8 potong</small>
            </button>
        </div>

        <div class="station-foot">
            <button type="button" class="btn btn--ghost" id="cut-back">Kembali</button>
            <p class="station-foot__chip" id="cut-chip">Belum dipilih</p>
            <button type="button" class="btn btn--primary" id="cut-next" disabled>Masukkan ke Tungku</button>
        </div>
    </section>

    {{-- 4. Tungku --}}
    <section class="screen screen--oven" data-screen="oven">
        <div class="station-head">
            <span class="eyebrow">Tahap 6 · Tungku</span>
            <h2>Panggang di tungku kayu</h2>
            <p>Pizza dipanggang sekitar 5 detik di dalam tungku.</p>
        </div>

        <div class="oven">
            <div class="oven__arch">
                <div class="oven__mouth">
                    <div class="oven__glow" aria-hidden="true"></div>
                    <div class="pizza-slot oven__pizza" id="slot-oven"></div>
                    <div class="oven__flames" aria-hidden="true"><span></span><span></span><span></span></div>
                </div>
            </div>
            <div class="oven__hearth" aria-hidden="true"></div>
        </div>

        <div class="oven-timer" aria-live="polite">
            <span id="oven-count">5</span><small>detik</small>
        </div>
    </section>

    {{-- 5. Menunggu --}}
    <section class="screen screen--wait" data-screen="wait">
        <div class="wait-card">
            <div class="wait-card__icon"><svg><use href="#icon-clock"/></svg></div>
            <h2 id="wait-title">Mohon tunggu sebentar</h2>
            <p id="wait-desc">Pesanan untuk <strong id="wait-guest">—</strong> sedang dimasak chef.</p>

            <div class="progress"><div class="progress__bar" id="wait-bar"></div></div>
            <p class="wait-step" id="wait-step">Chef menyiapkan tungku kayu…</p>

            <ul class="ticket" id="wait-ticket"></ul>

            <button type="button" class="btn btn--primary btn--wide" id="serve-btn" disabled>Menunggu pizza matang…</button>
        </div>
    </section>

    {{-- 6. Sajikan --}}
    <section class="screen screen--serve" data-screen="serve">
        <div class="receipt">
            <div class="receipt__top">
                <div class="receipt__mark"><svg><use href="#icon-check"/></svg></div>
                <h2>Pesanan siap!</h2>
                <p>Antarkan pizza ke <strong id="serve-table">Meja —</strong></p>
            </div>

            <dl class="receipt__list" id="receipt-list"></dl>

            <div class="receipt__code">
                <span>No. Pesanan</span>
                <strong id="receipt-code">#—</strong>
            </div>

            <button type="button" class="btn btn--primary btn--wide" id="restart-btn">Pesan Lagi</button>
        </div>
    </section>

</div>

<script type="application/json" id="pizzeria-menu">@json($menu)</script>
    <script src="{{ asset('js/app.js') }}?v={{ filemtime(public_path('js/app.js')) }}"></script>
</body>
</html>
