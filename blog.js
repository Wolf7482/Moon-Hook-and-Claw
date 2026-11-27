(function () {
    var firebaseConfig = {
        apiKey: "AIzaSyDvjgCgU2h1qRmI0fGhX_WjVUzIfh9ZoI4",
        authDomain: "moon-hook-and-claw.firebaseapp.com",
        databaseURL: "https://moon-hook-and-claw-default-rtdb.firebaseio.com",
        projectId: "moon-hook-and-claw",
        storageBucket: "moon-hook-and-claw.firebasestorage.app",
        messagingSenderId: "779850469658",
        appId: "1:779850469658:web:05dc6b2cbf617b03105ca3"
    };

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function slugify(path) {
        return String(path).replace(/[^A-Za-z0-9]/g, '_');
    }
    function fmtDate(ms) {
        try { return new Date(ms).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); }
        catch (e) { return ''; }
    }

    if (typeof firebase === 'undefined') return;
    try { firebase.initializeApp(firebaseConfig); } catch (e) { return; }
    var db = firebase.database();
    var auth = firebase.auth();
    var myUid = null;
    var lastLikes = {};
    function refreshLike(card) {
        var likeBtn = card.querySelector('.fb-like');
        var countEl = likeBtn ? likeBtn.querySelector('.fb-like-count') : null;
        var n = Object.keys(lastLikes).length;
        if (countEl) countEl.textContent = n > 0 ? String(n) : '';
        var liked = !!(myUid && lastLikes[myUid]);
        if (likeBtn) likeBtn.classList.toggle('liked', liked);
        return liked;
    }
    auth.onAuthStateChanged(function (user) {
        myUid = user ? user.uid : null;
        document.querySelectorAll('.fb-post').forEach(refreshLike);
    });
    auth.signInAnonymously().catch(function () {});
    function withUser(fn) {
        if (myUid) { fn(); return; }
        auth.signInAnonymously().then(function (cred) { myUid = cred.user.uid; fn(); }).catch(function () {});
    }

    document.querySelectorAll('.fb-post').forEach(function (card) {
        var likeBtn = card.querySelector('.fb-like');
        var slug = likeBtn ? likeBtn.getAttribute('data-post') : '';
        var key = slugify(slug);
        var likesRef = db.ref('likes/' + key);
        likesRef.on('value', function (snap) {
            lastLikes = snap.val() || {};
            refreshLike(card);
        });
        if (likeBtn) {
            likeBtn.addEventListener('click', function () {
                withUser(function () {
                    var node = likesRef.child(myUid);
                    if (lastLikes[myUid]) { node.remove(); } else { node.set(true); }
                });
            });
        }

        var commentsList = card.querySelector('.fb-comments');
        var form = card.querySelector('.fb-comment-form');
        var nameInput = form ? form.querySelector('.fb-comment-name-input') : null;
        var textInput = form ? form.querySelector('.fb-comment-text-input') : null;
        var commentsRef = db.ref('comments/' + key);
        commentsRef.on('value', function (snap) {
            var val = snap.val() || {};
            var items = Object.keys(val).map(function (k) { return val[k]; });
            items.sort(function (a, b) { return (a.time || 0) - (b.time || 0); });
            commentsList.innerHTML = '';
            items.forEach(function (c) {
                var div = document.createElement('div');
                div.className = 'fb-comment';
                var avatar = form ? form.getAttribute('data-avatar') : '';
                div.innerHTML = '<img class="fb-avatar fb-avatar-small" src="' + esc(avatar) + '" alt="">' +
                    '<div class="fb-comment-body"><div class="fb-comment-name">' + esc(c.name || 'A Wanderer') + ' &middot; ' + fmtDate(c.time) + '</div><div>' + esc(c.text || '') + '</div></div>';
                commentsList.appendChild(div);
            });
        });
        if (form) {
            [nameInput, textInput].forEach(function (inp) {
                if (!inp) return;
                inp.addEventListener('keydown', function (ev) {
                    if (ev.key === 'Enter') {
                        ev.preventDefault();
                        form.requestSubmit();
                    }
                });
            });
            form.addEventListener('submit', function (ev) {
                ev.preventDefault();
                var text = textInput ? textInput.value.trim() : '';
                if (!text) return;
                var name = nameInput ? nameInput.value.trim() : '';
                if (!name) name = 'A Wanderer';
                withUser(function () {
                    commentsRef.push({ name: name, text: text, time: Date.now() });
                    if (textInput) textInput.value = '';
                });
            });
        }
        var commentBtn = card.querySelector('.fb-comment-btn');
        if (commentBtn && textInput) {
            commentBtn.addEventListener('click', function () { textInput.focus(); });
        }
    });
})();
