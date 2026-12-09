// ==UserScript==
// @name         Dartsliga Dortmund - Golden Animations
// @namespace    dartsliga-dortmund
// @version      0.7
// @description  Black & Gold Animation Engine
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';
console.log('[Golden Animations] Version 0.7 geladen');
    const assets = 'https://raw.githubusercontent.com/mirichter77-eng/dartsliga-dortmund-autodarts-theme/main/';

    // Automatische 180er-Erkennung
    const OriginalWebSocket = window.WebSocket;

    window.WebSocket = class extends OriginalWebSocket {
        constructor(...args) {
            super(...args);

            this.addEventListener('message', function (event) {
                try {
                    const message = JSON.parse(event.data);
// Golden Checkout - Ereigniserkennung
if (
    message.channel === 'autodarts.matches' &&
    message.topic?.endsWith('.state')
) {
    const state = message.data;

 // Golden Match Victory - Ereigniserkennung
if (
    state.variant === 'X01' &&
    state.finished === true &&
    Number.isInteger(state.winner) &&
    state.winner >= 0 &&
    state.players?.[state.winner]
) {
const winnerIndex = state.scores.reduce(
    (best, current, index) =>
        current.legs > state.scores[best].legs
            ? index
            : best,
    0
);

const winner = state.players[winnerIndex].name;
const score = [
    state.scores[winnerIndex].legs,
    ...state.scores
        .filter((_, index) => index !== winnerIndex)
        .map(player => player.legs)
].join(' : ');

    if (!playedMatches.has(state.id)) {
    playedMatches.add(state.id);

    showMatchVictory(winner, score);
}
}
// Golden Leg Victory - Ereigniserkennung
if (
    state.variant === 'X01' &&
    state.gameFinished === true &&
    state.finished === false &&
    state.turnBusted === false &&
    state.gameWinner >= 0 &&
    state.gameScores?.[state.gameWinner] === 0 &&
    state.turnScore < 100
) {
    const key = `${state.id}-${state.set}-${state.leg}`;

    if (!playedLegs.has(key)) {
        playedLegs.add(key);

showLegVictory(
    state.players[state.gameWinner].name
);
    }
}
    if (
        state.variant === 'X01' &&
        state.gameFinished === true &&
        state.turnBusted === false &&
        state.gameWinner >= 0 &&
        state.gameScores?.[state.gameWinner] === 0 &&
        state.finished === false &&
        state.turnScore >= 100 &&
        state.turnScore <= 170
    ) {
        const key = `${state.id}-${state.set}-${state.leg}`;

        if (!playedCheckouts.has(key)) {
            playedCheckouts.add(key);

            showHighfinish(
                state.turnScore,
                state.players[state.gameWinner].name
            );
        }
    }
}
                if (
                    message.channel === 'autodarts.matches' &&
                    message.data?.event === 'turn_end' &&
                    message.data?.body?.points === 180
                ) {
                    console.log('[Golden Animations] 180 erkannt!');
                    showAnimation();
                }

            } catch (error) {
                // Andere Nachrichten ignorieren
            }
        });
    }
};

    // Golden 180 Animation
    function showAnimation() {

        if (!document.body) return;
        if (document.getElementById('golden-180-overlay')) return;

        const overlay = document.createElement('div');
        overlay.id = 'golden-180-overlay';

        overlay.innerHTML = `
            <style>
                @keyframes goldenEntrance {
                    0% {
                        transform: scale(0.15);
                        opacity: 0;
                    }
                    55% {
                        transform: scale(1.15);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                }

                @keyframes goldenShine {
                    0% { background-position: 200% center; }
                    100% { background-position: -200% center; }
                }

                @keyframes goldenLogo {
                    0% {
                        opacity: 0;
                        transform: translateY(-60px) scale(0.7);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes goldenFlash {
                    0% { opacity: 0; }
                    25% { opacity: 0.9; }
                    100% { opacity: 0; }
                }

                @keyframes goldenExit {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            </style>

            <div style="
                position:absolute;
                inset:0;
                background:
                    linear-gradient(
                        rgba(0,0,0,0.35),
                        rgba(0,0,0,0.65)
                    ),
                    url('${assets}skyline.png')
                    center / cover no-repeat;
            "></div>

            <div style="
                position:absolute;
                inset:0;
                background:radial-gradient(
                    ellipse at center,
                    rgba(212,175,55,0.30),
                    transparent 70%
                );
            "></div>

            <div id="golden-particles" style="
                position:absolute;
                inset:0;
                overflow:hidden;
            "></div>

            <div style="
                position:relative;
                display:flex;
                flex-direction:column;
                align-items:center;
                justify-content:center;
                gap:12px;
                z-index:2;
            ">

                <img src="${assets}logo.jpg" style="
                    width:min(24vh,240px);
                    aspect-ratio:1;
                    object-fit:contain;
                    border-radius:50%;
                    filter:drop-shadow(0 0 25px #d4af37);
                    animation:goldenLogo 0.7s ease-out both;
                ">

                <div style="
                    font-family:Impact,Arial Black,sans-serif;
                    font-size:min(36vw,36vh);
                    font-weight:900;
                    line-height:1;
                    letter-spacing:5px;
                    background:linear-gradient(
                        110deg,
                        #805400 10%,
                        #d4af37 30%,
                        #fff4bb 45%,
                        #ffffff 50%,
                        #ffd700 55%,
                        #b8860b 75%,
                        #805400 90%
                    );
                    background-size:300% auto;
                    background-clip:text;
                    -webkit-background-clip:text;
                    -webkit-text-fill-color:transparent;
                    filter:drop-shadow(0 0 18px #d4af37)
                           drop-shadow(0 8px 4px #000);
                    animation:
                        goldenEntrance 0.8s ease-out both,
                        goldenShine 2s linear infinite;
                ">180</div>

                <div style="
                    color:#f5d77a;
                    -webkit-text-fill-color:#f5d77a;
                    font-family:Arial,sans-serif;
                    font-size:clamp(16px,3vw,36px);
                    font-weight:900;
                    letter-spacing:0.25em;
                    text-shadow:0 0 20px #d4af37;
                    animation:goldenLogo 1s ease-out both;
                ">MAXIMUM</div>

            </div>

            <div style="
                position:absolute;
                inset:0;
                background:radial-gradient(
                    circle,
                    #fff8cc,
                    transparent 70%
                );
                animation:goldenFlash 0.6s ease-out both;
                z-index:3;
                pointer-events:none;
            "></div>
        `;

        overlay.style.cssText = `
            position:fixed;
            inset:0;
            z-index:999999;
            display:flex;
            align-items:center;
            justify-content:center;
            background:#000;
            overflow:hidden;
            pointer-events:none;
        `;

        document.body.appendChild(overlay);
// GOLDEN IMPACT - Druckwelle
const shockwave = document.createElement('div');

shockwave.style.cssText = `
    position:absolute;
    left:50%;
    top:50%;
    width:180px;
    height:180px;
    border:8px solid #ffd700;
    border-radius:50%;
    box-shadow:
        0 0 35px #ffd700,
        0 0 80px #d4af37,
        inset 0 0 30px #fff4bb;
    z-index:4;
    pointer-events:none;
`;

overlay.appendChild(shockwave);

shockwave.animate([
    {
        transform:'translate(-50%,-50%) scale(0.1)',
        opacity:1
    },
    {
        transform:'translate(-50%,-50%) scale(4)',
        opacity:0.8,
        offset:0.35
    },
    {
        transform:'translate(-50%,-50%) scale(18)',
        opacity:0
    }
], {
    duration:1000,
    easing:'ease-out',
    fill:'both'
});

// GOLDEN IMPACT - Bildschirmbeben
overlay.animate([
    { transform:'scale(1.04) translate(0,0)' },
    { transform:'scale(1.04) translate(-9px,5px)' },
    { transform:'scale(1.04) translate(8px,-5px)' },
    { transform:'scale(1.03) translate(-6px,3px)' },
    { transform:'scale(1.02) translate(4px,-2px)' },
    { transform:'scale(1) translate(0,0)' }
], {
    duration:450,
    delay:150,
    easing:'ease-out'
});

// GOLDEN IMPACT - Lichtstrahlen
for (let i = 0; i < 24; i++) {
    const ray = document.createElement('div');

    ray.style.cssText = `
        position:absolute;
        left:50%;
        top:50%;
        width:65vmax;
        height:${2 + Math.random() * 7}px;
        transform-origin:left center;
        background:linear-gradient(
            90deg,
            #fff4bb,
            #ffd700,
            transparent
        );
        box-shadow:0 0 15px #d4af37;
        z-index:1;
        pointer-events:none;
    `;

    overlay.appendChild(ray);

    const angle = i * 15;

    ray.animate([
        {
            transform:`rotate(${angle}deg) scaleX(0)`,
            opacity:0
        },
        {
            transform:`rotate(${angle}deg) scaleX(1)`,
            opacity:0.9,
            offset:0.25
        },
        {
            transform:`rotate(${angle + 8}deg) scaleX(1.5)`,
            opacity:0
        }
    ], {
        duration:1300,
        easing:'ease-out',
        fill:'both'
    });
}

// GOLDEN IMPACT - Glühender Funkenregen
for (let i = 0; i < 100; i++) {
    const spark = document.createElement('div');

    const x = (Math.random() - 0.5) * innerWidth * 1.6;
    const y = -Math.random() * innerHeight * 0.7;
    const size = 3 + Math.random() * 6;

    spark.style.cssText = `
        position:absolute;
        left:50%;
        top:50%;
        width:${size}px;
        height:${size * 2}px;
        border-radius:50%;
        background:#fff4bb;
        box-shadow:
            0 0 10px #ffd700,
            0 0 25px #d4af37;
        z-index:4;
        pointer-events:none;
    `;

    overlay.appendChild(spark);

    spark.animate([
        {
            transform:'translate(0,0) scale(0)',
            opacity:0
        },
        {
            transform:`translate(${x * 0.6}px,${y}px) scale(1)`,
            opacity:1,
            offset:0.3
        },
        {
            transform:`translate(${x}px,${innerHeight * 0.6}px) scale(0.3)`,
            opacity:0
        }
    ], {
        duration:1800 + Math.random() * 1000,
        delay:Math.random() * 150,
        easing:'ease-out',
        fill:'both'
    });
}


        // Goldene Partikelexplosion
        const particles = overlay.querySelector('#golden-particles');

        for (let i = 0; i < 80; i++) {
            const particle = document.createElement('div');

            const angle = Math.random() * Math.PI * 2;
            const distance = 150 + Math.random() *
                Math.max(window.innerWidth, window.innerHeight) * 0.7;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            const size = 2 + Math.random() * 7;

            particle.style.cssText = `
                position:absolute;
                left:50%;
                top:50%;
                width:${size}px;
                height:${size}px;
                border-radius:50%;
                background:#ffd700;
                box-shadow:
                    0 0 8px #ffd700,
                    0 0 16px #d4af37;
            `;

            particles.appendChild(particle);

            particle.animate([
                {
                    transform:'translate(0,0) scale(0)',
                    opacity:0
                },
                {
                    opacity:1,
                    offset:0.15
                },
                {
                    transform:`translate(${x}px,${y}px) scale(0.2)`,
                    opacity:0
                }
            ], {
                duration:1200 + Math.random() * 1600,
                delay:Math.random() * 250,
                easing:'cubic-bezier(0.1,0.6,0.3,1)',
                fill:'both'
            });
        }

        // Animation ausblenden
        setTimeout(() => {
            overlay.style.animation =
                'goldenExit 0.5s ease-in forwards';
        }, 2800);

        setTimeout(() => overlay.remove(), 3300);
    }
