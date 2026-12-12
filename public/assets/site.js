// Email links do nothing on devices without a mail app, so every one also copies the address.
(function () {
  var zh = document.documentElement.lang.indexOf('zh') === 0, toast, timer;
  function say(text) {
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.hidden = false;
    toast.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(function () { toast.hidden = true; }, 4000);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a[href^="mailto:"]');
    if (!el) return;
    var address = el.getAttribute('href').slice(7).split('?')[0];
    function show() { say((zh ? '邮箱：' : 'Email us at ') + address); }
    if (!navigator.clipboard) return show();
    navigator.clipboard.writeText(address).then(function () {
      say((zh ? '已复制：' : 'Copied: ') + address);
    }, show);
  });
})();

// The invite button opens the mail app on phones and tablets, and Gmail on computers,
// where a mail app often isn't set up.
(function () {
  var link = document.getElementById('invite');
  var touch = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  if (!link || touch) return;
  link.href = link.dataset.gmail;
  link.target = '_blank';
  link.rel = 'noopener';
})();
