/* Shared header/nav. Put <div id="site-header"></div> where the header goes and
   <link rel="stylesheet" href="…/shared/nav.css"> + <script src="…/shared/nav.js" defer></script> in <head>.
   Loads nav.html (next to this file), fixes its paths for the current page, wires up the menu,
   then fires a "nav:ready" event on document so language scripts can translate it.
   Needs the site served over http(s): fetch() does not work from file:// pages. */
(function () {
  var script = document.currentScript;
  var base = new URL('.', script.src);            // …/shared/
  var root = new URL('..', base);                 // site root

  function relRoot() {
    // Path from this page to the site root, e.g. "../../"
    var from = location.pathname.replace(/[^/]*$/, '').split('/').filter(Boolean);
    var to = root.pathname.split('/').filter(Boolean);
    return '../'.repeat(Math.max(from.length - to.length, 0));
  }

  function wire(header) {
    var toggle = header.querySelector('#menu-toggle');
    var nav = header.querySelector('#site-nav');
    var aboutBtn = header.querySelector('#about-btn');
    var sub = header.querySelector('#sub-about');

    function setSub(open) {
      aboutBtn.setAttribute('aria-expanded', String(open));
      sub.hidden = !open;
    }
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('open');
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    aboutBtn.addEventListener('click', function (e) { e.stopPropagation(); setSub(sub.hidden); });
    document.addEventListener('click', function (e) { if (!sub.hidden && !sub.contains(e.target)) setSub(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSub(false); });
  }

  fetch(new URL('nav.html', base))
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (html) {
      var tpl = document.createElement('template');
      tpl.innerHTML = html.trim();
      var header = tpl.content.querySelector('header');
      var prefix = relRoot();

      header.querySelectorAll('[data-href]').forEach(function (a) {
        a.setAttribute('href', prefix + a.getAttribute('data-href'));
        a.removeAttribute('data-href');
        var target = new URL(a.getAttribute('href'), location.href).pathname;
        if (a.classList.contains('nav-link') && target === location.pathname) a.setAttribute('aria-current', 'page');
      });
      header.querySelectorAll('[data-src]').forEach(function (img) {
        img.setAttribute('src', prefix + img.getAttribute('data-src'));
        img.removeAttribute('data-src');
      });

      var slot = document.getElementById('site-header');
      slot.replaceWith(header);
      wire(header);
      document.dispatchEvent(new Event('nav:ready'));
    })
    .catch(function (err) { console.error('nav.js: could not load nav.html', err); });
})();
