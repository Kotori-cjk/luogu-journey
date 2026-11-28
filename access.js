(function () {
    if (location.hostname.toLowerCase() !== 'kotori-cjk.github.io') return;

    try {
        if (sessionStorage.getItem('kotori-child-site-auth') === 'ok') return;
        const grantTime = Number(localStorage.getItem('kotori-child-site-auth-time') || '0');
        if (Date.now() - grantTime < 15000) return;
    } catch (_) {}

    document.documentElement.style.visibility = 'hidden';
    const loginUrl = new URL('https://kotori-cjk.github.io/space/luogu-login.html');
    loginUrl.searchParams.set('next', location.pathname + location.search + location.hash);
    location.replace(loginUrl.href);
})();
