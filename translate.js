/* IQ Math — French translation button.
 * Adds a floating button on every page. Clicking it sets the Google
 * Translate cookie and reloads, so the page opens in French; clicking
 * again removes the cookie and returns to English.
 */
(function () {
    'use strict';

    /* ---------- styles ---------- */
    var style = document.createElement('style');
    style.textContent =
        '#iq-translate-widget{position:fixed;bottom:18px;right:18px;z-index:99999;}' +
        '.iq-translate-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:none;cursor:pointer;' +
        'border-radius:50px;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;font-weight:800;font-size:0.95rem;' +
        'box-shadow:0 4px 14px rgba(0,0,0,0.25);transition:transform .2s;font-family:inherit;}' +
        '.iq-translate-btn:hover{transform:translateY(-2px);}' +
        /* Keep the widget container technically rendered but out of sight. */
        '#iq-google-translate{position:absolute;top:-9999px;left:-9999px;width:200px;height:30px;overflow:hidden;}' +
        /* Hide Google's top banner and stop it from pushing the page down. */
        '.goog-te-banner-frame{display:none !important;}' +
        '.skiptranslate{top:0 !important;}' +
        'body{top:0 !important;}';
    document.head.appendChild(style);

    /* ---------- current language from the translation cookie ---------- */
    function readGoogTrans() {
        var match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
        return match ? decodeURIComponent(match[1]) : '';
    }
    var isFrench = readGoogTrans().indexOf('/fr') !== -1;

    /* ---------- widget host div (must exist before the element script runs) ---------- */
    var host = document.createElement('div');
    host.id = 'iq-google-translate';
    document.body.appendChild(host);

    /* ---------- the floating button ---------- */
    var widget = document.createElement('div');
    widget.id = 'iq-translate-widget';
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'iq-translate-btn';
    widget.appendChild(button);
    document.body.appendChild(widget);

    function updateButton() {
        if (isFrench) {
            button.innerHTML = '🇬🇧 Show English';
        } else {
            button.innerHTML = '🇫🇷 Traduire en français';
        }
    }
    updateButton();

    button.addEventListener('click', function () {
        if (isFrench) {
            // Back to English: expire the cookie so the next load stays original.
            document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
        } else {
            // Switch to French: the widget reads this cookie on load.
            document.cookie = 'googtrans=%2Fen%2Ffr; path=/';
            document.cookie = 'googtrans=/en/fr; path=/';
        }
        window.location.reload();
    });

    /* ---------- load the Google Translate widget ---------- */
    window.googleTranslateElementInit = function () {
        try {
            new window.google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'fr',
                autoDisplay: false
            }, 'iq-google-translate');
        } catch (error) {
            // Widget failed to build; the button stays harmless if offline.
        }
    };

    var script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
})();
