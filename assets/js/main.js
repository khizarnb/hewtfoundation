/* ============================================================
   HEWT Foundation — Main JavaScript
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky Header & Back-to-Top ---------- */
  var header = document.querySelector('.site-header');
  var toTop = document.getElementById('to-top');

  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 25);
    }
    if (toTop) {
      toTop.classList.toggle('show', y > 600);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Active Navigation Link Highlighting ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a'));

  function normalizePath(p) {
    if (!p) return '';
    var pathOnly = p.split('#')[0].split('?')[0];
    var segment = pathOnly.replace(/\/$/, '').split('/').pop() || '';
    segment = segment.replace(/\.html$/, '');
    if (segment === 'index') segment = '';
    return segment;
  }

  var currentSegment = normalizePath(window.location.pathname);

  navLinks.forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href) return;
    var targetSegment = normalizePath(href);
    if (targetSegment === currentSegment) {
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
      var parentDropdown = a.closest('.has-dropdown');
      if (parentDropdown) {
        var toggleLink = parentDropdown.querySelector('.dropdown-toggle');
        if (toggleLink && toggleLink !== a) {
          toggleLink.classList.add('is-active');
        }
      }
    }
  });

  /* ---------- Mobile Navigation Drawer ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mainNav = document.getElementById('main-nav');

  function closeMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navLinks.forEach(function (a) {
      if (!a.classList.contains('dropdown-toggle')) {
        a.addEventListener('click', closeMenu);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ---------- Mobile Dropdown Toggle Support ---------- */
  var dropdownToggles = Array.prototype.slice.call(document.querySelectorAll('.has-dropdown > .dropdown-toggle'));
  dropdownToggles.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= 1180) {
        e.preventDefault();
        var parent = btn.closest('.has-dropdown');
        if (parent) {
          parent.classList.toggle('is-open');
        }
      }
    });
  });

  /* ---------- Reveal-on-Scroll + Animated Counters ---------- */
  function animateCount(el) {
    var end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduceMotion || isNaN(end) || end === 0) return;
    var start = null, dur = 1800;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(end * eased).toLocaleString('en-US') + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-visible');
          e.target.querySelectorAll('[data-count]').forEach(animateCount);
          revealObserver.unobserve(e.target);
        });
      }, { threshold: 0.1 });
      revealElements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('is-visible');
          el.querySelectorAll('[data-count]').forEach(animateCount);
        } else {
          revealObserver.observe(el);
        }
      });
    } else {
      revealElements.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  // Observe counters outside of .reveal containers
  document.querySelectorAll('[data-count]').forEach(function (el) {
    if (el.closest('.reveal')) return;
    if ('IntersectionObserver' in window) {
      var countObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          animateCount(e.target);
          countObserver.unobserve(e.target);
        });
      }, { threshold: 0.1 });
      countObserver.observe(el);
    } else {
      animateCount(el);
    }
  });

  /* ---------- YouTube Success Stories Data ---------- */
  var VIDEOS = [
    ['_MklSTE8F4w', 'Ajmal', 'Peshawar (Taxi business · PKR 24,000 loan)'],
    ['1alBypseGoo', 'Salma', 'Lahore (Tailoring business)'],
    ['tHnmCgeVGmw', 'Zahida Parveen', 'Vegetable business after losing husband'],
    ['2mQ0gqFFXjk', 'Meena Kashi', 'Resilient village woman'],
    ['l0cwQcDwi_I', 'Ganga Ram', 'Tharparkar, Sindh'],
    ['Laz4JGbNSm8', 'Farman Akbar', 'Chitral, Pakistan'],
    ['OXaLl8DXe1o', 'Zaina', 'Kalash, Pakistan'],
    ['eCg_7kSPkBI', 'Zaibunisa', 'Danyore, Pakistan'],
    ['diX1NjSC3oI', 'Kashif Hussain', 'Danyore, Pakistan'],
    ['FipwATw7SQI', 'Muhammad Omer Sultan', 'Khewra, Jhelum, Pakistan'],
    ['T6IJJurVfaA', 'Shahnaz', 'Sarai Kharbooza, Pakistan'],
    ['R_3q8zttb_w', 'Tatheer Zehra', 'Kehwra, Pakistan'],
    ['xTplZN5Usa0', 'Sherbaz', 'Danyore, Pakistan'],
    ['Z6JydJJq7MQ', 'Mariam', 'Peshawar, Pakistan'],
    ['M4Ao1gGL_KY', 'Mansoor Ahmed', 'Sarai Kharbooza, Pakistan'],
    ['SOQStBZBeZA', 'Nazia', 'Tharparkar, Pakistan'],
    ['mLEScMKkkFw', 'Hanfia', 'Multan, Pakistan'],
    ['YeyHmgBA1Xs', 'Shagufta', 'Khewra, Jhelum, Pakistan'],
    ['rR9UIyEYX6w', 'Siyasat', 'Swat, Pakistan'],
    ['GoQpeIN-G4Q', 'Baspara', 'Peshawar, Pakistan'],
    ['zrnbuvW1Ido', 'Savita', 'Diplo, Tharparkar, Pakistan'],
    ['8oJEaVb-Acc', '3 Village Women', 'Diplo, Tharparkar, Pakistan']
  ];

  /* ---------- Video Grid Render (if element exists) ---------- */
  var videoGrid = document.getElementById('videos');
  var moreVideosBtn = document.getElementById('more-videos');
  if (videoGrid) {
    var defaultVisible = videoGrid.dataset.limit ? parseInt(videoGrid.dataset.limit, 10) : 6;
    VIDEOS.forEach(function (v, i) {
      var title = v[1] === 'Success Story' ? 'Success Story' : 'Success Story of ' + v[1];
      var btn = document.createElement('button');
      btn.className = 'video-card js-video';
      btn.dataset.video = v[0];
      btn.dataset.title = title + ', ' + v[2];
      btn.setAttribute('aria-label', 'Play video: ' + title + ', ' + v[2]);
      if (i >= defaultVisible) btn.hidden = true;
      btn.innerHTML =
        '<div class="video-thumb"><img src="https://i.ytimg.com/vi/' + v[0] + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">' +
        '<span class="play" aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></span></div>' +
        '<div class="video-meta"><strong>' + (v[1] === 'Success Story' ? v[2].split(',')[0] : v[1]) + '</strong><span>' + v[2] + '</span></div>';
      videoGrid.appendChild(btn);
    });

    if (moreVideosBtn) {
      moreVideosBtn.textContent = 'Show all ' + VIDEOS.length + ' stories';
      moreVideosBtn.addEventListener('click', function () {
        videoGrid.querySelectorAll('.video-card[hidden]').forEach(function (c) { c.hidden = false; });
        moreVideosBtn.parentElement.remove();
      });
    }
  }

  /* ---------- Modal Lightbox (YouTube Video & Gallery Images) ---------- */
  var modal = document.getElementById('modal');
  var modalBody = document.getElementById('modal-body');
  var modalCaption = document.getElementById('modal-caption');
  var modalPrev = document.getElementById('modal-prev');
  var modalNext = document.getElementById('modal-next');
  var modalClose = document.getElementById('modal-close');
  var galleryImgs = Array.prototype.slice.call(document.querySelectorAll('.gallery img'));
  var currentIndex = -1, lastFocusedElement = null;

  function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.hidden = true;
    if (modalBody) modalBody.innerHTML = '';
    document.body.style.overflow = '';
    currentIndex = -1;
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  function showImage(i) {
    if (!galleryImgs.length || !modalBody || !modalCaption) return;
    currentIndex = (i + galleryImgs.length) % galleryImgs.length;
    var img = galleryImgs[currentIndex];
    modalBody.innerHTML = '<img src="' + img.src + '" alt="' + img.alt.replace(/"/g, '&quot;') + '">';
    modalCaption.textContent = img.alt + ' (' + (currentIndex + 1) + ' / ' + galleryImgs.length + ')';
    if (modalPrev) modalPrev.hidden = false;
    if (modalNext) modalNext.hidden = false;
  }

  function showVideo(id, title) {
    if (!modalBody || !modalCaption) return;
    modalBody.innerHTML = '<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + (title || 'HEWT video') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
    modalCaption.textContent = title || '';
    if (modalPrev) modalPrev.hidden = true;
    if (modalNext) modalNext.hidden = true;
  }

  galleryImgs.forEach(function (img, i) {
    img.parentElement.addEventListener('click', function (e) {
      e.preventDefault();
      showImage(i);
      openModal();
    });
  });

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('.js-video');
    if (trigger) {
      e.preventDefault();
      showVideo(trigger.dataset.video, trigger.dataset.title);
      openModal();
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalPrev) modalPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
  if (modalNext) modalNext.addEventListener('click', function () { showImage(currentIndex + 1); });
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (currentIndex > -1 && e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (currentIndex > -1 && e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'Tab') {
      var focusables = Array.prototype.filter.call(modal.querySelectorAll('button, iframe'), function (el) { return !el.hidden; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Testimonials Carousel (if present) ---------- */
  var track = document.getElementById('t-track');
  var tPrev = document.getElementById('t-prev');
  var tNext = document.getElementById('t-next');
  if (track && tPrev && tNext) {
    function slide(dir) {
      var card = track.querySelector('.t-card');
      var cardWidth = card ? card.offsetWidth + 24 : 320;
      track.scrollBy({ left: dir * cardWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    tPrev.addEventListener('click', function () { slide(-1); });
    tNext.addEventListener('click', function () { slide(1); });
  }

  /* ---------- Interactive Loan Repayment Calculator (0% Markup) ---------- */
  var calcAmount = document.getElementById('calc-amount');
  var calcDuration = document.getElementById('calc-duration');
  var calcAmountVal = document.getElementById('calc-amount-val');
  var calcDurationVal = document.getElementById('calc-duration-val');
  var calcMonthlyVal = document.getElementById('calc-monthly-val');
  var calcMarkupVal = document.getElementById('calc-markup-val');
  var calcTotalVal = document.getElementById('calc-total-val');

  function updateCalculator() {
    if (!calcAmount || !calcDuration) return;
    var amount = parseInt(calcAmount.value, 10) || 50000;
    var months = parseInt(calcDuration.value, 10) || 12;
    var monthly = Math.round(amount / months);

    if (calcAmountVal) calcAmountVal.textContent = 'PKR ' + amount.toLocaleString('en-US');
    if (calcDurationVal) calcDurationVal.textContent = months + ' Months';
    if (calcMonthlyVal) calcMonthlyVal.textContent = 'PKR ' + monthly.toLocaleString('en-US');
    if (calcMarkupVal) calcMarkupVal.textContent = 'PKR 0 (0% Interest)';
    if (calcTotalVal) calcTotalVal.textContent = 'PKR ' + amount.toLocaleString('en-US');
  }

  if (calcAmount && calcDuration) {
    calcAmount.addEventListener('input', updateCalculator);
    calcDuration.addEventListener('input', updateCalculator);
    updateCalculator();
  }

  /* ---------- Universal Formspree Submission Handler (https://formspree.io/f/mdeavbgv) ---------- */
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Auto-select subject from URL query parameters (e.g. ?subject=anchor-person)
  var urlParams = new URLSearchParams(window.location.search);
  var subjectParam = urlParams.get('subject');
  if (subjectParam) {
    var subjectSelect = document.getElementById('cf-subject') || document.getElementById('inv-interest');
    if (subjectSelect) {
      var paramLower = subjectParam.toLowerCase();
      for (var i = 0; i < subjectSelect.options.length; i++) {
        var optVal = subjectSelect.options[i].value.toLowerCase();
        if (
          (paramLower.indexOf('anchor') !== -1 && optVal.indexOf('anchor') !== -1) ||
          (paramLower.indexOf('loan') !== -1 && optVal.indexOf('loan') !== -1) ||
          (paramLower.indexOf('partner') !== -1 && optVal.indexOf('partner') !== -1) ||
          (paramLower.indexOf('volunteer') !== -1 && optVal.indexOf('volunteer') !== -1) ||
          (paramLower.indexOf('inkind') !== -1 && optVal.indexOf('kind') !== -1) ||
          (paramLower.indexOf('donor') !== -1 && optVal.indexOf('donor') !== -1)
        ) {
          subjectSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  function validateField(inputEl, isOk) {
    if (!inputEl) return isOk;
    var field = inputEl.closest('.field');
    if (field) field.classList.toggle('invalid', !isOk);
    inputEl.setAttribute('aria-invalid', String(!isOk));
    return isOk;
  }

  // Setup Formspree submission for any form with action="https://formspree.io/f/mdeavbgv"
  var formspreeForms = document.querySelectorAll('form[action*="formspree.io"]');
  formspreeForms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = form.querySelector('input[name="name"]');
      var emailInput = form.querySelector('input[name="email"]');
      var phoneInput = form.querySelector('input[name="phone"]');
      var messageInput = form.querySelector('textarea[name="message"]');
      var statusEl = form.querySelector('.form-status');
      var submitBtn = form.querySelector('button[type="submit"]');

      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';

      var isNameValid = validateField(nameInput, !!name);
      var isEmailValid = validateField(emailInput, emailRegex.test(email));
      var isPhoneValid = true;
      if (phoneInput && phoneInput.hasAttribute('required')) {
        isPhoneValid = validateField(phoneInput, !!phone);
      }
      var isMessageValid = validateField(messageInput, !!message);

      if (!isNameValid || !isEmailValid || !isPhoneValid || !isMessageValid) {
        var firstInvalid = form.querySelector('.invalid input, .invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var origBtnContent = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<svg class="icon" aria-hidden="true" style="animation:spin 1s linear infinite" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="32" stroke-linecap="round"/></svg> Submitting to HEWT...';
      }

      if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = 'form-status';
      }

      var formData = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(function (response) {
        if (response.ok) {
          return response.json();
        } else {
          return response.json().then(function (data) {
            var err = 'There was a problem submitting your form.';
            if (data && data.errors) {
              err = data.errors.map(function (e) { return e.message; }).join(', ');
            }
            throw new Error(err);
          });
        }
      })
      .then(function () {
        if (statusEl) {
          statusEl.textContent = 'Thank you, ' + (name || 'Friend') + '! Your submission has been received successfully by HEWT Foundation. Our team will contact you shortly.';
          statusEl.className = 'form-status success show';
        }
        form.reset();
      })
      .catch(function (error) {
        if (statusEl) {
          statusEl.textContent = 'Oops! ' + (error.message || 'Unable to submit right now. Please email us at info@hewtfoundation.org or call +92 331-4330301.');
          statusEl.className = 'form-status error show';
        }
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origBtnContent;
        }
      });
    });
  });

  /* ---------- Newsletter Subscription ---------- */
  var newsletter = document.getElementById('newsletter');
  if (newsletter) {
    newsletter.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = document.getElementById('nl-email');
      var status = document.getElementById('nl-status');
      if (!input || !status) return;
      if (!emailRegex.test(input.value.trim())) {
        status.textContent = 'Please enter a valid email address.';
        input.focus();
        return;
      }
      status.textContent = 'Thank you for subscribing to HEWT Foundation updates!';
      input.value = '';
    });
  }

  /* ---------- Dynamic Copyright Year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
