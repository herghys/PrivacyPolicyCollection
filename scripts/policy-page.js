(function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) {
        function syncTheme() {
            var isLight = document.documentElement.getAttribute('data-theme') === 'light';
            btn.innerHTML = isLight
                ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
                : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
            btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        }
        syncTheme();
        btn.addEventListener('click', function () {
            var isLight = document.documentElement.getAttribute('data-theme') === 'light';
            if (isLight) {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('herghys_theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('herghys_theme', 'light');
            }
            syncTheme();
        });
    }

    var tocToggle = document.getElementById('policy-toc-toggle');
    var tocPanel = document.getElementById('policy-toc');
    if (tocToggle && tocPanel) {
        tocToggle.addEventListener('click', function () {
            var open = tocPanel.classList.toggle('is-open');
            tocToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    var tocList = document.getElementById('policy-toc-list');
    var content = document.querySelector('.policy-content') || document.querySelector('main') || document.body;
    if (tocList && content) {
        var headings = content.querySelectorAll('h2, h3');
        headings.forEach(function (h, idx) {
            if (!h.id) {
                h.id = 'section-' + (idx + 1);
            }
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = '#' + h.id;
            a.textContent = h.textContent.trim();
            a.className = 'dir-item' + (h.tagName === 'H3' ? ' is-sub' : '');
            li.appendChild(a);
            tocList.appendChild(li);
        });
    }
})();
