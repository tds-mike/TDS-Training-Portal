/**
 * TDS Training Portal Authentication Module
 *
 * - Cross-tab session persistence via localStorage with rolling 30-minute inactivity timeout.
 * - Prevents flash of unauthenticated content (FOUC) before redirect.
 * - Preserves intended destination URL (?redirect=...) so staff land right back where they wanted.
 * - Uses SHA-256 verification (with pure-JS fallback for non-HTTPS local testing).
 *
 * Note: For strict server-side access control on Netlify, enable Netlify Password Protection
 * or a Netlify Edge Function in addition to this portal gate.
 */
(function () {
    const AUTH_KEY = 'tds_auth_active';
    const EXPIRY_KEY = 'tds_auth_expires';
    const TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes of inactivity
    const PASSWORD_HASH = 'ba4184c8a26b77dbfe67325c6187c4ed45fdfc55f5110a0b2a33f2b50e5a50bb';

    // Pure-JS SHA-256 fallback (used only if crypto.subtle is unavailable on non-HTTPS origins)
    function sha256Fallback(ascii) {
        function rightRotate(value, amount) {
            return (value >>> amount) | (value << (32 - amount));
        }
        const mathPow = Math.pow;
        const maxWord = mathPow(2, 32);
        let result = '';
        const words = [];
        const asciiBitLength = ascii.length * 8;
        const hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
            }
        }

        ascii += '\x80';
        while ((ascii.length % 64) - 56) ascii += '\x00';
        for (let i = 0; i < ascii.length; i++) {
            const j = ascii.charCodeAt(i);
            words[i >> 2] |= j << (((3 - i) % 4) * 8);
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        for (let j = 0; j < words.length;) {
            const w = words.slice(j, (j += 16));
            const oldHash = hash.slice(0);
            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15], w2 = w[i - 2];
                const a = hash[0], e = hash[4];
                const temp1 =
                    hash[7] +
                    (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
                    ((e & hash[5]) ^ (~e & hash[6])) +
                    k[i] +
                    (w[i] =
                        i < 16
                            ? w[i]
                            : (w[i - 16] +
                                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                                w[i - 7] +
                                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                              0);
                const temp2 =
                    (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
                    ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

                hash.unshift((temp1 + temp2) | 0);
                hash[4] = (hash[4] + temp1) | 0;
                hash.pop();
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }
        for (let i = 0; i < 8; i++) {
            for (let j = 3; j + 1; j--) {
                const b = (hash[i] >> (j * 8)) & 255;
                result += (b < 16 ? '0' : '') + b.toString(16);
            }
        }
        return result;
    }

    async function sha256Hex(str) {
        if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
            const data = new TextEncoder().encode(str);
            const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
            return Array.from(new Uint8Array(hashBuffer))
                .map(b => b.toString(16).padStart(2, '0'))
                .join('');
        }
        return sha256Fallback(str);
    }

    function migrateLegacySession() {
        try {
            if (sessionStorage.getItem('isLoggedIn') === 'true') {
                localStorage.setItem(AUTH_KEY, 'true');
                localStorage.setItem(EXPIRY_KEY, String(Date.now() + TIMEOUT_MS));
                sessionStorage.removeItem('isLoggedIn');
            }
        } catch (_) {}
    }

    function isAuthenticated() {
        try {
            if (localStorage.getItem(AUTH_KEY) !== 'true') return false;
            const expires = Number(localStorage.getItem(EXPIRY_KEY) || 0);
            if (!expires || Date.now() > expires) {
                localStorage.removeItem(AUTH_KEY);
                localStorage.removeItem(EXPIRY_KEY);
                return false;
            }
            return true;
        } catch (_) {
            return false;
        }
    }

    function refreshExpiry() {
        try {
            if (localStorage.getItem(AUTH_KEY) === 'true') {
                localStorage.setItem(EXPIRY_KEY, String(Date.now() + TIMEOUT_MS));
            }
        } catch (_) {}
    }

    function login() {
        try {
            localStorage.setItem(AUTH_KEY, 'true');
            localStorage.setItem(EXPIRY_KEY, String(Date.now() + TIMEOUT_MS));
        } catch (_) {}
        startInactivityMonitor();
    }

    function logout(expired = false) {
        try {
            localStorage.removeItem(AUTH_KEY);
            localStorage.removeItem(EXPIRY_KEY);
            sessionStorage.removeItem('isLoggedIn');
        } catch (_) {}
        const target = expired ? '/index.html?expired=1' : '/index.html';
        window.location.replace(target);
    }

    async function verifyPassword(input) {
        const digest = await sha256Hex(input);
        return digest === PASSWORD_HASH;
    }

    // Expose API for index.html and navigation.js
    window.TDSAuth = {
        isAuthenticated,
        verifyPassword,
        login,
        logout,
        refreshExpiry
    };

    migrateLegacySession();

    const pathname = window.location.pathname;
    const onIndexPage =
        pathname === '/' ||
        pathname.endsWith('/index.html') ||
        pathname === '/index.html';

    const authed = isAuthenticated();

    if (!authed && !onIndexPage) {
        // Hide page immediately to prevent Flash of Unauthenticated Content (FOUC)
        document.documentElement.style.visibility = 'hidden';
        const redirectTarget = encodeURIComponent(pathname + window.location.search + window.location.hash);
        window.location.replace(`/index.html?redirect=${redirectTarget}`);
        return;
    }

    // Inactivity & cross-tab sync monitor
    let monitorStarted = false;
    let lastActivityWrite = 0;

    function startInactivityMonitor() {
        if (monitorStarted) return;
        monitorStarted = true;

        const recordActivity = () => {
            const now = Date.now();
            if (now - lastActivityWrite > 15000) {
                lastActivityWrite = now;
                refreshExpiry();
            }
        };

        ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'].forEach(evt => {
            window.addEventListener(evt, recordActivity, { passive: true });
        });

        // Check expiration every 30 seconds
        setInterval(() => {
            if (!onIndexPage && !isAuthenticated()) {
                logout(true);
            }
        }, 30000);

        // Sync logout across tabs
        window.addEventListener('storage', (e) => {
            if (e.key === AUTH_KEY && e.newValue !== 'true' && !onIndexPage) {
                window.location.replace('/index.html');
            }
        });
    }

    if (authed) {
        refreshExpiry();
        startInactivityMonitor();
    }
})();
