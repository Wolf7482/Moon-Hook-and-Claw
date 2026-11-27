(function () {
    function key(slug, kind) { return 'mhc-' + kind + '-' + slug; }
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

    document.querySelectorAll('.fb-like').forEach(function (btn) {
        var slug = btn.getAttribute('data-post');
        var countEl = btn.querySelector('.fb-like-count');
        var liked = false;
        try { liked = localStorage.getItem(key(slug, 'like')) === '1'; } catch (e) {}
        countEl.textContent = liked ? '1' : '';
        btn.classList.toggle('liked', liked);
        btn.addEventListener('click', function () {
            liked = !liked;
            try { localStorage.setItem(key(slug, 'like'), liked ? '1' : '0'); } catch (e) {}
            countEl.textContent = liked ? '1' : '';
            btn.classList.toggle('liked', liked);
        });
    });

    document.querySelectorAll('.fb-comment-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var slug = btn.getAttribute('data-post');
            var form = document.querySelector('.fb-comment-form[data-post="' + slug + '"]');
            if (form) form.querySelector('input').focus();
        });
    });

    document.querySelectorAll('.fb-share').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var url = window.location.origin + btn.getAttribute('data-post');
            var done = function () {
                var old = btn.textContent;
                btn.textContent = 'Link copied';
                setTimeout(function () { btn.textContent = old; }, 2000);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(done, done);
            } else { done(); }
        });
    });

    document.querySelectorAll('.fb-comment-form').forEach(function (form) {
        var slug = form.getAttribute('data-post');
        var list = document.querySelector('.fb-comments[data-post="' + slug + '"]');
        var input = form.querySelector('input');
        var avatar = form.getAttribute('data-avatar');
        var saved = [];
        try { saved = JSON.parse(localStorage.getItem(key(slug, 'comments')) || '[]'); } catch (e) {}
        function render() {
            list.innerHTML = '';
            saved.forEach(function (c) {
                var div = document.createElement('div');
                div.className = 'fb-comment';
                div.innerHTML = '<img class="fb-avatar fb-avatar-small" src="' + avatar + '" alt="">' +
                    '<div class="fb-comment-body"><div class="fb-comment-name">You</div><div>' + esc(c.text) + '</div></div>';
                list.appendChild(div);
            });
        }
        render();
        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var text = input.value.trim();
            if (!text) return;
            saved.push({ text: text });
            try { localStorage.setItem(key(slug, 'comments'), JSON.stringify(saved)); } catch (e) {}
            input.value = '';
            render();
        });
    });
})();
