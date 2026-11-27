/* Moon, Hook, and Claw - shared Help & Support module.
   One file holds the whole help desk. Every page just adds:
   <script src="help-desk.js"></script>
   and the avatar, form, and email sending appear automatically. */
(function () {
  var css = [
    '.help-avatar { position: fixed; top: 16px; right: 16px; width: 64px; height: 64px; border-radius: 50%; border: 2px solid #A889FF; cursor: pointer; z-index: 1000; object-fit: cover; background: #0a0a0a; box-shadow: 0 4px 12px rgba(0,0,0,.6); }',
    '.help-modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,.7); z-index: 1001; justify-content: center; align-items: center; }',
    '.help-modal.open { display: flex; }',
    '.help-box { background: #1a1a1a; color: white; border: 2px solid #4a4a4a; border-radius: 12px; padding: 25px; width: 90%; max-width: 450px; }',
    '.help-box h2 { margin-bottom: 15px; text-align: center; }',
    '.help-box label { display: block; margin: 12px 0 4px; }',
    '.help-box input, .help-box textarea { width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #4a4a4a; background: #0a0a0a; color: white; font-family: inherit; }',
    '.help-box textarea { min-height: 100px; }',
    '.help-box button { margin-top: 15px; padding: 10px 18px; border-radius: 6px; border: none; cursor: pointer; font-weight: bold; }',
    '.help-send { background: #8B5CF6; color: white; }',
    '.help-close { background: #4a4a4a; color: white; margin-left: 10px; }',
    '.help-note { font-size: 0.85rem; opacity: 0.8; margin-top: 12px; }'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var wrap = document.createElement('div');
  wrap.innerHTML =
    '<img class="help-avatar" src="help-avatar.jpeg" alt="Help and Support" title="Help & Support" id="helpAvatar">' +
    '<div class="help-modal" id="helpModal">' +
    '<div class="help-box">' +
    '<h2>Help &amp; Support</h2>' +
    '<label for="helpName">Your name</label>' +
    '<input id="helpName" type="text">' +
    '<label for="helpEmail">Your email</label>' +
    '<input id="helpEmail" type="email">' +
    '<label for="helpMessage">Your question or issue</label>' +
    '<textarea id="helpMessage"></textarea>' +
    '<button class="help-send" id="helpSend">Send</button>' +
    '<button class="help-close" id="helpClose">Close</button>' +
    '<p class="help-note">Sending opens your email app with a message addressed to us.</p>' +
    '</div>' +
    '</div>';
  document.body.appendChild(wrap);

  var modal = document.getElementById('helpModal');
  document.getElementById('helpAvatar').addEventListener('click', function () {
    modal.classList.add('open');
  });
  document.getElementById('helpClose').addEventListener('click', function () {
    modal.classList.remove('open');
  });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.classList.remove('open');
  });
  document.getElementById('helpSend').addEventListener('click', function () {
    var name = document.getElementById('helpName').value;
    var email = document.getElementById('helpEmail').value;
    var msg = document.getElementById('helpMessage').value;
    var subject = encodeURIComponent('Moon, Hook, and Claw - Help & Support');
    var body = encodeURIComponent('Name: ' + name + '\nReturn email: ' + email + '\n\nQuestion / issue:\n' + msg);
    window.location.href = 'mailto:moonlithaven7482@gmail.com?subject=' + subject + '&body=' + body;
    modal.classList.remove('open');
  });
})();
