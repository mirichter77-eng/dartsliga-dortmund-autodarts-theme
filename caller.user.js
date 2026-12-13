
// ==UserScript==
// @name         Golden Caller
// @namespace    Dartsliga Dortmund
// @version      0.2
// @description  Custom Caller für Autodarts
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const soundPath = 'http://127.0.0.1:8765/';


// Golden Caller – Audio-Warteschlange
const audioQueue = [];
let isPlaying = false;

function playSound(file) {
    audioQueue.push(file);
    playNextSound();
}

function playNextSound() {
    if (isPlaying || audioQueue.length === 0) {
        return;
    }

    isPlaying = true;

    const file = audioQueue.shift();
    const audio = new Audio(soundPath + file);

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



// Automatische Punkteansage
const OriginalWebSocket = window.WebSocket;

window.WebSocket = class extends OriginalWebSocket {
    constructor(...args) {
        super(...args);

        this.addEventListener('message', function (event) {
            try {
                const message = JSON.parse(event.data);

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
        playSound('yr_' + score + '.wav');
    }
}


// Game Shot und Matchgewinn
if (
    message.channel === 'autodarts.matches' &&
    message.data?.event === 'game_shot'
) {
    const type = message.data?.body?.type;

    if (type === 'match') {
        console.log('[Golden Caller] Match gewonnen');
        playSound('matchon.mp3');
    } else {
        console.log('[Golden Caller] Game Shot');
        playSound('gameshot.mp3');
    }
}

                if (
                    message.channel === 'autodarts.matches' &&
                    message.data?.event === 'turn_end'
                ) {
                    const points = message.data?.body?.points;

                    if (
                        Number.isInteger(points) &&
                        points >= 0 &&
                        points <= 180
                    ) {
                        console.log('[Golden Caller] Punkte:', points);
                        playSound(points + '.wav');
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
            playSound('180.wav');
        }
    });

    console.log('[Golden Caller] v0.1 geladen');

})();
