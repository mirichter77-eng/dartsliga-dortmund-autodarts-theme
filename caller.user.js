
// ==UserScript==
// @name         Golden Caller
// @namespace    Dartsliga Dortmund
// @version      0.4
// @description  Custom Caller für Autodarts
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

const basePath = 'http://127.0.0.1:8765/';

const soundPacks = {
    RussBray: {
        name: 'Russ Bray',
        folder: 'RussBray',
        scoreExtension: 'wav',
        checkoutExtension: 'wav'
    },
    DartCounter: {
        name: 'DartCounter',
        folder: 'DartCounter',
        scoreExtension: 'mp3',
        checkoutExtension: 'mp3'
    }
};

let activePack = localStorage.getItem('goldenCallerPack');

if (!Object.hasOwn(soundPacks, activePack)) {
    activePack = 'RussBray';
}

    function getSoundFile(type, value) {

    const pack = soundPacks[activePack];

    if (activePack === 'DartCounter') {
        switch (type) {
            case 'score':
                return 'caller/' + value + '.mp3';

            case 'checkout':
                return 'yourequire/' + value + '.mp3';

            case 'leg':
                return 'gameshot/legs/' + value + '.mp3';

            case 'match':
                return 'texts/gameshotandthematch.mp3';

            case 'gameon':
                return 'texts/gameon.mp3';

            case 'welcome':
                return 'john/welcome_friendly_match.mp3';
        }
    }

    switch (type) {
        case 'score':
            return value + '.' + pack.scoreExtension;

        case 'checkout':
            return 'yr_' + value + '.' + pack.checkoutExtension;

        case 'leg':
            return 'gameshot.mp3';

        case 'match':
    return 'matchon.mp3';

case 'gameon':
    return 'gameon.wav';
    }

    return null;
}


// Golden Caller – Audio-Warteschlange
const audioQueue = [];
let isPlaying = false;

function playSound(file) {
    if (!file) return;

const soundPath = basePath + soundPacks[activePack].folder + '/';
audioQueue.push(soundPath + file);
    playNextSound();
}

function playNextSound() {
    if (isPlaying || audioQueue.length === 0) {
        return;
    }

    isPlaying = true;

    const file = audioQueue.shift();
const audio = new Audio(file);
    function finishSound() {
        audio.onended = null;
        audio.onerror = null;
        isPlaying = false;
        playNextSound();
    }

    audio.onended = finishSound;

    audio.onerror = function () {
        console.error('[Golden Caller] Audiofehler:', file);
        finishSound();
    };

    audio.play().catch(error => {
        console.error('[Golden Caller]', error);
        if (audio.onended !== null) {
            finishSound();
        }
    });
}


// Schutz vor doppelten Game-On-Ansagen
    const announcedLegs = new Set();


    // Golden Caller – Bull-Off Verwaltung
const matchVariants = new Map();
const announcedBullWinners = new Set();

// Automatische Punkteansage
const OriginalWebSocket = window.WebSocket;

