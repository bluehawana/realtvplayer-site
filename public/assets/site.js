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
    var el = e.target.closest('[data-copy], a[href^="mailto:"]');
    if (!el) return;
    var address = el.dataset.copy || el.getAttribute('href').slice(7).split('?')[0];
    function show() { say((zh ? '邮箱：' : 'Email us at ') + address); }
    if (!navigator.clipboard) return show();
    navigator.clipboard.writeText(address).then(function () {
      say((zh ? '已复制：' : 'Copied: ') + address);
    }, show);
  });
})();
