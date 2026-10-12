/* =========================================================
   Studio Pro — prostudio.my
   Front-end behaviour: nav, forms, small niceties
   ========================================================= */
(function () {
  'use strict';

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
      if (e.key === 'Escape' && !lb.hidden) closeLb();
    });
  }

  /* ---------- Studio Pro AI chat box (lazy iframe) ---------- */
  var aiwOpen = document.getElementById('aiwOpen');
  var aiwClose = document.getElementById('aiwClose');
  var aiwPanel = document.getElementById('aiwPanel');
  var aiwFrame = document.getElementById('aiwFrame');
  if (aiwOpen && aiwClose && aiwPanel && aiwFrame) {
    var chatLoaded = false;

    var openChat = function () {
      if (!chatLoaded) {
        var src = aiwFrame.getAttribute('data-src');
        if (src) { aiwFrame.setAttribute('src', src); chatLoaded = true; }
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
    if (input) input.classList.toggle('invalid', !!invalid);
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

  /* ---------- Deposit buttons (Stripe Checkout) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.deposit-btn'), function (btn) {
    btn.addEventListener('click', function () {
      var tier = btn.getAttribute('data-tier');
      // Get email from contact form if filled, otherwise prompt
      var email = document.getElementById('cEmail')?.value?.trim() ||
                  document.getElementById('subEmail')?.value?.trim() ||
                  '';

      if (!email) {
        email = prompt(T('deposit.emailPrompt', 'Enter your email to start the deposit:'));
        if (!email) return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        alert(T('form.emailInvalid', 'Please enter a valid email address.'));
        return;
      }

      btn.disabled = true;
      var originalText = btn.textContent;
      btn.textContent = T('deposit.processing', 'Processing…');

      postJSON('/api/create-deposit', { tier: tier, email: email })
        .then(function (res) {
          if (res.url) {
            window.location.href = res.url;
          } else {
            throw new Error('No checkout URL');
          }
        })
        .catch(function () {
          btn.disabled = false;
          btn.textContent = originalText;
          alert(T('deposit.failed', 'Could not start checkout. Please try again or contact us.'));
        });
    });
  });

  /* ---------- Handle deposit success/cancel from URL ---------- */
  (function () {
    var params = new URLSearchParams(window.location.search);
    if (params.get('deposit') === 'success') {
      var msg = T('deposit.success', 'Deposit received — thank you! We\'ll be in touch within one working day to kick off your project.');
      var contactMsg = document.getElementById('contactMsg');
      if (contactMsg) { contactMsg.textContent = msg; contactMsg.className = 'form-msg success'; }
      history.replaceState(null, '', '#contact');
    } else if (params.get('deposit') === 'cancelled') {
      var msg = T('deposit.cancelled', 'No problem — checkout was cancelled. Let us know if you have any questions.');
      var contactMsg = document.getElementById('contactMsg');
      if (contactMsg) { contactMsg.textContent = msg; contactMsg.className = 'form-msg'; }
      history.replaceState(null, '', '#contact');
    }
  })();
})();
