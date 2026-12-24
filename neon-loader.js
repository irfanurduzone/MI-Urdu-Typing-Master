/* ============================================================
   MI Urdu Zone — Neon Loading Bar (Single File)
   استعمال: ہر صفحے کے </body> سے پہلے شامل کریں:
   <script src="./neon-loader.js"></script>
   ============================================================ */
(function () {
    'use strict';

    // اگر پہلے سے لوڈ ہو چکا ہے تو دوبارہ نہ کریں
    if (window.__neonLoaderLoaded) return;
    window.__neonLoaderLoaded = true;

    // ===== 1. CSS خود بخود شامل کریں =====
    const style = document.createElement('style');
    style.id = 'neonLoaderStyle';
    style.textContent = `
        #neonLoadingBar {
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            width: 0%;
            background: linear-gradient(90deg, #8b5cf6, #00d2ff, #ff00e5, #8b5cf6);
            background-size: 300% 100%;
            border-radius: 0 4px 4px 0;
            z-index: 2147483647;
            opacity: 0;
            transition: width 0.35s ease, opacity 0.4s ease;
            box-shadow:
                0 0 8px #00d2ff,
                0 0 16px #8b5cf6,
                0 0 24px rgba(0, 210, 255, 0.7),
                0 0 40px rgba(139, 92, 246, 0.5);
            pointer-events: none;
        }
        #neonLoadingBar.active {
            opacity: 1;
            animation: neonShine 1.4s linear infinite;
            filter: drop-shadow(0 0 6px #00d2ff);
        }
        @keyframes neonShine {
            0%   { background-position: 300% 0; }
            100% { background-position: -300% 0; }
        }
        #neonLoadingBar.done {
            width: 100% !important;
            opacity: 0;
            transition: width 0.25s ease, opacity 0.5s ease 0.25s;
            box-shadow:
                0 0 12px #00d2ff,
                0 0 24px #00d2ff,
                0 0 48px #8b5cf6;
        }
        #neonLoadingBar::after {
            content: '';
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #00d2ff;
            box-shadow:
                0 0 10px #00d2ff,
                0 0 20px #00d2ff,
                0 0 30px #8b5cf6;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        #neonLoadingBar.active::after,
        #neonLoadingBar.done::after {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    // ===== 2. HTML عنصر بنائیں =====
    const bar = document.createElement('div');
    bar.id = 'neonLoadingBar';

    // body موجود ہو تو فوراً لگائیں، ورنہ wait کریں
    if (document.body) {
        document.body.insertBefore(bar, document.body.firstChild);
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            document.body.insertBefore(bar, document.body.firstChild);
        });
    }

    let hideTimer = null;

    // ===== 3. لوڈنگ شروع =====
    function start() {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        bar.classList.remove('done');
        bar.classList.add('active');
        bar.style.width = '15%';

        setTimeout(() => { if (bar.classList.contains('active')) bar.style.width = '40%'; }, 200);
        setTimeout(() => { if (bar.classList.contains('active')) bar.style.width = '65%'; }, 600);
        setTimeout(() => { if (bar.classList.contains('active')) bar.style.width = '85%'; }, 1200);
    }

    // ===== 4. لوڈنگ مکمل =====
    function done() {
        bar.classList.add('done');
        bar.style.width = '100%';
        hideTimer = setTimeout(() => {
            bar.classList.remove('active', 'done');
            bar.style.width = '0%';
        }, 700);
    }

    // ===== 5. صفحہ لوڈ ہونے پر خودکار =====
    if (document.readyState !== 'complete') {
        start();
        window.addEventListener('load', () => {
            setTimeout(done, 150);
        });
    }

    // ===== 6. اندرونی لنک پر کلک =====
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href') || '';
        const target = link.getAttribute('target') || '';

        if (
            href === '' ||
            href === '#' ||
            href.startsWith('http') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.startsWith('javascript:') ||
            target === '_blank' ||
            e.ctrlKey || e.metaKey || e.shiftKey
        ) return;

        start();
    });

    // ===== 7. back/forward =====
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) done();
    });

    // ===== 8. دستی استعمال =====
    window.NeonLoader = {
        start: start,
        done: done,
        wrap: function (promise) {
            start();
            return Promise.resolve(promise).finally(done);
        }
    };

    console.log('⚡ Neon Loading Bar ready');
})();