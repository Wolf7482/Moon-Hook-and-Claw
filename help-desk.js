/* Moon, Hook, and Claw - shared Help & Support module.
   One file holds the whole help desk. Every page just adds:
   <script src="help-desk.js"></script>
   and the avatar, form, and email sending appear automatically.
   Messages send straight from the page via FormSubmit (no email app
   opens for the visitor). First submission triggers a confirmation
   email to moonlithaven7482@gmail.com - click it once to switch it on.
   After that, FormSubmit gives a random alias to use instead of the
   plain email address in this file. */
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
    '.help-send:disabled { opacity: 0.6; cursor: default; }',
    '.help-close { background: #4a4a4a; color: white; margin-left: 10px; }',
    '.help-note { font-size: 0.85rem; opacity: 0.8; margin-top: 12px; }',
    '.help-error { color: #ff9a9a; font-size: 0.9rem; margin-top: 10px; min-height: 1.2em; }'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var formHtml =
    '<h2>Help &amp; Support</h2>' +
    '<label for="helpName">Your name</label>' +
    '<input id="helpName" type="text">' +
    '<label for="helpEmail">Your email</label>' +
    '<input id="helpEmail" type="email">' +
    '<label for="helpMessage">Your question or issue</label>' +
    '<textarea id="helpMessage"></textarea>' +
    '<p class="help-error" id="helpError"></p>' +
    '<button class="help-send" id="helpSend">Send</button>' +
    '<button class="help-close" id="helpClose">Close</button>' +
    '<p class="help-note">Your message goes straight to us. No email app needed.</p>';

  var wrap = document.createElement('div');
  wrap.innerHTML =
    '<img class="help-avatar" src="help-avatar.jpeg" alt="Help and Support" title="Help & Support" id="helpAvatar">' +
    '<div class="help-modal" id="helpModal">' +
    '<div class="help-box" id="helpBox">' + formHtml + '</div>' +
    '</div>';
  document.body.appendChild(wrap);

  var modal = document.getElementById('helpModal');
  var box = document.getElementById('helpBox');

  document.getElementById('helpAvatar').addEventListener('click', function () {
    modal.classList.add('open');
  });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.classList.remove('open');
  });

  function attachForm() {
    document.getElementById('helpClose').addEventListener('click', function () {
      modal.classList.remove('open');
    });
    document.getElementById('helpSend').addEventListener('click', sendHelp);
  }

  function sendHelp() {
    var name = document.getElementById('helpName').value.trim();
    var email = document.getElementById('helpEmail').value.trim();
    var msg = document.getElementById('helpMessage').value.trim();
    var error = document.getElementById('helpError');
    if (!name || !email || !msg || email.indexOf('@') === -1) {
      error.textContent = 'Please fill in your name, email, and question first.';
      return;
    }
    error.textContent = '';
    var sendBtn = document.getElementById('helpSend');
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';
    fetch('https://formsubmit.co/ajax/moonlithaven7482@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: name,
        email: email,
        message: msg,
        _subject: 'Moon, Hook, and Claw - Help & Support',
        _replyto: email,
        _template: 'table',
        _captcha: 'false'
      })
    })
    .then(function (response) { return response.json(); })
    .then(function (data) {
      if (data && data.success) {
        box.innerHTML = '<h2>Thank you</h2><p>Your message is on its way. We will reply to the email you gave us.</p><button class="help-send" id="helpDone">Close</button>';
        document.getElementById('helpDone').addEventListener('click', function () {
          modal.classList.remove('open');
          box.innerHTML = formHtml;
          attachForm();
        });
      } else {
        throw new Error('not sent');
      }
    })
    .catch(function () {
      error.textContent = 'That did not send. Please check your connection and try again.';
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send';
    });
  }

  attachForm();
})();
