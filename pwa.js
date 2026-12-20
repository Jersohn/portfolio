(function () {
    const DISMISS_KEY = 'portfolio-pwa-dismissed';
    const script = document.querySelector('script[src$="pwa.js"]');
    const rootUrl = script ? new URL('.', script.src) : new URL('./', window.location.href);

    function isStandalone() {
        return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    }

    function isIos() {
        return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    }

    function translate(key, fallback) {
        if (typeof window.t === 'function') {
            const value = window.t(key);
            if (value) return value;
        }
        return fallback;
    }

    function registerWorker() {
        if (!('serviceWorker' in navigator)) return;
        window.addEventListener('load', function () {
            navigator.serviceWorker.register(new URL('sw.js', rootUrl).href, {
                scope: rootUrl.pathname
            }).catch(function () {});
        });
    }

    function hideBanner(banner) {
        if (banner) banner.remove();
    }

    function showBanner(options) {
        if (document.querySelector('.pwa-banner') || isStandalone()) return;
        if (localStorage.getItem(DISMISS_KEY) === '1') return;

        const banner = document.createElement('aside');
        banner.className = 'pwa-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-live', 'polite');
        banner.innerHTML =
            '<div class="pwa-banner-copy">' +
                '<strong data-i18n="pwa.title">' + translate('pwa.title', 'Install this portfolio') + '</strong>' +
                '<p data-i18n="' + (options.ios ? 'pwa.ios' : 'pwa.text') + '">' +
                    translate(options.ios ? 'pwa.ios' : 'pwa.text', options.ios
                        ? 'On iPhone: tap Share, then Add to Home Screen.'
                        : 'Add it to your home screen for quick access, even offline.') +
                '</p>' +
            '</div>' +
            '<div class="pwa-banner-actions">' +
                (options.ios ? '' : '<button type="button" class="btn btn-filled pwa-install" data-i18n="pwa.install">' + translate('pwa.install', 'Install app') + '</button>') +
                '<button type="button" class="btn pwa-later" data-i18n="pwa.later">' + translate('pwa.later', 'Later') + '</button>' +
            '</div>';

        document.body.appendChild(banner);

        const later = banner.querySelector('.pwa-later');
        later.addEventListener('click', function () {
            localStorage.setItem(DISMISS_KEY, '1');
            hideBanner(banner);
        });

        const install = banner.querySelector('.pwa-install');
        if (install && options.promptEvent) {
            install.addEventListener('click', async function () {
                options.promptEvent.prompt();
                await options.promptEvent.userChoice;
                hideBanner(banner);
            });
        }
    }

    registerWorker();

    if (isStandalone()) return;

    let deferredPrompt = null;

    window.addEventListener('beforeinstallprompt', function (event) {
        event.preventDefault();
        deferredPrompt = event;
        showBanner({ promptEvent: deferredPrompt, ios: false });
    });

    window.addEventListener('appinstalled', function () {
        localStorage.setItem(DISMISS_KEY, '1');
        hideBanner(document.querySelector('.pwa-banner'));
    });

    if (isIos()) {
        window.addEventListener('load', function () {
            showBanner({ ios: true });
        });
    }
})();
