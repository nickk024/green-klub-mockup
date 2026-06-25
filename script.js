// ===== Age gate =====
(function () {
  var gate = document.getElementById('ageGate');
  var verified = false;
  try { verified = sessionStorage.getItem('gk_age_ok') === '1'; } catch (e) {}
  if (location.search.indexOf('preview') !== -1) { verified = true; }

  if (verified) {
    gate.classList.add('is-hidden');
  } else {
    document.body.style.overflow = 'hidden';
  }

  function pass() {
    gate.classList.add('is-hidden');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('gk_age_ok', '1'); } catch (e) {}
  }

  document.getElementById('ageYes').addEventListener('click', pass);
  document.getElementById('ageNo').addEventListener('click', function () {
    window.location.href = 'https://www.google.com';
  });
})();

// ===== Mobile nav =====
(function () {
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function close() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', close);
  });
})();
