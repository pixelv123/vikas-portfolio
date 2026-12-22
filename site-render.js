(function () {
  var D = window.__DATA;
  if (!D) return;

  // Escape every string in the data before it reaches innerHTML, and drop
  // unsafe URL schemes, so edited data can never inject markup or scripts.
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function sanitize(value, key) {
    if (typeof value === 'string') {
      if ((key === 'url' || key === 'iconUrl') && value &&
          !/^(https?:|mailto:|#|\/)/i.test(value.trim())) return '#';
      return escHtml(value);
    }
    if (Array.isArray(value)) return value.map(function (v) { return sanitize(v, key); });
    if (value && typeof value === 'object') {
      var out = {};
      Object.keys(value).forEach(function (k) { out[k] = sanitize(value[k], k); });
      return out;
    }
    return value;
  }
  D = sanitize(D, '');

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el && val !== undefined && val !== null && val !== '') el.innerHTML = val;
  }

  // page basics
  if (D.name) {
    document.title = D.name + ' | Portfolio';
    setText('bigName', '<span class="grad-text">' + D.name + '</span>');
    var fn = document.getElementById('footName');
    if (fn) fn.textContent = D.name;
  }
  if (D.initials) {
    setText('vcInitials', D.initials);
    var icx = document.querySelectorAll('.icx');
    if (icx.length) icx[0].textContent = D.initials;
  }
  setText('heroSub', D.heroSub);

  // type phrases
  if (D.typePhrases && D.typePhrases.length) window.__phrases = D.typePhrases;

  // hero chips
  if (D.chips && D.chips.length) {
    var hc = document.getElementById('heroChips');
    if (hc) hc.innerHTML = D.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('');
  }

  // orb badges
  if (D.orbBadges && D.orbBadges.length) {
    var obs = document.querySelectorAll('.orb-badge');
    D.orbBadges.forEach(function (b, i) { if (obs[i]) obs[i].textContent = b; });
  }

  // floating stats (avatar blob)
  if (D.floatStats && D.floatStats.length) {
    var fs = document.getElementById('floatStats');
    if (fs) fs.innerHTML = D.floatStats.map(function (s) {
      return '<div><b>' + s.v + '</b><small>' + s.k + '</small></div>';
    }).join('');
  }

  // marquee
  if (D.marquee && D.marquee.length) {
    var mt = document.getElementById('marqueeTrack');
    if (mt) {
      var half = D.marquee.map(function (m) { return '<span>' + m + '</span>'; }).join('');
      mt.innerHTML = half + half;
    }
  }

  // about
  setText('aboutIntro1', 'Hey! I\u2019m <b style="color:var(--txt)">' + (D.name || '') + '</b>. ' + (D.about.intro || ''));
  setText('aboutIntro2', D.about.more || '');
  setText('aboutDrive', D.about.drive || '');

  // about stats
  var pp = D.about.stats || [];
  if (pp.length) {
    var c1 = document.querySelector('#about .card:nth-of-type(1) .stats');
    if (c1) c1.innerHTML = pp.map(function (s) {
      return '<div class="stat"><b>' + s.v + '</b><span>' + s.k + '</span></div>';
    }).join('');
  }

  // quotes
  setText('aboutQuote', '"' + (D.about.quote || '') + '"');
  setText('aboutQuoteBy', D.about.quoteBy || '');
  setText('aboutPromise', D.about.promise || '');
  setText('aboutPromiseBy', D.about.promiseBy || '');

  // services
  var srv = document.getElementById('srvGrid');
  if (srv && D.services && D.services.length) {
    srv.innerHTML = D.services.map(function (s, i) {
      return '<div class="srv reveal">' +
        '<div class="srv-num">0' + (i + 1) + '</div>' +
        '<div class="srv-ic">' + s.ic + '</div>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '<a class="srv-link" href="mailto:?subject=' + encodeURIComponent(s.title) + '">Contact for this</a>' +
        '</div>';
    }).join('');
  }

  // skills (bars) + tools
  var sk = document.getElementById('skillCard');
  if (sk && D.skills && D.skills.length) {
    sk.innerHTML = '<h3><span class="icx">V</span> Skills</h3>' +
      D.skills.map(function (s, i) {
        return '<div class="skill-item reveal">' +
          '<div class="skill-top"><span>' + s.name + '</span><span>' + s.pct + '%</span></div>' +
          '<div class="bar"><i data-w="' + s.pct + '"></i></div>' +
          '</div>';
      }).join('');
  }
  var tg = document.getElementById('toolGrid');
  if (tg && D.tools && D.tools.length) {
    tg.innerHTML = D.tools.map(function (t) {
      return '<div class="tool-card tool"><span class="tool-ico">' + t.ti + '</span><b>' + t.name + '</b></div>';
    }).join('');
  }

  // project icons (inline SVG, keyed)
  var ICONS = {
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h15l-1.7 8.2a2 2 0 0 1-2 1.6H8.9a2 2 0 0 1-2-1.6L5 3H3"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
    design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7a4.9 4.9 0 0 0-7-7l-7 7a2 2 0 0 0-.6 1.1L3.5 20a1 1 0 0 0 1.2 1.2l6.9-1.6a2 2 0 0 0 1.1-.6z"/><path d="M15 8l2-2"/></svg>',
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/><path d="M13 4l-2 16"/></svg>',
    app: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8a3.7 3.7 0 0 0-3-.2z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.5-3 2-4c1.6-1 5 0 5 0M12 15v5s3-.5 4-2c1-1.6 0-5 0-5"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 18h-9a5 5 0 1 1 1.3-9.8A7 7 0 0 1 22 13a5 5 0 0 1-4 5z"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a2 2 0 0 1 2 2c0 1-.8 1.8-1.7 2A2.3 2.3 0 0 1 13 7a2 2 0 0 1-2 2 2 2 0 0 1-2-2c0-.4.1-.7.3-1A2.3 2.3 0 0 1 9 5a2 2 0 0 1 2-2z"/><path d="M12 7v4M12 11a4 4 0 0 0 4 4h3"/><path d="M19 15a2 2 0 1 1 .7 3.9 2 2 0 1 1-.7-3.9z"/></svg>',
    game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11A4.5 4.5 0 0 1 22 11v2a4.5 4.5 0 0 1-4.5 4.5h-11A4.5 4.5 0 0 1 2 13v-2a4.5 4.5 0 0 1 4.5-4.5z"/><path d="M7 10v4M5 12h4"/><circle cx="16.5" cy="11" r=".8"/><circle cx="19" cy="13.2" r=".8"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg>'
  };
  function iconFor(p) {
    var url = (p.iconUrl || '').trim();
    if (url) return '<img class="proj-icon" src="' + url + '" alt="' + (p.title || 'project') + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
      '<span class="fg-letter" style="display:none">' + p.letter + '</span>';
    var key = (p.icon || '').toLowerCase();
    if (ICONS[key]) return ICONS[key];
    return '<span class="fg-letter">' + p.letter + '</span>';
  }

  // projects
  var pg = document.getElementById('projGrid');
  if (pg && D.projects && D.projects.length) {
    pg.innerHTML = D.projects.map(function (p) {
      return '<div class="proj-card reveal" style="--c1:' + p.c1 + ';--c2:' + p.c2 + '">' +
        '<div class="proj-thumb"><span class="bg-em"></span><span class="fg">' + iconFor(p) + '</span>' +
        '<div class="p-hover"><a href="#">Live</a><a href="#">Code</a></div></div>' +
        '<div class="proj-info"><h3>' + p.title + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="proj-tags">' + p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '<div class="proj-meta"><span>' + p.year + '</span><span class="pt">' + p.type + '</span></div>' +
        '</div></div>';
    }).join('');
  }

  // timeline
  var tlg = document.getElementById('timeGrid');
  if (tlg && D.timeline && D.timeline.length) {
    tlg.innerHTML = D.timeline.map(function (t) {
      return '<div class="time-item reveal">' +
        '<div class="time-dot"></div>' +
        '<div class="time-card"><span class="yr">' + t.yr + '</span>' +
        '<h3>' + t.title + '</h3><span class="role">' + t.role + '</span>' +
        '<p>' + t.desc + '</p></div></div>';
    }).join('');
  }

  // testimonials — dots are created by the main inline script from data-aware `tst`
  // (window.__TST hook lets inline script pick fresh testimonials)
  if (D.testimonials && D.testimonials.length) window.__TST = D.testimonials;

  // contact
  setText('cEmail', D.contact.email || '');
  setText('cPhone', D.contact.phone || '');
  setText('cLoc', D.contact.location || '');
  setText('cIG', D.contact.instagram || '');

  var soc = document.getElementById('socials');
  if (soc && D.contact.socials && D.contact.socials.length) {
    soc.innerHTML = D.contact.socials.map(function (s) {
      return '<a class="soc" href="' + (s.url || '#') + '" target="_blank" rel="noopener" title="' + s.name + '">' + s.name + '</a>';
    }).join('');
  }
})();