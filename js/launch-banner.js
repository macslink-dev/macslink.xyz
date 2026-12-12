// Banner „MacsLink CM e pe Google Play” – 60 de zile de la lansare (12.12.2026 -> 10.02.2027).
// Se poate închide (ține minte în browser). După data de final nu mai apare și scriptul poate fi scos.
(function () {
  var END = new Date('2027-02-10T00:00:00Z');
  if (new Date() >= END) return;
  var KEY = 'mlCmLaunchClosed';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) {}
  var onCm = /(^|\/)cm\.html$/.test(location.pathname);
  var play = 'https://play.google.com/store/apps/details?id=xyz.macslink.macslink_cm&pcampaignid=web_launch';
  var b = document.createElement('div');
  b.className = 'launch-banner';
  b.setAttribute('role', 'region');
  b.setAttribute('aria-label', 'MacsLink CM launch');
  b.innerHTML =
    '<span class="lb-icon" aria-hidden="true">🎉</span>' +
    '<span class="lb-text"><b>MacsLink CM is live on Google Play!</b> ' +
    'Loading &amp; discharge on your phone. <span class="lb-free">First month of Pro free.</span></span>' +
    '<span class="lb-actions">' +
    (onCm ? '' : '<a class="lb-more" href="cm.html">See what it does</a>') +
    '<a class="lb-play" href="' + play + '" target="_blank" rel="noopener">Get it on Google Play</a>' +
    '</span>' +
    '<button class="lb-close" type="button" aria-label="Close">×</button>';
  b.querySelector('.lb-close').addEventListener('click', function () {
    b.classList.add('lb-hide');
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    setTimeout(function () { b.remove(); }, 300);
  });
  function place() {
    var util = document.querySelector('.util');
    if (util && util.parentNode) util.parentNode.insertBefore(b, util.nextSibling);
    else document.body.insertBefore(b, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
