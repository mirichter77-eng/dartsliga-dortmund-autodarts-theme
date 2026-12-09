// ==UserScript==
// @name         Dartsliga Dortmund - Golden Animations
// @namespace    dartsliga-dortmund
// @version      0.5
// @description  Black & Gold Animation Engine
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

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

    if (
        state.variant === 'X01' &&
        state.gameFinished === true &&
        state.turnBusted === false &&
        state.gameWinner >= 0 &&
        state.gameScores?.[state.gameWinner] === 0 &&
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



    // Manueller Animationstest
    document.addEventListener('keydown', function (e) {
        if (e.altKey && e.code === 'Digit8' && !e.repeat) {
            showAnimation();
        }
    });

})();
