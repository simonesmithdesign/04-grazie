/* GRAZIE — coming soon · OPTION 4 interactions (rolling wordmark) */
{
  document.documentElement.classList.add('js');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Rolling wordmark ----------
     Four copies of the GRAZIE wordmark are placed round a drum; CSS turns the
     drum a quarter at a time, so one logo rests in the centre, then spins away
     as the next rolls in. */
  const drum = document.getElementById('rollDrum');
  drum.innerHTML = Array.from({ length: 4 }, (_, i) =>
    `<div class="roll-face" style="--i:${i}"><img src="assets/grazie-wordmark-cream.svg" alt="" width="223" height="119"></div>`
  ).join('');

  /* ---------- Scroll effects ----------
     The wax seal turns slowly as you scroll; the hero's shadow fades as the footer appears. */
  const stamp = document.getElementById('stamp');
  const SPIN_PER_PX = 0.2;   // degrees of spin per pixel scrolled
  let ticking = false;

  function onScroll() {
    if (!reduceMotion) stamp.style.setProperty('--spin', (scrollY * SPIN_PER_PX) + 'deg');
    // the hero's shadow fades away as the footer finishes revealing
    const hero = document.querySelector('.hero'), footer = document.querySelector('.footer');
    const revealed = (innerHeight - hero.getBoundingClientRect().bottom) / footer.offsetHeight;
    hero.style.setProperty('--lift', Math.min(1, Math.max(0, 1 - revealed)).toFixed(3));
    ticking = false;
  }
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Footer reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); revealObserver.unobserve(e.target); }
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Newsletter sign-up ----------
     Not connected yet. When the client picks a provider (Mailchimp, Klaviyo, Kit…),
     put its form endpoint in NEWSLETTER_URL and the form will post to it. */
  const NEWSLETTER_URL = '';
  const form = document.getElementById('signup');
  const input = document.getElementById('email');
  const msg = document.getElementById('signupMsg');

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'PLEASE ENTER A VALID EMAIL ADDRESS.';
      input.focus();
      return;
    }
    if (NEWSLETTER_URL) {
      try {
        await fetch(NEWSLETTER_URL, { method: 'POST', mode: 'no-cors', body: new FormData(form) });
      } catch (err) {
        msg.textContent = 'SOMETHING WENT WRONG. PLEASE TRY AGAIN.';
        return;
      }
    }
    form.classList.add('is-done');
    msg.textContent = 'GRAZIE. YOU’RE ON THE LIST.';
  });
  input.addEventListener('input', () => { if (!form.classList.contains('is-done')) msg.textContent = ''; });
}
