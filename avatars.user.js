// ==UserScript==
// @name         Dartsliga Dortmund - Golden Player Avatars
// @namespace    dartsliga-dortmund
// @version      1.3
// @description  Custom Black & Gold Player Avatars
// @match        https://play.autodarts.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    const assets = 'https://raw.githubusercontent.com/mirichter77-eng/dartsliga-dortmund-autodarts-theme/main/';

    const avatars = {
        'dermicha': 'micha.webp',
        'micha': 'micha.webp',
        'david': 'david.webp',
        'carsten': 'carsten.webp',
        'rené': 'rene.webp',
        'rene': 'rene.webp',
        'gian': 'gia.webp',
        'gia': 'gia.webp',
        'donna': 'donna.webp'
    };

    function updateAvatars() {

        if (!location.pathname.startsWith('/matches/')) return;

        document.querySelectorAll('span.font-display').forEach(el => {

            const name = el.textContent.trim().toLowerCase();

            if (!Object.hasOwn(avatars, name)) return;

            const avatar = el.parentElement?.parentElement?.parentElement?.parentElement?.querySelector('img');

            if (!avatar) return;

            const url = assets + avatars[name];

            if (avatar.src !== url) {
                avatar.src = url;
            }

   avatar.style.borderRadius = '50%';
avatar.style.boxShadow = 'inset 0 0 0 1px #d4af37';

avatar.parentElement.style.borderRadius = '50%';
avatar.parentElement.style.boxShadow =
    '0 0 0 1.5px #d4af37, 0 0 8px rgba(212,175,55,0.5)';
        });
    }

    let scheduled = false;

    const observer = new MutationObserver(() => {
        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            updateAvatars();
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src'],
        characterData: true
    });

    updateAvatars();

    console.log('[Golden Player Avatars] Version 1.1 geladen');

})();
