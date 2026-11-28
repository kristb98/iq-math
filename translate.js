/* IQ Math — French translation button.
 * Adds a floating button on every page.
 * To French:  drive the Google Translate combo box to 'fr'.
 * To English: expire the translation cookie and reload.
 * The button label self-corrects from the real combo state.
 */
(function () {
    'use strict';

    var isFrench = false;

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

    /* ---------- initial guess from the translation cookie ---------- */
    function readGoogTrans() {
        var match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
        return match ? decodeURIComponent(match[1]) : '';
    }
    isFrench = readGoogTrans().indexOf('/fr') !== -1;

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
            button.textContent = '🇬🇧 English';
        } else {
            button.textContent = '🇫🇷 Français';
        }
    }
    updateButton();

    /* ---------- language switching ---------- */
    function findCombo() {
        return document.querySelector('select.goog-te-combo');
    }

    /* Once the widget is up, trust the real combo state over the cookie guess. */
    function syncLabelWithWidget(tries) {
        setTimeout(function () {
            var combo = findCombo();
            if (combo) {
                isFrench = combo.value === 'fr';
                updateButton();
            } else if (tries > 0) {
                syncLabelWithWidget(tries - 1);
            }
        }, 500);
    }
    syncLabelWithWidget(6);

    function switchToFrench() {
        var tries = 0;
        (function attempt() {
            var combo = findCombo();
            if (combo) {
                combo.value = 'fr';
                combo.dispatchEvent(new Event('change'));
                isFrench = true;
                updateButton();
                return;
            }
            tries++;
            if (tries > 10) {
                button.textContent = '🇫🇷 Translation unavailable';
                alert('Translation needs an internet connection. Please connect and try again.');
                setTimeout(updateButton, 2500);
                return;
            }
            setTimeout(attempt, 300);
        })();
    }

    function switchToEnglish() {
        // Expire the cookie so the next load renders the original English page.
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
        window.location.reload();
    }

    button.addEventListener('click', function () {
        // Decide from the live combo when possible. If the widget is not
        // ready yet, wait for it rather than trusting the cookie guess,
        // so an early click can never go the wrong way.
        var tries = 0;
        (function decide() {
            var combo = findCombo();
            if (combo) {
                if (combo.value === 'fr') {
                    switchToEnglish();
                } else {
                    switchToFrench();
                }
                return;
            }
            tries++;
            if (tries > 10) {
                // No widget at all (most likely offline).
                if (isFrench) {
                    switchToEnglish();
                } else {
                    button.textContent = '🇫🇷 Translation unavailable';
                    alert('Translation needs an internet connection. Please connect and try again.');
                    setTimeout(updateButton, 2500);
                }
                return;
            }
            setTimeout(decide, 300);
        })();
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
            // Widget failed to build; the button shows the offline message on click.
        }
    };

    var script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
})();
