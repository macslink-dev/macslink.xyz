// Banner „Slop Chest pentru Android – test înainte de lansare” (pagina principală).
// Se poate închide (ține minte în browser). Când aplicația e pe Google Play, scoate <script src="js/slop-test-banner.js"> din index.html.
(function () {
  var KEY = 'mlSlopTestClosed';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) {}
  var b = document.createElement('div');
  b.className = 'launch-banner lb-slop';
  b.setAttribute('role', 'region');
  b.setAttribute('aria-label', 'MacsLink Slop Chest Android test');
  b.innerHTML =
    '<span class="lb-icon" aria-hidden="true">🧪</span>' +
    '<span class="lb-text"><b>MacsLink Slop Chest for Android – testers wanted!</b> ' +
    'Try it on board before the official launch. <span class="lb-free">Free app – no subscription.</span></span>' +
    '<span class="lb-actions">' +
    '<a class="lb-more" href="slop.html">See what it does</a>' +
    '<a class="lb-play" href="slop.html#test">Request test access</a>' +
    '</span>' +
    '<button class="lb-close" type="button" aria-label="Close">×</button>';
  b.querySelector('.lb-close').addEventListener('click', function () {
    b.classList.add('lb-hide');
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    setTimeout(function () { b.remove(); }, 300);
  });
  function place() {
    // sub bannerul CM (dacă e), altfel sub bara de sus
    var after = document.querySelector('.launch-banner:not(.lb-slop)') || document.querySelector('.util');
    if (after && after.parentNode) after.parentNode.insertBefore(b, after.nextSibling);
    else document.body.insertBefore(b, document.body.firstChild);
  }
  // după bannerul CM, care se adaugă și el la DOMContentLoaded
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(place, 0); }); else setTimeout(place, 0);
})();
