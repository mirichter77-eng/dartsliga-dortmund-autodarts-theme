
 // ==UserScript==
// @name         Golden Checkout Cam
// @namespace    Dartsliga Dortmund
// @version      0.2
// @description  Automatischer Checkout-Zoom via WebSocket
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
    'use strict';

    const ZOOM_FACTOR = 2.5;
    const ZOOM_DURATION = 2000;
    const BOARD_RADIUS = 37.5;

    let remaining = null;
    let dartCount = 0;
    let matchId = null;
    let zoomTimer;
    let pendingTimer;
    let activeBoard = null;
    let originalStyles = null;
    let latestThrow = null;
    let pendingAttempt = null;

    function resetZoom() {

        clearTimeout(zoomTimer);

        if (activeBoard && originalStyles) {

            activeBoard.style.transform =
                originalStyles.transform;

            activeBoard.style.transformOrigin =
                originalStyles.transformOrigin;

            activeBoard.style.transition =
                originalStyles.transition;
        }

        activeBoard = null;
        originalStyles = null;
    }

    function showZoom(coords) {

        if (!coords) return;

        const cx = Number(coords.x);
        const cy = Number(coords.y);

        if (!Number.isFinite(cx) ||
            !Number.isFinite(cy)) return;

        const board = document.querySelector(
            '[aria-label="Dartboard"]'
        );

        if (!board) {
            console.log(
                '[Golden Checkout Cam] Board nicht gefunden'
            );
            return;
        }

        const x = Math.max(0, Math.min(100,
            50 + cx * BOARD_RADIUS
        ));

        const y = Math.max(0, Math.min(100,
            50 - cy * BOARD_RADIUS
        ));

        resetZoom();

        activeBoard = board;

        originalStyles = {
            transform: board.style.transform,
            transformOrigin: board.style.transformOrigin,
            transition: board.style.transition
        };

        board.style.transition =
            'transform 0.6s ease-in-out';

        board.style.transformOrigin =
            `${x}% ${y}%`;

        board.style.transform =
            `scale(${ZOOM_FACTOR})`;

        console.log(
            '[Golden Checkout Cam] WebSocket-Zoom',
            x, y
        );

        zoomTimer = setTimeout(
            resetZoom,
            ZOOM_DURATION
        );
    }

    function isDoubleFinish(score) {

        return score === 50 ||
            (score >= 2 &&
             score <= 40 &&
             score % 2 === 0);
    }

    function tryPendingZoom() {

        if (!pendingAttempt || !latestThrow) return;

        if (latestThrow.matchId !==
            pendingAttempt.matchId) return;

        if (latestThrow.count !==
            pendingAttempt.count) return;

        if (latestThrow.name !==
            pendingAttempt.name) return;

        if (Math.abs(latestThrow.time -
            pendingAttempt.time) > 1000) return;

        const coords = latestThrow.coords;

        pendingAttempt = null;
        clearTimeout(pendingTimer);

        showZoom(coords);
    }

    const OriginalWebSocket = window.WebSocket;

    window.WebSocket = class extends OriginalWebSocket {

        constructor(...args) {

            super(...args);

            this.addEventListener('message', function(event) {

                try {

                    const message = JSON.parse(event.data);

                    if (message.channel !==
                        'autodarts.matches') return;

                    const data = message.data;

                    if (!data) return;

                    // Trefferkoordinaten aus Match-State

                    if (message.topic?.endsWith('.state')) {

                        const turn = data.turns?.[0];
                        const throws = turn?.throws;

                        if (throws?.length) {

                            const hit = throws[throws.length - 1];

                            if (hit?.coords) {

                                latestThrow = {
                                    matchId: data.id,
                                    count: throws.length,
                                    name: hit.segment?.name,
                                    coords: hit.coords,
                                    time: Date.now()
                                };

                                tryPendingZoom();
                            }
                        }

                        return;
                    }

                    const body = data.body;

                    if (!body) return;

                    // Neue Aufnahme

                    if (data.event === 'turn_start') {

                        resetZoom();

                        clearTimeout(pendingTimer);

                        pendingAttempt = null;
                        latestThrow = null;

                        matchId = data.matchId;
                        remaining = Number(body.score);
                        dartCount = 0;
                    }

                    if (data.matchId !== matchId) return;

                    // Erfolgreicher Checkout

                    if (data.event === 'game_shot') {

                        remaining = null;
                        pendingAttempt = null;

                        clearTimeout(pendingTimer);
                        resetZoom();
                    }

                    // Einzelner Dart

                    if (data.event === 'throw') {

                        if (remaining === null) return;

                        const segment = body.segment;

                        if (!segment) return;

                        const points =
                            Number(segment.number) *
                            Number(segment.multiplier);

                        if (!Number.isFinite(points)) return;

                        dartCount++;

                        const checkoutAttempt =
                            isDoubleFinish(remaining);

                        remaining -= points;

                        if (checkoutAttempt &&
                            remaining !== 0) {

                            console.log(
                                '[Golden Checkout Cam] Checkout-Versuch',
                                segment.name
                            );

                            clearTimeout(pendingTimer);

                            if (body.coords) {

                                pendingAttempt = null;

                                showZoom(body.coords);

                            } else {

                                pendingAttempt = {
                                    matchId: matchId,
                                    count: dartCount,
                                    name: segment.name,
                                    time: Date.now()
                                };

                                pendingTimer = setTimeout(() => {

                                    if (pendingAttempt) {

                                        console.log(
                                            '[Golden Checkout Cam] Keine passenden Koordinaten'
                                        );

                                        pendingAttempt = null;
                                    }

                                }, 1000);

                                tryPendingZoom();
                            }
                        }

                        if (remaining <= 1 ||
                            dartCount >= 3) {

                            remaining = null;
                        }
                    }

                } catch (error) {
                    // Andere Nachrichten ignorieren
                }
            });
        }
    };

    console.log(
        '[Golden Checkout Cam] Version 0.2 geladen'
    );

})();
