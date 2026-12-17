/* Service worker + "Install app" button */
(function () {
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  var prompt = null, btn = document.getElementById('inst');
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; if (btn) btn.hidden = false; });
  addEventListener('appinstalled', function () { if (btn) btn.hidden = true; });
  if (btn) btn.addEventListener('click', async function () {
    if (!prompt) return;
    prompt.prompt();
    try { await prompt.userChoice; } catch (e) {}
    prompt = null; btn.hidden = true;
  });
})();
