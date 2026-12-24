/* Marketing Growth Launchpad — static guide engine (no build step needed) */
(function () {
  'use strict';

  // ---- Add your GitHub repository URL here to enable the "Edit this page" link ----
  var REPO_URL = 'https://github.com/heyjyoti4u/Nextjs-project-guide';

  var GROUPS = [
    { title: 'Start here', items: [
      { id: 'overview', num: 'Start', title: 'Marketing Growth Roadmap', file: 'docs/00-overview.md', blurb: 'From positioning to measurable growth' },
      { id: 'strategy', num: '0', title: 'Brand, Audience & Positioning', file: 'docs/01-team-setup.md', blurb: 'Define who you serve and why you win' }
    ]},
    { title: 'SEO foundation', items: [
      { id: 'keyword-research', num: '1', title: 'Keyword & Search Intent Research', file: 'docs/02-repo-structure.md', blurb: 'Map demand, intent, and page targets' },
      { id: 'technical-seo', num: '2', title: 'Technical SEO for Next.js', file: 'docs/03-git-workflow.md', blurb: 'Metadata, crawlability, indexing, schema' },
      { id: 'content-strategy', num: '3', title: 'Content Strategy & Topic Clusters', file: 'docs/04-frontend.md', blurb: 'Pillars, clusters, briefs, editorial calendar' },
      { id: 'on-page-seo', num: '4', title: 'On-page SEO & Content Writing', file: 'docs/05-backend.md', blurb: 'Titles, headings, links, helpful content' }
    ]},
    { title: 'Build the marketing site', items: [
      { id: 'nextjs-pages', num: '5', title: 'Next.js Marketing Architecture', file: 'docs/06-database.md', blurb: 'Landing pages, blog, CMS, reusable sections' },
      { id: 'schema-performance', num: '6', title: 'Structured Data & Performance', file: 'docs/07-auth.md', blurb: 'JSON-LD, Core Web Vitals, accessibility' },
      { id: 'conversion', num: '7', title: 'Landing Pages & Conversion Design', file: 'docs/08-notifications.md', blurb: 'Proof, offers, forms, calls to action' },
      { id: 'lead-generation', num: '8', title: 'Lead Generation & CRM', file: 'docs/09-first-feature.md', blurb: 'Forms, validation, routing, follow-up' }
    ]},
    { title: 'Measure & acquire', items: [
      { id: 'analytics', num: '9', title: 'GA4, GTM & Event Analytics', file: 'docs/10-testing-quality.md', blurb: 'Measure traffic and meaningful outcomes' },
      { id: 'attribution', num: '10', title: 'UTM, Attribution & Consent', file: 'docs/11-ci-cd.md', blurb: 'Campaign tracking and privacy controls' },
      { id: 'paid-growth', num: '11', title: 'Paid Search & Social Campaigns', file: 'docs/12-deployment.md', blurb: 'Google Ads, Meta Ads, campaign structure' },
      { id: 'email-automation', num: '12', title: 'Email & Marketing Automation', file: 'docs/13-scalability-security.md', blurb: 'Lifecycle journeys and segmentation' }
    ]},
    { title: 'Optimize & operate', items: [
      { id: 'cro-experiments', num: '13', title: 'CRO & A/B Experimentation', file: 'docs/14-mentor-guide.md', blurb: 'Hypotheses, funnels, testing discipline' },
      { id: 'reporting', num: '14', title: 'SEO Reporting & Growth Dashboards', file: 'docs/15-templates.md', blurb: 'KPIs, reporting cadence, templates' },
      { id: 'launch-audit', num: '15', title: 'Launch, Audit & Troubleshooting', file: 'docs/16-troubleshooting.md', blurb: 'Go-live QA and ongoing maintenance' }
    ]}
  ];

  var FLAT = [];
  GROUPS.forEach(function (g) { g.items.forEach(function (it) { it.group = g.title; FLAT.push(it); }); });

  var cache = {};      // id -> raw markdown
  var current = null;  // current doc id
  // Resolve documents from the current GitHub Pages project root.
  // Using the page URL preserves repository paths such as /Nextjs-project-guide/.
  var siteRoot = new URL('./', window.location.href);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) {}
    return null;
  }
  function slugify(t) {
    return t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-').slice(0, 60);
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- Theme ----------
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    $('#hljs-theme').setAttribute('href', 'assets/vendor/' + (t === 'dark' ? 'hljs-dark.css' : 'hljs-light.css'));
  }
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
  $('#themeBtn').addEventListener('click', function () {
    var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    store('guide:theme', t); applyTheme(t);
  });

  // ---------- Sidebar ----------
  function buildNav() {
    var html = '';
    GROUPS.forEach(function (g) {
      html += '<div class="nav-group"><h4>' + esc(g.title) + '</h4>';
      g.items.forEach(function (it) {
        html += '<a class="nav-link" data-id="' + it.id + '" href="#/' + it.id + '"><span class="nav-num"><span>' + esc(it.num) + '</span></span><span>' + esc(it.title) + '</span></a>';
      });
      html += '</div>';
    });
    $('#navList').innerHTML = html;
  }

  // ---------- Progress (checklists) ----------
  function keyFor(id, i) { return 'guide:chk:' + id + ':' + i; }
  var totals = {}; // id -> {total, done}
  function countChecks(id, md) {
    var n = (md.match(/^\s*[-*]\s+\[[ xX]\]\s/gm) || []).length, d = 0;
    for (var i = 0; i < n; i++) if (store(keyFor(id, i)) === '1') d++;
    totals[id] = { total: n, done: d };
  }
  function refreshProgress() {
    var T = 0, D = 0;
    FLAT.forEach(function (it) {
      var t = totals[it.id]; if (!t) return;
      T += t.total; D += t.done;
      var a = $('.nav-link[data-id="' + it.id + '"]');
      if (a) a.classList.toggle('done', t.total > 0 && t.done === t.total);
    });
    var pct = T ? Math.round((D / T) * 100) : 0;
    $('#sideProgressText').textContent = pct + '%';
    $('#sideProgressBar').style.width = pct + '%';
    $$('.rm-card').forEach(function (c) {
      var t = totals[c.getAttribute('data-id')];
      c.classList.toggle('done', !!t && t.total > 0 && t.done === t.total);
    });
  }

  // ---------- Markdown render ----------
  function render(id, md) {
    var html = window.marked.parse(md, { gfm: true, breaks: false });
    var doc = $('#doc');
    doc.innerHTML = html;
    var item = FLAT.filter(function (x) { return x.id === id; })[0];

    // Page crumb above first h1
    var h1 = $('h1', doc);
    if (h1 && item) {
      var crumb = document.createElement('div');
      crumb.className = 'crumb';
      crumb.textContent = (item.num === 'Start' ? 'Getting started' : (/^\d+$/.test(item.num) ? 'Phase ' + item.num : item.group));
      h1.parentNode.insertBefore(crumb, h1);
    }

    // Headings: ids
    var used = {};
    $$('h2, h3', doc).forEach(function (h) {
      var s = slugify(h.textContent) || 'section'; var base = s, n = 2;
      while (used[s]) s = base + '-' + (n++);
      used[s] = 1; h.id = s;
    });

    // Callouts
    $$('blockquote', doc).forEach(function (bq) {
      var p = $('p', bq); if (!p) return;
      var m = p.innerHTML.match(/^\s*\[!(NOTE|TIP|WARNING|DANGER|MENTOR|TASK)\]\s*/i);
      if (!m) return;
      var type = m[1].toLowerCase();
      var titles = { note: 'Note', tip: 'Tip', warning: 'Watch out', danger: 'Danger', mentor: 'Mentor note', task: 'Your task' };
      p.innerHTML = p.innerHTML.replace(m[0], '');
      var box = document.createElement('div');
      box.className = 'callout ' + type;
      var t = document.createElement('span'); t.className = 'co-title'; t.textContent = titles[type];
      box.appendChild(t);
      while (bq.firstChild) box.appendChild(bq.firstChild);
      bq.parentNode.replaceChild(box, bq);
    });

    // Code blocks: header + copy + highlight
    $$('pre', doc).forEach(function (pre) {
      var code = $('code', pre); if (!code) return;
      var cls = (code.className.match(/language-([^\s]+)/) || [])[1] || '';
      var label = cls, text = code.textContent;
      // "lang title=path/to/file" support:  ```js title=src/app.js  -> marked keeps only first word in class, so use first-line comment hint
      var first = text.split('\n')[0];
      var fm = first.match(/^(?:\/\/|#|<!--|--|\/\*)\s*FILE:\s*(.+?)\s*(?:-->|\*\/)?\s*$/);
      if (fm) { label = fm[1]; code.textContent = text.split('\n').slice(1).join('\n'); }
      if (cls && window.hljs && window.hljs.getLanguage(cls)) {
        try { window.hljs.highlightElement(code); } catch (e) {}
      }
      var wrap = document.createElement('div'); wrap.className = 'codeblock';
      var head = document.createElement('div'); head.className = 'codehead';
      var file = document.createElement('span'); file.className = 'file'; file.textContent = label || 'terminal';
      var btn = document.createElement('button'); btn.className = 'copy-btn'; btn.type = 'button'; btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        var raw = code.textContent;
        var done = function () { btn.textContent = 'Copied ✓'; btn.classList.add('ok'); setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('ok'); }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(raw).then(done, fallback);
        else fallback();
        function fallback() {
          var ta = document.createElement('textarea'); ta.value = raw; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(ta);
        }
      });
      head.appendChild(file); head.appendChild(btn);
      pre.parentNode.insertBefore(wrap, pre); wrap.appendChild(head); wrap.appendChild(pre);
    });

    // Wrap diagrams (svg blocks marked with class)
    $$('svg.dg', doc).forEach(function (svg) {
      var w = document.createElement('div'); w.className = 'diagram';
      svg.parentNode.insertBefore(w, svg); w.appendChild(svg);
    });

    // Interactive checklists
    var idx = 0;
    $$('li', doc).forEach(function (li) {
      var cb = $('input[type="checkbox"]', li);
      if (!cb || cb.parentNode !== li) return;
      var i = idx++;
      cb.disabled = false; cb.removeAttribute('disabled');
      li.classList.add('task-item');
      var label = document.createElement('label');
      var span = document.createElement('span');
      cb.parentNode.removeChild(cb);
      while (li.firstChild) span.appendChild(li.firstChild);
      label.appendChild(cb); label.appendChild(span); li.appendChild(label);
      var on = store(keyFor(id, i)) === '1';
      cb.checked = on; li.classList.toggle('checked', on);
      cb.addEventListener('change', function () {
        store(keyFor(id, i), cb.checked ? '1' : '0');
        li.classList.toggle('checked', cb.checked);
        countChecks(id, cache[id]); refreshProgress();
      });
    });

    // Roadmap grid on overview
    var rg = $('#roadmap-grid', doc);
    if (rg) {
      var g = '<div class="roadmap">';
      FLAT.forEach(function (it) {
        if (it.id === 'overview') return;
        g += '<a class="rm-card" data-id="' + it.id + '" href="#/' + it.id + '"><small>' + (/^\d+$/.test(it.num) ? 'Phase ' + it.num : it.group) + '</small><b>' + esc(it.title) + '</b><span>' + esc(it.blurb) + '</span></a>';
      });
      rg.outerHTML = g + '</div>';
    }

    // External links open in new tab
    $$('a[href^="http"]', doc).forEach(function (a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    // Internal doc links like (#/phase) are left as is.

    // Edit link
    if (REPO_URL && item) {
      var meta = document.createElement('p'); meta.className = 'meta';
      meta.innerHTML = '<span><a href="' + REPO_URL + '/edit/main/' + item.file + '">✎ Edit this page on GitHub</a></span>';
      doc.appendChild(meta);
    }

    buildToc(doc);
    buildPager(id);
    refreshProgress();
  }

  function buildToc(doc) {
    var hs = $$('h2, h3', doc);
    var toc = $('#toc');
    if (hs.length < 2) { toc.innerHTML = ''; return; }
    var html = '<h5>On this page</h5>';
    hs.forEach(function (h) { html += '<a class="' + h.tagName.toLowerCase() + '" href="#" data-t="' + h.id + '">' + esc(h.textContent) + '</a>'; });
    toc.innerHTML = html;
    $$('a', toc).forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var el = document.getElementById(a.getAttribute('data-t'));
            });
    });
  }

  function buildPager(id) {
    var i = FLAT.findIndex(function (x) { return x.id === id; });
    var p = FLAT[i - 1], n = FLAT[i + 1], html = '';
    if (p) html += '<a class="prev" href="#/' + p.id + '"><small>← Previous</small><b>' + esc(p.title) + '</b></a>';
    if (n) html += '<a class="next" href="#/' + n.id + '"><small>Next →</small><b>' + esc(n.title) + '</b></a>';
    $('#pager').innerHTML = html;
  }

  // ---------- Loading ----------
  function load(id) {
    if (cache[id]) return Promise.resolve(cache[id]);
    var item = FLAT.filter(function (x) { return x.id === id; })[0];
    return fetch(new URL(item.file, siteRoot).href, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(item.file + ' could not be loaded (HTTP ' + r.status + ')');
      return r.text();
    }).then(function (t) { cache[id] = t; countChecks(id, t); return t; });
  }

  function showError(err) {
    $('#doc').innerHTML = '<div class="error-box"><b>This page could not be loaded.</b><p>' + esc(String(err.message || err)) +
      '</p><p>If you opened the file directly with file://, the browser blocks document requests. For a local preview, run a static server from the project folder:</p>' +
      '<p><code>npx serve .</code> &nbsp;ya&nbsp; <code>python -m http.server 8000</code> — phir <code>http://localhost:8000</code> kholo.</p></div>';
  }

  function route() {
    var id = (location.hash.replace(/^#\/?/, '') || 'overview').split('?')[0];
    if (!FLAT.some(function (x) { return x.id === id; })) id = 'overview';
    current = id;
    $$('.nav-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-id') === id); });
    document.body.classList.remove('nav-open');
    load(id).then(function (md) {
      if (current !== id) return;
      render(id, md);
      var item = FLAT.filter(function (x) { return x.id === id; })[0];
      document.title = item.title + ' — Marketing Growth Launchpad';
      window.scrollTo(0, 0);
    }).catch(showError);
  }

  // ---------- Search ----------
  var searchReady = false;
  function warmSearch() {
    if (searchReady) return Promise.resolve();
    return Promise.all(FLAT.map(function (it) { return load(it.id).catch(function () { return ''; }); })).then(function () { searchReady = true; refreshProgress(); });
  }
  function stripMd(s) { return s.replace(/```[\s\S]*?```/g, function (m) { return m.replace(/```\w*/g, ''); }).replace(/[#>*_`|\[\]]/g, ' ').replace(/\s+/g, ' '); }
  function doSearch(q) {
    var box = $('#searchResults');
    q = q.trim().toLowerCase();
    if (q.length < 2) { box.hidden = true; return; }
    var terms = q.split(/\s+/);
    var out = [];
    FLAT.forEach(function (it) {
      var raw = cache[it.id]; if (!raw) return;
      var text = stripMd(raw), low = text.toLowerCase(), score = 0, firstPos = -1;
      terms.forEach(function (t) {
        var pos = low.indexOf(t); if (pos < 0) { score = -1e9; return; }
        if (firstPos < 0) firstPos = pos;
        score += (low.split(t).length - 1) + (it.title.toLowerCase().indexOf(t) >= 0 ? 25 : 0);
      });
      if (score > 0) out.push({ it: it, score: score, text: text, pos: firstPos });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    var html = '';
    out.slice(0, 8).forEach(function (r) {
      var s = Math.max(0, r.pos - 50), snip = esc(r.text.slice(s, s + 150));
      terms.forEach(function (t) { snip = snip.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
      html += '<a href="#/' + r.it.id + '"><b>' + esc(r.it.title) + '</b><span>…' + snip + '…</span></a>';
    });
    box.innerHTML = html || '<div class="search-empty">No results. Try another search term.</div>';
    box.hidden = false;
  }
  var inp = $('#searchInput');
  inp.addEventListener('focus', function () { warmSearch().then(function () { doSearch(inp.value); }); });
  inp.addEventListener('input', function () { warmSearch().then(function () { doSearch(inp.value); }); });
  document.addEventListener('click', function (e) { if (!$('#search').contains(e.target)) $('#searchResults').hidden = true; });
  $('#searchResults').addEventListener('click', function () { $('#searchResults').hidden = true; inp.value = ''; });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== inp && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); inp.focus(); }
    if (e.key === 'Escape') { $('#searchResults').hidden = true; inp.blur(); document.body.classList.remove('nav-open'); }
  });

  // ---------- Mobile menu, scroll progress, TOC highlight ----------
  $('#menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
  $('#scrim').addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  window.addEventListener('scroll', function () {
    var h = document.documentElement; var max = h.scrollHeight - h.clientHeight;
    $('#progress').style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    var links = $$('#toc a'); if (!links.length) return;
    var active = null;
    links.forEach(function (a) { var el = document.getElementById(a.getAttribute('data-t')); if (el && el.getBoundingClientRect().top < 120) active = a; });
    links.forEach(function (a) { a.classList.toggle('active', a === active); });
  }, { passive: true });

  // ---------- Boot ----------
  buildNav();
  window.addEventListener('hashchange', route);
  // Sab pages ki checklist counts pehle se nikal lo taaki sidebar progress sahi dikhe
  warmSearch();
  route();
})();
