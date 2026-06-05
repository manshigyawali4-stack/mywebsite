/* =============================================
   ALEX STUDIO PORTFOLIO — MAIN JAVASCRIPT
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // HAMBURGER MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Close on nav link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  // ==========================================
  // NAVBAR SCROLL SHADOW
  // ==========================================
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 28px rgba(200,150,0,0.14)';
    } else {
      navbar.style.boxShadow = '0 2px 20px rgba(200,150,0,0.08)';
    }
  }, { passive: true });

  // ==========================================
  // INTERSECTION OBSERVER — REVEAL
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObs.observe(el));

  // ==========================================
  // SKILL BARS ANIMATION
  // ==========================================
  const skillFills = document.querySelectorAll('.skill-fill');
  if (skillFills.length > 0) {
    const skillObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animated');
          }, 200);
          skillObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    skillFills.forEach(el => skillObs.observe(el));
  }

  // ==========================================
  // STICKER PARALLAX ON MOUSE MOVE
  // ==========================================
  const stickers = document.querySelectorAll('.sticker');
  if (stickers.length && window.innerWidth > 900) {
    document.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      stickers.forEach((s, i) => {
        const depth = (i % 4 + 1) * 3;
        const tx = dx * depth;
        const ty = dy * depth;
        s.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    }, { passive: true });
  }

  // ==========================================
  // SMOOTH COUNTER ANIMATION (stats)
  // ==========================================
  const stats = document.querySelectorAll('.stat strong');
  if (stats.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const rawText = el.textContent;
          const num = parseFloat(rawText.replace(/[^0-9.]/g, ''));
          const suffix = rawText.replace(/[0-9.]/g, '');
          let start = 0;
          const duration = 1800;
          const step = 16;
          const increment = num / (duration / step);

          const timer = setInterval(() => {
            start += increment;
            if (start >= num) {
              start = num;
              clearInterval(timer);
            }
            el.textContent = (Number.isInteger(num) ? Math.round(start) : start.toFixed(0)) + suffix;
          }, step);

          countObs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    stats.forEach(s => countObs.observe(s));
  }

  // ==========================================
  // PHOTO CARD TILT EFFECT
  // ==========================================
  document.querySelectorAll('.photo-card, .srv-card, .tl-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width / 2;
      const cy   = rect.top  + rect.height / 2;
      const rx   = (e.clientY - cy) / (rect.height / 2) * -5;
      const ry   = (e.clientX - cx) / (rect.width / 2) *  5;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ==========================================
  // CURSOR GLOW EFFECT
  // ==========================================
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 18px;
    height: 18px;
    background: rgba(245,197,24,0.55);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%,-50%);
    transition: transform .08s, width .2s, height .2s, opacity .3s;
    mix-blend-mode: multiply;
  `;
  const cursorRing = document.createElement('div');
  cursorRing.style.cssText = `
    position: fixed;
    width: 38px;
    height: 38px;
    border: 1.5px solid rgba(245,197,24,0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%,-50%);
    transition: transform .18s, width .25s, height .25s, opacity .3s;
  `;

  if (window.innerWidth > 900) {
    document.body.appendChild(cursor);
    document.body.appendChild(cursorRing);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top  = e.clientY + 'px';
    }, { passive: true });

    document.querySelectorAll('a, button, .pill, .tool-chip, .bpill').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '28px';
        cursor.style.height = '28px';
        cursorRing.style.width = '52px';
        cursorRing.style.height = '52px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '18px';
        cursor.style.height = '18px';
        cursorRing.style.width = '38px';
        cursorRing.style.height = '38px';
      });
    });
  }

  // ==========================================
  // PILL RIPPLE EFFECT
  // ==========================================
  document.querySelectorAll('.pill, .tool-chip').forEach(pill => {
    pill.addEventListener('click', (e) => {
      const rect = pill.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 4px; height: 4px;
        border-radius: 50%;
        background: rgba(245,197,24,0.6);
        transform: scale(0);
        animation: rippleEffect .5s ease;
        pointer-events: none;
        left: ${e.clientX - rect.left}px;
        top:  ${e.clientY - rect.top}px;
      `;
      pill.style.position = 'relative';
      pill.style.overflow = 'hidden';
      pill.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // inject ripple keyframe
  const ks = document.createElement('style');
  ks.textContent = `@keyframes rippleEffect { to { transform: scale(30); opacity: 0; } }`;
  document.head.appendChild(ks);

  // ==========================================
  // STICKER CLICK BURST
  // ==========================================
  stickers.forEach(s => {
    s.addEventListener('click', () => {
      s.style.transform = 'scale(2.5) rotate(20deg)';
      s.style.opacity = '0.5';
      setTimeout(() => { s.style.transform = ''; s.style.opacity = ''; }, 400);
    });
  });

  // ==========================================
  // PAGE LOAD ANIMATION CLASS
  // ==========================================
  document.body.classList.add('loaded');

  // ==========================================
  // FAQ TOGGLE (contact page)
  // ==========================================
  // handled inline via toggleFaq() below

  console.log('✦ AlexStudio Portfolio Loaded ✦');
});

// ==========================================
// CONTACT PAGE FUNCTIONS (global scope)
// ==========================================
function selectBudget(el) {
  document.querySelectorAll('.bpill').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

function submitForm() {
  const name    = document.getElementById('cf-name')?.value.trim();
  const email   = document.getElementById('cf-email')?.value.trim();
  const service = document.getElementById('cf-service')?.value.trim();
  const message = document.getElementById('cf-message')?.value.trim();
  const success = document.getElementById('form-success');
  const error   = document.getElementById('form-error');

  if (!name || !email || !message) {
    shakeForm();
    if (error) {
      error.textContent = '⚠️ Please fill in your name, email, and message before sending.';
      error.style.display = 'flex';
    }
    return;
  }

  if (error) {
    error.style.display = 'none';
  }

  const btn = document.querySelector('.btn-full');
  btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending…';
  btn.disabled = true;

  const budget = document.querySelector('.bpill.selected')?.textContent.trim() || 'Not selected';
  const templateParams = {
    from_name: name,
    from_email: email,
    to_email: 'manshigyawali4@gmail.com',
    service_interest: service || 'Not selected',
    budget,
    message,
    reply_to: email,
  };

  const serviceID = 'YOUR_SERVICE_ID';
  const templateID = 'YOUR_TEMPLATE_ID';

  const resetForm = () => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    btn.disabled = false;
  };

  const showError = (msg) => {
    if (error) {
      error.textContent = `⚠️ ${msg}`;
      error.style.display = 'flex';
    }
  };

  if (!window.emailjs) {
    showError('Email service is not available. Make sure the EmailJS script is loaded.');
    resetForm();
    return;
  }

  emailjs.send(serviceID, templateID, templateParams)
    .then(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      btn.style.background = '#2ecc71';
      if (success) success.style.display = 'flex';

      setTimeout(() => {
        resetForm();
        if (success) success.style.display = 'none';
        document.getElementById('cf-name').value = '';
        document.getElementById('cf-email').value = '';
        document.getElementById('cf-message').value = '';
        document.getElementById('cf-service').selectedIndex = 0;
        document.querySelectorAll('.bpill').forEach(b => b.classList.remove('selected'));
      }, 3500);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      showError('Unable to send the message right now. Please try again later.');
      resetForm();
    });
}

function shakeForm() {
  const card = document.querySelector('.contact-form-card');
  card.style.animation = 'none';
  card.offsetHeight; // reflow
  card.style.animation = 'shakeCard .4s ease';

  const ks2 = document.createElement('style');
  ks2.textContent = `@keyframes shakeCard {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-5px)}
    80%{transform:translateX(5px)}
  }`;
  document.head.appendChild(ks2);
}

function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const allBtns = document.querySelectorAll('.faq-q');
  const allAnswers = document.querySelectorAll('.faq-a');

  allBtns.forEach((b, i) => {
    if (b !== btn) {
      b.classList.remove('open');
      allAnswers[i].classList.remove('open');
    }
  });

  btn.classList.toggle('open');
  answer.classList.toggle('open');
}