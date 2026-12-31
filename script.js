/* =====================================================================
   script.js — small helpers. You normally don't need to edit this file.

   1. Places the bars of the "Path so far" timeline using the
      data-from / data-to years written in index.html.
   2. Stops the chip animation for visitors who turned off motion.
   3. Updates the year in the footer automatically.
   4. The Light / Dark / Auto switch in the top menu.
   5. The round photo that flips like a coin to show the next photo.
   ===================================================================== */
{
  // ---- 1. Timeline ----
  // The timeline runs from FIRST_YEAR to LAST_YEAR.
  // If your path grows past 2027, raise LAST_YEAR and add a year label
  // in the <div class="yrs"> line of index.html.
  const FIRST_YEAR = 2017, LAST_YEAR = 2027;
  const pct = y => ((y - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * 100;

  document.querySelectorAll('.bar').forEach(bar => {
    const from = parseFloat(bar.dataset.from);
    const to = Math.min(parseFloat(bar.dataset.to), LAST_YEAR);
    const left = pct(from), width = pct(to) - left;
    const block = bar.querySelector('i');
    const label = bar.querySelector('span');
    block.style.left = left + '%';
    block.style.width = width + '%';
    // Bars in the left part of the timeline show their label inside the bar;
    // later bars show it just to the left of the bar.
    if (left < 45) {
      label.style.left = 'calc(' + left + '% + 14px)';
    } else {
      label.style.right = 'calc(' + (100 - left) + '% + 12px)';
      label.style.textAlign = 'right';
    }
  });

  // ---- 2. Respect "reduce motion" ----
  const svg = document.querySelector('.chip svg');
  if (svg && matchMedia('(prefers-reduced-motion: reduce)').matches) svg.pauseAnimations();

  // ---- 3. Footer year ----
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // ---- 4. Light / Dark / Auto switch ----
  // Saves the visitor's choice in their browser. "Auto" removes the choice,
  // so the site follows the device's own light or dark setting.
  const root = document.documentElement;
  const buttons = document.querySelectorAll('.theme button');
  const show = mode => buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.set === mode));
  let saved = 'auto';
  try { saved = localStorage.getItem('theme') || 'auto'; } catch (e) {}
  show(saved);
  buttons.forEach(b => b.addEventListener('click', () => {
    const mode = b.dataset.set;
    if (mode === 'auto') delete root.dataset.mode; else root.dataset.mode = mode;
    try { mode === 'auto' ? localStorage.removeItem('theme') : localStorage.setItem('theme', mode); } catch (e) {}
    show(mode);
  }));

  // ---- 5. Photo coin flip ----
  // The photo list comes from data-photos on the .coin button in index.html.
  const coin = document.querySelector('.coin');
  if (coin) {
    const photos = coin.dataset.photos.split(',').map(p => p.trim()).filter(Boolean);
    const img = coin.querySelector('img');
    photos.forEach(p => { const pre = new Image(); pre.src = p; });   // load them early
    let i = 0, busy = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    coin.addEventListener('click', async () => {
      if (busy || photos.length < 2) return;
      busy = true;
      i = (i + 1) % photos.length;
      if (still || !img.animate) { img.src = photos[i]; busy = false; return; }
      // first half of the flip: turn the coin edge-on
      await img.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }],
                        { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished;
      img.src = photos[i];
      // second half: the new photo turns to face the visitor
      await img.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }],
                        { duration: 260, easing: 'ease-out', fill: 'forwards' }).finished;
      busy = false;
    });
  }
}
