(() => {
  const trigger = document.querySelector('.about-name');
  const original = document.querySelector('.contact-pass');
  if (!trigger || !original) return;
  const popup = document.createElement('div');
  popup.id = 'about-profile-card';
  popup.className = 'about-profile-popover';
  popup.setAttribute('role', 'tooltip');
  popup.setAttribute('aria-label', 'Babatunde’s profile card');
  popup.setAttribute('aria-hidden', 'true');
  popup.inert = true;
  const card = document.createElement('div');
  card.className = 'about-profile-mini';
  const picture = original.querySelector('.contact-badge-photo img').cloneNode(true);
  picture.alt = '';
  const name = document.createElement('strong');
  name.textContent = original.querySelector('.contact-badge-name').textContent;
  card.append(picture, name);
  popup.append(card);
  document.body.append(popup);
  trigger.tabIndex = 0;
  trigger.setAttribute('role', 'button');
  trigger.setAttribute('aria-describedby', popup.id);
  trigger.setAttribute('aria-controls', popup.id);
  trigger.setAttribute('aria-expanded', 'false');
  let open = false, dismissTimer;
  function position() {
    const anchor = trigger.getBoundingClientRect();
    const bounds = popup.getBoundingClientRect();
    const viewport = window.visualViewport;
    const viewportTop = viewport ? viewport.offsetTop : 0;
    const viewportLeft = viewport ? viewport.offsetLeft : 0;
    const viewportWidth = viewport ? viewport.width : innerWidth;
    const viewportHeight = viewport ? viewport.height : innerHeight;
    const above = anchor.top - bounds.height - 14 >= viewportTop + 12;
    const idealTop = above ? anchor.top - bounds.height - 14 : anchor.bottom + 14;
    popup.style.left = Math.max(viewportLeft + 16, Math.min(anchor.left + anchor.width / 2 - bounds.width / 2, viewportLeft + viewportWidth - bounds.width - 16)) + 'px';
    popup.style.top = Math.max(viewportTop + 12, Math.min(idealTop, viewportTop + viewportHeight - bounds.height - 12)) + 'px';
    popup.dataset.placement = above ? 'above' : 'below';
  }
  function show() {
    clearTimeout(dismissTimer);
    open = true;
    popup.inert = false;
    popup.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');
    position();
    popup.classList.add('is-open');
  }
  function hide() {
    clearTimeout(dismissTimer);
    open = false;
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
    popup.inert = true;
    trigger.setAttribute('aria-expanded', 'false');
  }
  function scheduleHide() {
    clearTimeout(dismissTimer);
    dismissTimer = setTimeout(() => {
      if (!popup.contains(document.activeElement) && document.activeElement !== trigger) hide();
    }, 180);
  }
  trigger.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(); });
  trigger.addEventListener('pointerleave', scheduleHide);
  popup.addEventListener('pointerenter', () => clearTimeout(dismissTimer));
  popup.addEventListener('pointerleave', scheduleHide);
  trigger.addEventListener('focus', show);
  trigger.addEventListener('blur', scheduleHide);
  popup.addEventListener('focusout', scheduleHide);
  trigger.addEventListener('click', show);
  trigger.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); show(); }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) {
      if (popup.contains(document.activeElement)) trigger.focus();
      hide();
    }
  });
  document.addEventListener('pointerdown', event => { if (open && !trigger.contains(event.target) && !popup.contains(event.target)) hide(); });
  window.addEventListener('resize', () => { if (open) position(); });
  window.addEventListener('scroll', () => { if (open) position(); }, { passive: true });
})();
