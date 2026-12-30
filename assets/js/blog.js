/* Filters of the blog list. The choice is kept in the address, so a filtered list can be shared: /blog/?lang=zh&topic=skydive&year=2026&order=oldest */
(function () {
  var root = document.getElementById('blog');
  if (!root) return;
  var keys = ['lang', 'topic', 'year', 'order'];
  var list = root.querySelector('.blog-list'), none = root.querySelector('.blog-none');
  var posts = Array.prototype.slice.call(list.children), groups = {};
  Array.prototype.forEach.call(root.querySelectorAll('.blog-filter'), function (g) { groups[g.dataset.key] = Array.prototype.slice.call(g.querySelectorAll('button')); });

  function read() {
    var q = new URLSearchParams(location.search), s = {};
    keys.forEach(function (k) {
      var v = q.get(k) || '';
      s[k] = groups[k].some(function (b) { return b.dataset.value === v; }) ? v : '';
    });
    s.lang = s.lang || 'en';
    return s;
  }
  function show(s) {
    var n = 0;
    posts.forEach(function (p) {
      var on = p.dataset.lang === s.lang && (!s.year || p.dataset.year === s.year) && (!s.topic || p.dataset.topics.split(' ').indexOf(s.topic) >= 0);
      p.hidden = !on; n += on;
    });
    posts.slice().sort(function (a, b) { return (s.order ? 1 : -1) * (a.dataset.date - b.dataset.date); }).forEach(function (p) { list.appendChild(p); });
    none.hidden = n > 0;
    keys.forEach(function (k) { groups[k].forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.value === s[k])); }); });
    Array.prototype.forEach.call(root.querySelectorAll('[data-en]'), function (e) { e.textContent = e.dataset[s.lang]; });
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('.blog-filter button');
    if (!b) return;
    var s = read(), q = new URLSearchParams();
    s[b.parentNode.dataset.key] = b.dataset.value;
    keys.forEach(function (k) { if (s[k] && !(k === 'lang' && s[k] === 'en')) q.set(k, s[k]); });
    history.replaceState(null, '', location.pathname + (String(q) ? '?' + q : ''));
    show(s);
  });
  window.addEventListener('popstate', function () { show(read()); });
  root.querySelector('.blog-filters').hidden = false;
  show(read());
})();
