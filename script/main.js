/* ===========================
   BOOKMARK – script.js
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------
     MOBILE NAV
  -------------------------- */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const closeNav    = document.getElementById('closeNav');
  const mobileLinks = mobileNav.querySelectorAll('a');

  function openNav() {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeNavFn() {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openNav);
  closeNav.addEventListener('click', closeNavFn);
  mobileLinks.forEach(link => link.addEventListener('click', closeNavFn));


  /* --------------------------
     FEATURES TABS
  -------------------------- */
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.querySelector(`.tab-panel[data-panel="${target}"]`).classList.add('active');
    });
  });


  /* --------------------------
     FAQ ACCORDION
  -------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');
    const icon     = item.querySelector('.faq-icon');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').classList.remove('open');
        const ic = i.querySelector('.faq-icon');
        ic.classList.remove('open');
        ic.innerHTML = '<svg viewBox="0 0 18 12" fill="none"><path d="M1 1l8 8 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        answer.classList.add('open');
        icon.classList.add('open');
        icon.innerHTML = '<svg viewBox="0 0 18 12" fill="none"><path d="M1 11l8-8 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      }
    });
  });


  /* --------------------------
     NEWSLETTER FORM VALIDATION
  -------------------------- */
  const form       = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('email-input');
  const emailError = document.getElementById('email-error');

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = emailInput.value.trim();

    if (!isValidEmail(val)) {
      emailInput.classList.add('error');
      emailError.classList.add('show');
    } else {
      emailInput.classList.remove('error');
      emailError.classList.remove('show');
      // Success – you'd submit the form here
      emailInput.value = '';
      alert('Thank you for subscribing!');
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error') && isValidEmail(emailInput.value.trim())) {
      emailInput.classList.remove('error');
      emailError.classList.remove('show');
    }
  });


  /* --------------------------
     NAVBAR SHADOW ON SCROLL
  -------------------------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
    }
  });

});
