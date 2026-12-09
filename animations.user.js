// ==UserScript==
// @name         Dartsliga Dortmund - Golden Animations
// @namespace    dartsliga-dortmund
// @version      0.2
// @description  Black & Gold Animation Engine
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';
// Golden Animation Event Listener
const OriginalWebSocket = window.WebSocket;

window.WebSocket = class extends OriginalWebSocket {
    constructor(...args) {
        super(...args);

        this.addEventListener('message', function (event) {
            try {
                const message = JSON.parse(event.data);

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

    function showAnimation() {
        const overlay = document.createElement('div');

        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 999999;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0,0,0,0.85);
            pointer-events: none;
        `;

        const title = document.createElement('div');

        title.textContent = '180';
        title.style.cssText = `
            font-size: 180px;
            font-weight: 900;
            font-family: Arial, sans-serif;
            color: #d4af37;
            text-shadow:
                0 0 20px #d4af37,
                0 0 50px #d4af37,
                0 0 100px #806b30;
        `;

        overlay.appendChild(title);
        document.body.appendChild(overlay);

        title.animate([
            { transform: 'scale(0.2)', opacity: 0 },
            { transform: 'scale(1.2)', opacity: 1 },
            { transform: 'scale(1)', opacity: 1 }
        ], {
            duration: 700,
            fill: 'forwards'
        });

        setTimeout(() => overlay.remove(), 3000);
    }

    document.addEventListener('keydown', function (e) {
        if (e.altKey && e.code === 'Digit8' && !e.repeat) {
            showAnimation();
        }
    });
})();