// ========================================
// GOLDEN CHECKOUT - HIGH FINISH
// ========================================

const playedCheckouts = new Set();
const playedLegs = new Set();

function showHighfinish(points, player) {

    if (!document.body) return;
    if (document.getElementById('golden-checkout')) return;

    const overlay = document.createElement('div');
    overlay.id = 'golden-checkout';

    overlay.style.cssText = `
        position:fixed;
        inset:0;
        z-index:999999;
        overflow:hidden;
        pointer-events:none;
        display:flex;
        align-items:center;
        justify-content:center;
        background:#000;
    `;

    overlay.innerHTML = `
        <style>
            @keyframes checkoutTitle {
                0% {
                    transform:scale(2);
                    opacity:0;
                }
                100% {
                    transform:scale(1);
                    opacity:1;
                }
            }

            @keyframes checkoutNumber {
                0% {
                    transform:scale(0.1);
                    opacity:0;
                }
                65% {
                    transform:scale(1.2);
                    opacity:1;
                }
                100% {
                    transform:scale(1);
                    opacity:1;
                }
            }

            @keyframes checkoutShine {
                from { background-position:200% center; }
                to { background-position:-200% center; }
            }

            @keyframes checkoutFade {
                from { opacity:1; }
                to { opacity:0; }
            }

            @keyframes checkoutPlayer {
                from {
                    transform:translateY(40px);
                    opacity:0;
                }
                to {
                    transform:translateY(0);
                    opacity:1;
                }
            }
        </style>

        <div style="
            position:absolute;
            inset:0;
            background:
                linear-gradient(
                    rgba(0,0,0,0.35),
                    rgba(0,0,0,0.65)
                ),
                url('${assets}skyline.png')
                center / cover no-repeat;
        "></div>

        <div style="
            position:absolute;
            inset:0;
            background:radial-gradient(
                ellipse at center,
                rgba(212,175,55,0.4),
                transparent 70%
            );
        "></div>

        <div style="
            position:relative;
            z-index:3;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:center;
            gap:10px;
        ">

            <img src="${assets}logo.jpg" style="
                width:min(19vh,200px);
                aspect-ratio:1;
                object-fit:contain;
                border-radius:50%;
                filter:drop-shadow(0 0 25px #d4af37);
                animation:checkoutTitle 0.6s ease-out both;
            ">

            <div style="
                font-family:Impact,Arial Black,sans-serif;
                font-size:clamp(28px,6vw,90px);
                letter-spacing:0.15em;
                color:#f5d77a;
                -webkit-text-fill-color:#f5d77a;
                text-shadow:
                    0 0 15px #ffd700,
                    0 5px 8px #000;
                animation:checkoutTitle 0.6s ease-out both;
            ">HIGH FINISH</div>

            <div style="
                font-family:Impact,Arial Black,sans-serif;
                font-size:min(34vh,38vw);
                font-weight:900;
                line-height:1;
                background:linear-gradient(
                    110deg,
                    #805400 10%,
                    #d4af37 30%,
                    #fff4bb 45%,
                    #ffffff 50%,
                    #ffd700 55%,
                    #b8860b 75%,
                    #805400 90%
                );
                background-size:300% auto;
                background-clip:text;
                -webkit-background-clip:text;
                -webkit-text-fill-color:transparent;
                filter:
                    drop-shadow(0 0 25px #d4af37)
                    drop-shadow(0 8px 4px #000);
                animation:
                    checkoutNumber 0.8s 0.3s ease-out both,
                    checkoutShine 2s linear infinite;
            ">${Number(points)}</div>

            <div id="golden-checkout-player" style="
                font-family:Arial Black,Arial,sans-serif;
                font-size:clamp(18px,4vw,48px);
                font-weight:900;
                color:#f5d77a;
                -webkit-text-fill-color:#f5d77a;
                text-transform:uppercase;
                letter-spacing:0.15em;
                text-shadow:0 0 20px #d4af37;
                animation:checkoutPlayer 0.7s 0.7s both;
            "></div>

        </div>
    `;

    overlay.querySelector(
        '#golden-checkout-player'
    ).textContent = player;

    document.body.appendChild(overlay);

    // Drei goldene Dartpfeile
    for (let i = 0; i < 3; i++) {

        const dart = document.createElement('div');

        dart.style.cssText = `
            position:absolute;
            left:50%;
            top:50%;
            width:min(32vw,360px);
            z-index:2;
            filter:drop-shadow(0 0 15px #ffd700);
        `;

        dart.innerHTML = `
            <svg viewBox="0 0 320 70"
                 width="100%">
                <defs>
                    <linearGradient id="checkoutDartGold${i}"
                        x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#fff4bb"/>
                        <stop offset="45%" stop-color="#d4af37"/>
                        <stop offset="100%" stop-color="#805400"/>
                    </linearGradient>
                </defs>

                <polygon
                    points="0,35 65,30 65,40"
                    fill="#eeeeee"/>

                <rect x="65" y="24"
                    width="100" height="22" rx="8"
                    fill="url(#checkoutDartGold${i})"/>

                <path d="M78 25 V45 M90 25 V45
                         M102 25 V45 M114 25 V45
                         M126 25 V45 M138 25 V45"
                    stroke="#805400"
                    stroke-width="3"/>

                <rect x="165" y="31"
                    width="65" height="8"
                    fill="#d4af37"/>

                <polygon
                    points="225,35 270,4 315,4
                            290,35 315,66 270,66"
                    fill="url(#checkoutDartGold${i})"
                    stroke="#fff4bb"
                    stroke-width="2"/>
            </svg>
        `;

        overlay.appendChild(dart);

        const angle = [-25, 0, 25][i];

        dart.animate([
            {
                transform:
                    `translate(110vw,-50%) rotate(${angle}deg)`,
                opacity:0
            },
            {
                transform:
                    `translate(10vw,-50%) rotate(${angle}deg)`,
                opacity:1,
                offset:0.35
            },
            {
                transform:
                    `translate(-120vw,-50%) rotate(${angle}deg)`,
                opacity:0
            }
        ], {
            duration:950,
            delay:i * 130,
            easing:'ease-out',
            fill:'both'
        });
    }

    // Goldene Druckwelle
    const shockwave = document.createElement('div');

    shockwave.style.cssText = `
        position:absolute;
        left:50%;
        top:50%;
        width:180px;
        height:180px;
        border:8px solid #ffd700;
        border-radius:50%;
        box-shadow:
            0 0 35px #ffd700,
            0 0 80px #d4af37,
            inset 0 0 30px #fff4bb;
        z-index:4;
    `;

    overlay.appendChild(shockwave);

    shockwave.animate([
        {
            transform:'translate(-50%,-50%) scale(0.1)',
            opacity:1
        },
        {
            transform:'translate(-50%,-50%) scale(4)',
            opacity:0.8,
            offset:0.35
        },
        {
            transform:'translate(-50%,-50%) scale(18)',
            opacity:0
        }
    ], {
        duration:1100,
        delay:450,
        easing:'ease-out',
        fill:'both'
    });

    // Bildschirmbeben
    overlay.animate([
        { transform:'scale(1.04) translate(0,0)' },
        { transform:'scale(1.04) translate(-9px,5px)' },
        { transform:'scale(1.04) translate(8px,-5px)' },
        { transform:'scale(1.03) translate(-5px,3px)' },
        { transform:'scale(1) translate(0,0)' }
    ], {
        duration:450,
        delay:450,
        easing:'ease-out'
    });

    // Goldener Funkenregen
    for (let i = 0; i < 140; i++) {

        const spark = document.createElement('div');

        const x =
            (Math.random() - 0.5) * innerWidth * 1.8;

        const y =
            -Math.random() * innerHeight * 0.8;

        const size = 2 + Math.random() * 7;

        spark.style.cssText = `
            position:absolute;
            left:50%;
            top:50%;
            width:${size}px;
            height:${size * 2}px;
            border-radius:50%;
            background:#fff4bb;
            box-shadow:
                0 0 10px #ffd700,
                0 0 25px #d4af37;
            z-index:4;
        `;

        overlay.appendChild(spark);

        spark.animate([
            {
                transform:'translate(0,0) scale(0)',
                opacity:0
            },
            {
                transform:
                    `translate(${x * 0.6}px,${y}px) scale(1)`,
                opacity:1,
                offset:0.3
            },
            {
                transform:
                    `translate(${x}px,${innerHeight * 0.65}px) scale(0.2)`,
                opacity:0
            }
        ], {
            duration:2000 + Math.random() * 1000,
            delay:450 + Math.random() * 200,
            easing:'ease-out',
            fill:'both'
        });
    }

    // Sanft ausblenden
    setTimeout(() => {
        overlay.style.animation =
            'checkoutFade 0.6s ease-in forwards';
    }, 3400);

    setTimeout(() => overlay.remove(), 4000);
}

