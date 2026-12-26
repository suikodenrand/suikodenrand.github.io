(() => {
  'use strict';
  const form = document.getElementById('contact-form');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  const address = document.getElementById('contact-address');
  const status = document.getElementById('mail-status');

  for (const field of [subject, message]) {
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      status.textContent = '';
    });
  }

  function ready() {
    subject.setCustomValidity(subject.value.trim() ? '' : 'Add a subject.');
    message.setCustomValidity(message.value.trim() ? '' : 'Write a message.');
    return form.reportValidity();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!ready()) return;
    const title = encodeURIComponent('[Stars of Destiny] ' + subject.value.trim());
    const body = encodeURIComponent(message.value.trim().replace(/\r?\n/g, '\r\n'));
    const url = address.href + '?subject=' + title + '&body=' + body;
    if (url.length > 1900) {
      status.textContent = 'This draft may be too long for an email link. Use Copy message and paste it into your email app.';
      return;
    }
    status.textContent = 'Finish sending in your email app. If it didn’t open, use Copy message.';
    location.href = url;
  });

  document.getElementById('copy-message').addEventListener('click', async () => {
    if (!ready()) return;
    try {
      await navigator.clipboard.writeText(message.value.trim());
      status.textContent = 'Message copied. Use the subject above and send it to ' + address.textContent + '.';
    } catch {
      message.focus();
      message.select();
      status.textContent = 'Message selected. Use your device’s Copy command, then paste it into your email app.';
    }
  });

  form.hidden = false;
})();
