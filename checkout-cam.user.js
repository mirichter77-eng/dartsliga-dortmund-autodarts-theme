// ==UserScript==
// @name         Golden Checkout Cam
// @namespace    Dartsliga Dortmund
// @version      0.1
// @description  Automatischer Checkout-Zoom
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    let remaining = null;
    let dartCount = 0;
    let matchId = null;
    let zoomTimer;
    let pendingZoom;
    let activeBoard = null;

    function resetZoom() {
        clearTimeout(pendingZoom);
        clearTimeout(zoomTimer);

        if (activeBoard) {
            activeBoard.style.transform = 'scale(1)';
            activeBoard = null;
        }
    }

    function showZoom() {

        const hits = document.querySelectorAll(
            'svg[viewBox="0 0 1000 1000"] circle[r="5"][cx][cy]'
        );

        const hit = hits[hits.length - 1];

        if (!hit) return;

        const svg = hit.closest('svg');
        const board = svg.parentElement;

        const x = (Number(hit.getAttribute('cx')) + 500) / 10;
        const y = (Number(hit.getAttribute('cy')) + 500) / 10;

        resetZoom();

        activeBoard = board;

        board.style.transition = 'transform 0.6s ease-in-out';
        board.style.transformOrigin = `${x}% ${y}%`;
        board.style.transform = 'scale(2.5)';

        console.log('[Golden Checkout Cam] Zoom', x, y);

        zoomTimer = setTimeout(resetZoom, 2000);
    }

    function isDoubleFinish(score) {
        return score === 50 ||
            (score >= 2 && score <= 40 && score % 2 === 0);
    }

    const OriginalWebSocket = window.WebSocket;

    window.WebSocket = class extends OriginalWebSocket {

        constructor(...args) {
            super(...args);

            this.addEventListener('message', function(event) {

                try {
                    const message = JSON.parse(event.data);

                    if (message.channel !== 'autodarts.matches') return;

                    const data = message.data;
                    const body = data?.body;

                    if (!body) return;

                    if (data.event === 'turn_start') {

                        resetZoom();

                        matchId = data.matchId;
                        remaining = Number(body.score);
                        dartCount = 0;
                    }

                    if (data.matchId !== matchId) return;

                    if (data.event === 'game_shot') {

                        remaining = null;
                        resetZoom();
                    }

                    if (data.event === 'throw') {

                        if (remaining === null) return;

                        const segment = body.segment;

                        if (!segment) return;

                        const points = Number(segment.number) *
                            Number(segment.multiplier);

                        if (!Number.isFinite(points)) return;

                        dartCount++;

                        const checkoutAttempt =
                            isDoubleFinish(remaining);

                        remaining -= points;

                        if (checkoutAttempt && remaining !== 0) {

                            console.log(
                                '[Golden Checkout Cam] Checkout-Versuch',
                                segment.name
                            );

                            clearTimeout(pendingZoom);
                            pendingZoom = setTimeout(showZoom, 150);
                        }

                        if (remaining <= 1 || dartCount >= 3) {
                            remaining = null;
                        }
                    }

                } catch (error) {
                    // Andere Nachrichten ignorieren
                }
            });
        }
    };

    console.log('[Golden Checkout Cam] Version 0.1 geladen');

})();