window.WebSocket = class extends OriginalWebSocket {
    constructor(...args) {
        super(...args);

        this.addEventListener('message', function (event) {
            try {
                const message = JSON.parse(event.data);
                // Golden Caller – Spielmodus beim Lobby-Start erfassen
if (
    message.channel === 'autodarts.lobbies' &&
    message.data?.event === 'start'
) {
    const matchId = message.data.id;
    const variant = message.data.body?.variant;

    if (matchId && variant) {
        matchVariants.set(matchId, variant);

        console.log('[Golden Caller] Spielmodus:', variant);
    }
}

               // Golden Caller – Spielmodus aktualisieren
if (
    message.channel === 'autodarts.matches' &&
    message.topic?.endsWith('.state')
) {
    const matchId = message.data?.id;
    const variant = message.data?.variant;

    if (matchId && variant) {
        matchVariants.set(matchId, variant);
    }
}
                if (
    message.channel === 'autodarts.matches' ||
    message.channel === 'autodarts.lobbies'
) {
    console.log('[Golden Caller DEBUG]', message);
}

               // Golden Caller - Neues Leg
if (
    message.channel === 'autodarts.matches' &&
    message.data?.event === 'game_on' &&
    message.data?.body?.leg >= 1
) {
    const matchId = message.data.matchId;
    const leg = message.data.body.leg;
    const legKey = `${matchId}:${leg}`;

    if (!announcedLegs.has(legKey)) {
        announcedLegs.add(legKey);

        console.log('[Golden Caller] Game On - Leg:', leg);
        playSound(getSoundFile('gameon'));
    }
}

// Golden Caller - Game On
if (
    message.channel === 'autodarts.lobbies' &&
    message.data?.event === 'start' &&
    message.data?.body?.variant !== 'Bull-off'
) {
    const matchId = message.data.id;
    const legKey = `${matchId}:1`;

    if (matchId && !announcedLegs.has(legKey)) {
        announcedLegs.add(legKey);

        console.log('[Golden Caller] Game On');
        playSound(getSoundFile('gameon'));
    }
}



// You Require Ansage
if (
    message.channel === 'autodarts.matches' &&
    message.data?.event === 'turn_start'
) {
    const body = message.data.body;
    const score = body?.score;

    if (
        body?.isCheckout === true &&
        Number.isInteger(score) &&
        score >= 2 &&
        score <= 170
    ) {
        console.log('[Golden Caller] You Require:', score);
        playSound(getSoundFile('checkout', score));
    }
}

// Golden Caller - Bull-Off Gewinner
if (
    message.channel === 'autodarts.matches' &&
    message.data?.event === 'game_shot' &&
    matchVariants.get(message.data.matchId) === 'Bull-off'
) {
    const matchId = message.data.matchId;

    if (!announcedBullWinners.has(matchId)) {
        announcedBullWinners.add(matchId);

        console.log('[Golden Caller] Bull-Off gewonnen', message.data);
    }
}

// Game Shot und Matchgewinn
if (
    message.channel === 'autodarts.matches' &&
    message.data?.event === 'game_shot' &&
    matchVariants.get(message.data.matchId) !== 'Bull-off'
) {
    const type = message.data?.body?.type;

    if (type === 'match') {
        console.log('[Golden Caller] Match gewonnen');
        playSound(getSoundFile('match'));
    } else {
        console.log('[Golden Caller] Game Shot');
        playSound(getSoundFile('leg', message.data?.body?.number));
    }
}

    if (
        message.channel === 'autodarts.matches' &&
        message.data?.event === 'turn_end' &&
        matchVariants.get(message.data.matchId) !== 'Bull-off'
) {
                    const points = message.data?.body?.points;

                    if (
                        Number.isInteger(points) &&
                        points >= 0 &&
                        points <= 180
                    ) {
                        console.log('[Golden Caller] Punkte:', points);
                        playSound(getSoundFile('score', points));
                    }
                }
            } catch (error) {
                // Andere Nachrichten ignorieren
            }
        });
    }
};





    // Manueller Caller-Test
    document.addEventListener('keydown', function (event) {
        if (event.code === 'F8') {
            event.preventDefault();
            console.log('[Golden Caller] Testtaste erkannt');
            playSound(getSoundFile('score', 180));
        }
    });

 // Golden Caller – Auswahlmenü
function createCallerMenu() {

    if (document.getElementById('golden-caller-menu')) return;

    const menu = document.createElement('div');
    menu.id = 'golden-caller-menu';

    menu.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 120px;
        z-index: 9999;
        background: #101010;
        border: 1px solid #d4af37;
        border-radius: 8px;
        padding: 5px 12px;
        color: #d4af37;
        box-shadow: 0 0 12px rgba(212,175,55,0.3);
        font-family: Arial, sans-serif;
    `;

    menu.innerHTML = `
        <div style="font-size:12px;
                    font-weight:bold;
                    margin-bottom:6px;">
            🔊 GOLDEN CALLER
        </div>

        <select id="golden-caller-select"
                style="background:#181818;
                       color:#d4af37;
                       border:1px solid #d4af37;
                       border-radius:4px;
                       padding:6px;
                       width:100%;
                       cursor:pointer;">
            <option value="RussBray">Russ Bray</option>
            <option value="DartCounter" disabled>
                DartCounter (Coming Soon)
            </option>
        </select>
    `;

    document.body.appendChild(menu);

    const select = menu.querySelector('select');

    select.value = activePack;

    select.addEventListener('change', function () {
        activePack = this.value;

        localStorage.setItem('goldenCallerPack', activePack);

        console.log('[Golden Caller] Aktiv:',
                    soundPacks[activePack].name);

        playSound(getSoundFile('score', 180));
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCallerMenu);
} else {
    createCallerMenu();
}
    // Golden Caller – Seitenabhängige Position
function updateCallerMenu() {

    const menu = document.getElementById('golden-caller-menu');

    if (!menu) return;

    const path = location.pathname;

    if (path === '/') {

        menu.style.display = 'block';
        menu.style.top = '7px';
menu.style.left = '120px';
        menu.style.bottom = 'auto';

    } else if (path.startsWith('/lobby/')) {

        menu.style.display = 'block';
        menu.style.top = 'auto';
        menu.style.bottom = '20px';
        menu.style.left = '20px';

    } else {

        menu.style.display = 'none';

    }
}

setInterval(updateCallerMenu, 300);
    console.log('[Golden Caller] v0.3 geladen');

})();
