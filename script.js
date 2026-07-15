/* ================================================================
   PULSEBOARD — SITE BEHAVIOR
   ----------------------------------------------------------------
   Four small, independent pieces of behavior:
     1. Mobile navigation menu (hamburger open/close)
     2. Live clock in the hero panel (purely decorative)
     3. Contact form validation + a simulated submit
     4. Scroll-reveal animation for feature cards and stats
     5. A subtle shadow under the navbar once you scroll
   None of these depend on each other, so feel free to delete
   whichever section you don't need.
   ================================================================ */


/* ----------------------------------------------------------------
   1. MOBILE NAVIGATION
   Tapping the hamburger toggles the dropdown menu open and closed.
   Tapping a link inside the menu closes it again, so people aren't
   stuck looking at the menu after they've navigated somewhere.
   ---------------------------------------------------------------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


/* ----------------------------------------------------------------
   2. LIVE CLOCK
   Just reinforces the "this is a live monitoring dashboard" feel
   in the hero panel. Updates once a second.
   ---------------------------------------------------------------- */
const clockLabel = document.getElementById('clockLabel');

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  clockLabel.textContent = `${hh}:${mm}:${ss}`;
}

updateClock();
setInterval(updateClock, 1000);


/* ----------------------------------------------------------------
   3. CONTACT FORM
   Checks the built-in HTML validation first, then fakes a network
   request so you can see what the success state looks like.
   To wire this up for real, replace the setTimeout block below
   with an actual fetch() call to your backend or form API.
   ---------------------------------------------------------------- */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const formStatusText = document.getElementById('formStatusText');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  // Let the browser show its native "please fill this in" messages
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // --- Simulated network request ---
  // Swap this out for something like:
  //   const response = await fetch('/api/contact', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
  //   });
  setTimeout(() => {
    formStatus.classList.add('visible', 'success');
    formStatusText.textContent = "Message received — we'll be in touch shortly.";
    submitBtn.textContent = 'Send message';
    submitBtn.disabled = false;
    contactForm.reset();
  }, 900);
});


/* ----------------------------------------------------------------
   4. SCROLL REVEAL
   Feature cards and stat cells start invisible and slide up into
   place as they enter the viewport. Falls back gracefully if the
   browser doesn't support IntersectionObserver.
   ---------------------------------------------------------------- */
const revealTargets = document.querySelectorAll('.feature-card, .stat-cell');

if ('IntersectionObserver' in window) {
  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 500ms ease, transform 500ms ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          // Once it's revealed, stop watching it — no need to
          // keep checking on scroll
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}


/* ----------------------------------------------------------------
   5. NAVBAR SCROLL SHADOW
   Adds a soft shadow under the navbar once the page has scrolled
   a little, so it visually separates from the content beneath it.
   ---------------------------------------------------------------- */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 8) {
    navbar.style.boxShadow = '0 8px 24px rgba(0,0,0,0.25)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
