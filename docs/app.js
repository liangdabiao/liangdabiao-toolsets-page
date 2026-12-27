// 文档中心：索引页搜索 + 文档页目录生成
(function () {
  var grid = document.getElementById('grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-search]'));
    var input = document.getElementById('search');
    var countEl = document.getElementById('count');
    var emptyEl = document.getElementById('empty');
    function update() {
      var q = (input.value || '').trim().toLowerCase();
      var terms = q ? q.split(/\s+/) : [];
      var shown = 0;
      cards.forEach(function (c) {
        var hay = c.getAttribute('data-search');
        var ok = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        c.hidden = !ok;
        if (ok) shown++;
      });
      countEl.textContent = shown + ' / ' + cards.length + ' 篇';
      emptyEl.hidden = shown !== 0;
    }
    input.addEventListener('input', update);
    // 支持从其他页面带 ?q= 进来
    var m = location.search.match(/[?&]q=([^&]*)/);
    if (m) input.value = decodeURIComponent(m[1].replace(/\+/g, ' '));
    update();
  }

  var toc = document.getElementById('toc');
  if (toc) {
    var hs = document.querySelectorAll('.readme h2, .readme h3');
    if (!hs.length) {
      toc.innerHTML = '<a href="#content">本文档正文</a>';
    } else {
      hs.forEach(function (h, i) {
        if (!h.id) h.id = 'sec-' + i;
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.replace(/^[^\w\u4e00-\u9fa5]+/, '').slice(0, 28);
        if (h.tagName === 'H3') a.className = 'lvl3';
        toc.appendChild(a);
      });
    }
  }
})();