// Manueller Highfinish-Test
document.addEventListener('keydown', function(e) {
    if (e.altKey && e.code === 'Digit9' && !e.repeat) {
        showHighfinish(120, 'dermicha');
    }
});


// Golden Leg Victory - Animation
function showLegVictory(player) {

    if (document.getElementById('golden-leg-victory')) return;

    const overlay = document.createElement('div');
    overlay.id = 'golden-leg-victory';

    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 999999;
        pointer-events: none;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: radial-gradient(
            ellipse at center,
            #624616 0%,
            #151006 45%,
            #000 85%
        );
        font-family: Arial, sans-serif;
    `;

    overlay.innerHTML = `
        <style>
            @keyframes glvEntrance {
                from {
                    opacity: 0;
                    transform: scale(0.65);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            @keyframes glvLogo {
                from {
                    opacity: 0;
                    transform: translateY(-70px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes glvShine {
                from { background-position: 200% center; }
                to { background-position: -200% center; }
            }

            @keyframes glvPlayer {
                from {
                    opacity: 0;
                    transform: translateY(60px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes glvLaurelLeft {
                from {
                    opacity: 0;
                    transform: rotate(-35deg) scale(0.5);
                }
                to {
                    opacity: 1;
                    transform: rotate(0) scale(1);
                }
            }

            @keyframes glvLaurelRight {
                from {
                    opacity: 0;
                    transform: rotate(35deg) scale(0.5);
                }
                to {
                    opacity: 1;
                    transform: rotate(0) scale(1);
                }
            }

            @keyframes glvSpark {
                from {
                    transform: translateY(-30px);
                    opacity: 0;
                }
                20% { opacity: 1; }
                to {
                    transform: translateY(110vh);
                    opacity: 0;
                }
            }

            @keyframes glvFade {
                to { opacity: 0; }
            }

            .glv-gold {
            #golden-leg-victory img[src$="logo.jpg"] {
    display: block !important;
    margin: 0 auto !important;
}

#golden-leg-victory img[src$="skyline.png"] {
    opacity: 0.35 !important;
    mask-image: radial-gradient(
        ellipse at bottom,
        black 35%,
        transparent 85%
    );
}
            line-height: 1.25 !important;
display: block !important;
padding: 8px 0 !important;
                color: #d4af37;
                background: linear-gradient(
                    110deg,
                    #c9a227 10%,
                    #d4af37 30%,
                    #fff8cc 48%,
                    #ffffff 50%,
                    #d4af37 65%,
                    #c9a227 90%
                );
                background-size: 250% auto;
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                animation: glvShine 2.2s linear infinite;
            }
        </style>

        <img src="${assets}skyline.png"
            style="
                position:absolute;
                bottom:0;
                left:0;
                width:100%;
                height:45%;
                object-fit:contain;
                object-position:bottom;
                opacity:0.35 !important;
mask-image:radial-gradient(
    ellipse at 50% 85%,
    black 10%,
    transparent 65%
) !important;
            "
        >

        <div style="
            position:relative;
            width:90%;
            max-width:1100px;
            text-align:center;
            z-index:3;
        ">

            <img src="${assets}logo.jpg"
                style="
                   display:block !important;
position:relative !important;
left:50% !important;
margin-left:0 !important;
translate:-50% 0;
width:clamp(90px,15vh,170px);
border-radius:50%;
filter:drop-shadow(0 0 25px #d4af37);
animation:glvLogo 0.6s ease-out both;
                "
            >

            <div style="
                position:relative;
                margin-top:25px;
                animation:glvEntrance 0.7s ease-out both;
            ">

                <div id="glv-laurel-left" style="
                    position:absolute;
                    left:0;
                    top:-30px;
                    width:20%;
                    animation:glvLaurelLeft 0.9s ease-out both;
                "></div>

                <div id="glv-laurel-right" style="
                    position:absolute;
                    right:0;
                    top:-30px;
                    width:20%;
                    animation:glvLaurelRight 0.9s ease-out both;
                "></div>

                <div class="glv-gold" style="
                    font-size:clamp(42px,8vw,130px);
                    font-weight:1000;
                    letter-spacing:4px;
                    filter:drop-shadow(0 0 18px #b8860b);
                    white-space:nowrap;
                ">
                    GAME SHOT
                </div>

                <div style="
                    color:#f5d77a;
                    font-size:clamp(20px,3vw,48px);
                    font-weight:900;
                    letter-spacing:10px;
                    margin-top:12px;
                ">
                    LEG WON
                </div>

                <div style="
                    width:50%;
                    height:2px;
                    margin:25px auto;
                    background:linear-gradient(
                        90deg,
                        transparent,
                        #d4af37,
                        #fff4bb,
                        #d4af37,
                        transparent
                    );
                "></div>

                <div id="glv-player"
                    class="glv-gold"
                    style="
                        font-size:clamp(24px,4vw,65px);
                        font-weight:900;
                        letter-spacing:5px;
                        text-transform:uppercase;
                        animation:
                            glvPlayer 0.8s 0.4s both,
                            glvShine 2.2s linear infinite;
                    "
                ></div>

            </div>
        </div>
    `;

    overlay.querySelector('#glv-player').textContent = player;

    // Goldene Lorbeerzweige
    function createLaurel(mirror) {

        let leaves = '';

        for (let i = 0; i < 10; i++) {

            const x = 25 + Math.pow(i / 9, 2) * 65;
            const y = 25 + i * 18;

            leaves += `
                <g transform="
                    translate(${x} ${y})
                    rotate(${-25 - i * 4})
                ">
                    <ellipse
                        cx="-9" cy="-7"
                        rx="6" ry="15"
                        transform="rotate(-35)"
                        fill="#d4af37"
                        stroke="#fff0ad"
                        stroke-width="0.6"
                    />
                    <ellipse
                        cx="10" cy="-7"
                        rx="6" ry="15"
                        transform="rotate(35)"
                        fill="#b8860b"
                        stroke="#f5d77a"
                        stroke-width="0.6"
                    />
                </g>
            `;
        }

        return `
            <svg viewBox="0 0 130 230"
                xmlns="http://www.w3.org/2000/svg"
                style="
                    width:100%;
                    filter:drop-shadow(0 0 8px #b8860b);
                "
            >
                <g transform="${mirror
                    ? 'translate(130 0) scale(-1 1)'
                    : 'translate(0 0)'}">

                    <path
                        d="M105 220 Q5 155 25 15"
                        fill="none"
                        stroke="#d4af37"
                        stroke-width="3"
                    />

                    ${leaves}

                </g>
            </svg>
        `;
    }

    overlay.querySelector('#glv-laurel-left')
        .innerHTML = createLaurel(false);

    overlay.querySelector('#glv-laurel-right')
        .innerHTML = createLaurel(true);

    // Goldener Funkenregen
    for (let i = 0; i < 65; i++) {

        const spark = document.createElement('div');
        const size = 2 + Math.random() * 4;

        spark.style.cssText = `
            position:absolute;
            top:-20px;
            left:${Math.random() * 100}%;
            width:${size}px;
            height:${size}px;
            border-radius:50%;
            background:#ffd76a;
            box-shadow:0 0 10px #d4af37;
            z-index:2;
            animation:glvSpark
                ${1.8 + Math.random() * 1.7}s
                ${Math.random() * 1.2}s
                linear both;
        `;

        overlay.appendChild(spark);
    }

    document.body.appendChild(overlay);

    setTimeout(() => {
        overlay.style.animation = 'glvFade 0.5s forwards';
    }, 3000);

    setTimeout(() => {
        overlay.remove();
    }, 3500);
}
// Golden Match Victory Animation
const playedMatches = new Set();

function showMatchVictory(player, score) {
    if (!document.body) return;
    if (document.getElementById('golden-match-victory')) return;

    const overlay = document.createElement('div');
    overlay.id = 'golden-match-victory';

    overlay.innerHTML = `
        <style>
            @keyframes gmvEntrance {
                0% { transform: scale(0.1); opacity: 0; }
                65% { transform: scale(1.08); opacity: 1; }
                100% { transform: scale(1); opacity: 1; }
            }

            @keyframes gmvShine {
                0% { background-position: 200% center; }
                100% { background-position: -200% center; }
            }

            @keyframes gmvShockwave {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(18); opacity: 0; }
            }

            @keyframes gmvFlash {
                0%, 100% { opacity: 0; }
                25% { opacity: 0.85; }
            }

            @keyframes gmvConfetti {
                0% {
                    transform: translateY(-10vh) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(115vh) rotate(900deg);
                    opacity: 0;
                }
            }

            @keyframes gmvFirework {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(var(--fx), var(--fy)) scale(0.2);
                    opacity: 0;
                }
            }

            @keyframes gmvFade {
                to { opacity: 0; }
            }

            @keyframes gmvGlow {
                0%, 100% {
                    filter: drop-shadow(0 0 15px #d4af37);
                }
                50% {
                    filter: drop-shadow(0 0 40px #ffd700);
                }
            }

            #golden-match-victory {
                position: fixed;
                inset: 0;
                z-index: 999999;
                overflow: hidden;
                pointer-events: none;
                background:
                    linear-gradient(
                        rgba(0,0,0,0.55),
                        rgba(0,0,0,0.75)
                    ),
                    url('${assets}skyline.png')
                    center / cover no-repeat;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            #golden-match-victory .gmv-content {
                position: relative;
                z-index: 5;
                text-align: center;
                width: 95%;
                animation: gmvEntrance 0.9s both;
            }

            #golden-match-victory .gmv-logo {
                width: min(20vh, 220px);
                border-radius: 50%;
                animation: gmvGlow 2s infinite;
                margin: 0 auto 15px;
                display: block;
            }

            #golden-match-victory .gmv-gold {
                background: linear-gradient(
                    110deg,
                    #8c6215,
                    #d4af37,
                    #fff4bd,
                    #ffd700,
                    #8c6215
                );
                background-size: 250% auto;
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                animation: gmvShine 3s linear infinite;
                font-family: Impact, sans-serif;
                font-weight: 900;
                line-height: 1.05;
            }

            #golden-match-victory .gmv-title {
                font-size: clamp(36px, 8vw, 150px);
                letter-spacing: 0.04em;
            }

            #golden-match-victory .gmv-player {
                font-size: clamp(24px, 4vw, 75px);
                color: white;
                font-weight: 900;
                text-transform: uppercase;
                letter-spacing: 0.08em;
                text-shadow: 0 0 20px #d4af37;
                margin-top: 15px;
            }

            #golden-match-victory .gmv-score {
                font-size: clamp(70px, 14vw, 240px);
                margin-top: 10px;
            }

            #golden-match-victory .gmv-footer {
                color: #d4af37;
                font-size: clamp(14px, 2vw, 30px);
                font-weight: 800;
                letter-spacing: 0.15em;
                margin-top: 15px;
            }
        </style>

        <div class="gmv-content">
            <img class="gmv-logo"
                 src="${assets}logo.jpg">

            <div class="gmv-title gmv-gold">
                MATCH VICTORY
            </div>

            <div class="gmv-player"></div>

            <div class="gmv-score gmv-gold"></div>

            <div class="gmv-footer">
                DARTSLIGA DORTMUND
            </div>
        </div>
    `;

    overlay.querySelector('.gmv-player').textContent = player;
    overlay.querySelector('.gmv-score').textContent = score;

    document.body.appendChild(overlay);

    // Goldener Lichtblitz
    const flash = document.createElement('div');

    flash.style.cssText = `
        position:absolute;
        inset:0;
        background:#fff1b0;
        z-index:10;
        animation:gmvFlash 0.65s both;
    `;

    overlay.appendChild(flash);

    // Goldene Schockwellen
    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');

        wave.style.cssText = `
            position:absolute;
            top:50%;
            left:50%;
            width:120px;
            height:120px;
            border:5px solid #ffd700;
            border-radius:50%;
            box-shadow:0 0 35px #d4af37;
            z-index:3;
            animation:gmvShockwave
                1.5s ${i * 0.25}s both;
        `;

        overlay.appendChild(wave);
    }

    // Goldener Konfettiregen
    const colors = [
        '#d4af37',
        '#ffd700',
        '#fff4bd',
        '#b8860b',
        '#ffffff'
    ];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        confetti.style.cssText = `
            position:absolute;
            top:-30px;
            left:${Math.random() * 100}%;
            width:${5 + Math.random() * 7}px;
            height:${8 + Math.random() * 12}px;
            background:${color};
            box-shadow:0 0 6px ${color};
            z-index:4;
            animation:gmvConfetti
                ${2.5 + Math.random() * 2}s
                ${Math.random() * 1.8}s
                linear both;
        `;

        overlay.appendChild(confetti);
    }

    // Goldenes Feuerwerk
    function firework(x, y) {
        if (!overlay.isConnected) return;

        for (let i = 0; i < 36; i++) {
            const spark = document.createElement('div');
            const angle = Math.PI * 2 * i / 36;
            const distance = 80 + Math.random() * 180;

            spark.style.cssText = `
                position:absolute;
                left:${x}%;
                top:${y}%;
                width:5px;
                height:5px;
                border-radius:50%;
                background:#fff4bd;
                box-shadow:0 0 12px #ffd700;
                z-index:3;
                --fx:${Math.cos(angle) * distance}px;
                --fy:${Math.sin(angle) * distance}px;
                animation:gmvFirework 1.3s ease-out both;
            `;

            overlay.appendChild(spark);

            setTimeout(() => spark.remove(), 1400);
        }
    }

    setTimeout(() => firework(18, 30), 500);
    setTimeout(() => firework(82, 30), 900);
    setTimeout(() => firework(25, 65), 1500);
    setTimeout(() => firework(75, 65), 2100);
    setTimeout(() => firework(15, 25), 2800);
    setTimeout(() => firework(85, 25), 3500);

    // Animation ausblenden
    setTimeout(() => {
        overlay.style.animation = 'gmvFade 0.6s forwards';
    }, 5400);

    setTimeout(() => {
        overlay.remove();
    }, 6000);
}

// Manueller Match Victory Test - ALT + 6
document.addEventListener('keydown', function(e) {
    if (e.altKey && e.code === 'Digit6' && !e.repeat) {
        showMatchVictory('DERMICHA', '6 : 3');
    }
});
// Manueller Leg Victory Test - ALT + 7
document.addEventListener('keydown', function(e) {
    if (e.altKey && e.code === 'Digit7' && !e.repeat) {
        showLegVictory('dermicha');
    }
});
    // Manueller Animationstest
    document.addEventListener('keydown', function (e) {
        if (e.altKey && e.code === 'Digit8' && !e.repeat) {
            showAnimation();
        }
    });

})();
