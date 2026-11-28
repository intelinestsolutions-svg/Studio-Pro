/* =========================================================
   Studio Pro — prostudio.my
   Front-end behaviour: nav, forms, small niceties
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Subtle interactive hero field ---------- */
  var canvas = document.getElementById('heroCanvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ctx = canvas.getContext('2d');
    var hero = canvas.closest('.hero');
    var points = [];
    var pointer = { x: -1000, y: -1000 };
    var frame = 0;
    var resizeField = function () {
      var rect = hero.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(90, Math.floor(rect.width * rect.height / 15500));
      points = Array.from({ length: count }, function () {
        return { x: Math.random() * rect.width, y: Math.random() * rect.height,
          r: Math.random() * 1.6 + .35, vx: (Math.random() - .5) * .18,
          vy: (Math.random() - .5) * .18, a: Math.random() * .5 + .12 };
      });
    };
    var drawField = function () {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      points.forEach(function (p, i) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        var dx = pointer.x - p.x, dy = pointer.y - p.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 130) { p.x -= dx * .0018; p.y -= dy * .0018; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,210,77,' + (p.a + (distance < 130 ? .35 : 0)) + ')';
        ctx.fill();
        for (var j = i + 1; j < points.length; j++) {
          var q = points[j], x = p.x - q.x, y = p.y - q.y;
          var d = Math.sqrt(x * x + y * y);
          if (d < 105) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(255,210,77,' + ((1 - d / 105) * .11) + ')';
            ctx.lineWidth = .65; ctx.stroke();
          }
        }
      });
      frame = window.requestAnimationFrame(drawField);
    };
    hero.addEventListener('pointermove', function (e) {
      var rect = hero.getBoundingClientRect(); pointer.x = e.clientX - rect.left; pointer.y = e.clientY - rect.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { pointer.x = -1000; pointer.y = -1000; });
    window.addEventListener('resize', resizeField, { passive: true });
    resizeField(); drawField();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { window.cancelAnimationFrame(frame); }
      else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) drawField();
    });
  }

  /* ---------- Cinematic hero headline reveal ---------- */
  var heroTitle = document.querySelector('.hero h1');
  if (heroTitle) {
    var previousTitle = '';
    var animateHeroTitle = function () {
      var title = heroTitle.textContent.replace(/\s+/g, ' ').trim();
      if (!title || title === previousTitle) return;
      previousTitle = title;
      heroTitle.setAttribute('aria-label', title);
      heroTitle.innerHTML = title.split(' ').map(function (word, index) {
        return '<span class="hero-word" aria-hidden="true" style="--word-index:' + index + '">' + word + '</span>';
      }).join(' ');
      heroTitle.classList.remove('hero-title-animate');
      void heroTitle.offsetWidth;
      heroTitle.classList.add('hero-title-animate');
    };
    animateHeroTitle();
    if ('MutationObserver' in window) {
      new MutationObserver(animateHeroTitle).observe(heroTitle, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Header elevation on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll (only for content below the fold) ---------- */
  if ('IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section-head, .feature, .tier, .work-card, .steps li, .quote, ' +
      '.newsletter-copy, .subscribe-card, .contact-copy, .contact-form, .trust-bar'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(targets, function (el, i) {
      // Skip anything already on screen so there is no flash of hidden content.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Work lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    var lbImg = document.getElementById('lightboxImg');
    var lbTitle = document.getElementById('lightboxTitle');
    var lbUrl = document.getElementById('lightboxUrl');
    var lbClose = document.getElementById('lightboxClose');
    var lastFocus = null;

    var openLb = function (btn) {
      lbImg.setAttribute('src', btn.getAttribute('data-full'));
      lbImg.setAttribute('alt', (btn.getAttribute('data-title') || 'Project') + ' website');
      lbTitle.textContent = btn.getAttribute('data-title') || '';
      var url = btn.getAttribute('data-url');
      if (url) { lbUrl.href = url; lbUrl.hidden = false; } else { lbUrl.hidden = true; }
      lastFocus = btn;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    };
    var closeLb = function () {
      lb.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    Array.prototype.forEach.call(document.querySelectorAll('.work-shot'), function (btn) {
      btn.addEventListener('click', function () { openLb(btn); });
    });
    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { closeLb(); return; }
      if (e.key !== 'Tab') return;
      // Keep keyboard focus inside the modal while it is open.
      var f = lb.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- Studio Pro AI chat box (lazy iframe) ---------- */
  var aiwOpen = document.getElementById('aiwOpen');
  var aiwClose = document.getElementById('aiwClose');
  var aiwPanel = document.getElementById('aiwPanel');
  var aiwFrame = document.getElementById('aiwFrame');
  if (aiwOpen && aiwClose && aiwPanel && aiwFrame) {
    var aiwLoading = document.getElementById('aiwLoading');
    var chatLoaded = false;

    var openChat = function () {
      if (!chatLoaded) {
        var src = aiwFrame.getAttribute('data-src');
        if (src) {
          if (aiwLoading) aiwLoading.hidden = false;
          aiwFrame.setAttribute('src', src);
          chatLoaded = true;
        }
      }
      aiwPanel.hidden = false;
      aiwOpen.setAttribute('aria-expanded', 'true');
      aiwClose.focus();
    };
    var closeChat = function () {
      aiwPanel.hidden = true;
      aiwOpen.setAttribute('aria-expanded', 'false');
      aiwOpen.focus();
    };

    aiwFrame.addEventListener('load', function () {
      var s = aiwFrame.getAttribute('src');
      if (aiwLoading && s && s !== 'about:blank') aiwLoading.hidden = true;
    });

    aiwOpen.addEventListener('click', function () {
      if (aiwPanel.hidden) openChat(); else closeChat();
    });
    aiwClose.addEventListener('click', closeChat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !aiwPanel.hidden) closeChat();
    });
  }

  /* ---------- Shared helpers ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Translate a form message for the active language (falls back to English).
  function T(key, fallback) {
    return window.spT ? window.spT(key, fallback) : fallback;
  }

  function setMsg(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.className = 'form-msg' + (type ? ' ' + type : '');
  }

  function markInvalid(input, invalid) {
    if (!input) return;
    input.classList.toggle('invalid', !!invalid);
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function postJSON(url, data) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (body) {
        if (!res.ok) throw new Error(body.error || 'Request failed');
        return body;
      });
    });
  }

  /* ---------- Newsletter subscribe ---------- */
  var subForm = document.getElementById('subscribeForm');
  if (subForm) {
    var subMsg = document.getElementById('subMsg');
    var subEmail = document.getElementById('subEmail');
    var subName = document.getElementById('subName');
    var subConsent = document.getElementById('subConsent');
    var subBtn = document.getElementById('subSubmit');

    subForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (subEmail.value || '').trim();
      var name = (subName.value || '').trim();

      if (!EMAIL_RE.test(email)) {
        markInvalid(subEmail, true);
        setMsg(subMsg, T('form.emailInvalid', 'Please enter a valid email address.'), 'error');
        subEmail.focus();
        return;
      }
      markInvalid(subEmail, false);

      if (!subConsent.checked) {
        setMsg(subMsg, T('form.consent', 'Please tick the box to confirm you agree to receive emails.'), 'error');
        subConsent.focus();
        return;
      }

      subBtn.disabled = true;
      setMsg(subMsg, T('form.subscribing', 'Subscribing…'), '');

      postJSON('/api/subscribe', { name: name, email: email, consent: true })
        .then(function (body) {
          subForm.reset();
          setMsg(subMsg, T('form.subscribed', body.message || 'Thank you — you are on the list.'), 'success');
        })
        .catch(function () {
          setMsg(subMsg, T('form.unreachable', 'We could not reach the server. Please email sales@prostudio.my to subscribe.'), 'error');
        })
        .then(function () {
          subBtn.disabled = false;
        });
    });

    subEmail.addEventListener('input', function () { markInvalid(subEmail, false); });
  }

  /* ---------- Contact form ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    var cMsg = document.getElementById('contactMsg');
    var cName = document.getElementById('cName');
    var cEmail = document.getElementById('cEmail');
    var cMessage = document.getElementById('cMessage');
    var cBtn = document.getElementById('contactSubmit');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;

      if (!cName.value.trim()) { markInvalid(cName, true); ok = false; }
      else markInvalid(cName, false);

      if (!EMAIL_RE.test((cEmail.value || '').trim())) { markInvalid(cEmail, true); ok = false; }
      else markInvalid(cEmail, false);

      if (!cMessage.value.trim()) { markInvalid(cMessage, true); ok = false; }
      else markInvalid(cMessage, false);

      if (!ok) {
        setMsg(cMsg, T('form.fillFields', 'Please fill in the highlighted fields.'), 'error');
        var firstInvalid = contactForm.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      cBtn.disabled = true;
      setMsg(cMsg, T('form.sending', 'Sending…'), '');

      postJSON('/api/contact', {
        name: cName.value.trim(),
        email: cEmail.value.trim(),
        phone: document.getElementById('cPhone').value.trim(),
        message: cMessage.value.trim()
      })
        .then(function (body) {
          contactForm.reset();
          setMsg(cMsg, T('form.sent', body.message || 'Thanks — your enquiry is in. We reply within one working day.'), 'success');
        })
        .catch(function () {
          setMsg(cMsg, T('form.contactUnreachable', 'We could not reach the server. Please email sales@prostudio.my or WhatsApp 013-869 9933.'), 'error');
        })
        .then(function () {
          cBtn.disabled = false;
        });
    });

    [cName, cEmail, cMessage].forEach(function (input) {
      if (input) input.addEventListener('input', function () { markInvalid(input, false); });
    });
  }

  /* ---------- Sticky CTA on scroll ---------- */
  (function () {
    var sticky = document.getElementById('stickyCta');
    if (!sticky) return;
    var contactSection = document.getElementById('contact');
    var body = document.body;

    var contactVisible = false;
    var scrolledEnough = window.scrollY > 600;
    var hideTimer = null;

    var update = function () {
      var show = scrolledEnough && !contactVisible;
      if (show) {
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        if (sticky.hidden) {
          sticky.hidden = false;
          requestAnimationFrame(function () { sticky.classList.add('visible'); });
        } else {
          sticky.classList.add('visible');
        }
        body.classList.add('sticky-on');
      } else if (!sticky.hidden || sticky.classList.contains('visible')) {
        sticky.classList.remove('visible');
        body.classList.remove('sticky-on');
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
          if (!sticky.classList.contains('visible')) sticky.hidden = true;
          hideTimer = null;
        }, 260);
      }
    };

    if (contactSection && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { contactVisible = entry.isIntersecting; });
        update();
      }, { rootMargin: '0px 0px -120px 0px', threshold: 0 }).observe(contactSection);
    }

    window.addEventListener('scroll', function () {
      var v = window.scrollY > 600;
      if (v !== scrolledEnough) { scrolledEnough = v; update(); }
    }, { passive: true });

    update();
  })();

  /* ---------- WhatsApp float animation ---------- */
  (function () {
    var wpp = document.querySelector('.whatsapp-float');
    if (!wpp) return;
    var contactSection = document.getElementById('contact');
    if (!contactSection) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Only hide when contact section is mostly visible (top in viewport)
        var rect = entry.target.getBoundingClientRect();
        var mostlyVisible = rect.top <= window.innerHeight * 0.3 && rect.bottom >= 0;
        wpp.style.opacity = mostlyVisible ? '0' : '1';
        wpp.style.pointerEvents = mostlyVisible ? 'none' : 'auto';
      });
    }, { rootMargin: '0px', threshold: 0 });

    observer.observe(contactSection);
  })();
})();
