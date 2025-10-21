// Lightweight accessible lightbox
(function(){
  const lightbox = document.getElementById('lightbox');
  if(!lightbox) return;

  const img = lightbox.querySelector('.lightbox-image');
  const caption = lightbox.querySelector('.lightbox-caption');
  const closeButtons = lightbox.querySelectorAll('[data-action="close"]');
  let lastFocused = null;

  function open(src, alt){
    lastFocused = document.activeElement;
    img.src = src;
    img.alt = alt || '';
    caption.textContent = alt || '';
    lightbox.setAttribute('aria-hidden','false');
    // focus first interactive element inside panel
    const focusable = lightbox.querySelector('.lightbox-close');
    if(focusable) focusable.focus();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
  }

  function close(){
    lightbox.setAttribute('aria-hidden','true');
    img.src = '';
    caption.textContent = '';
    document.removeEventListener('keydown', onKeyDown);
    document.body.style.overflow = '';
    if(lastFocused) lastFocused.focus();
  }

  function onKeyDown(e){
    if(e.key === 'Escape') close();
    // basic focus trap (Tab)
    if(e.key === 'Tab'){
      const focusable = lightbox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const first = focusable[0];
      const last = focusable[focusable.length -1];
      if(!first) return;
      if(e.shiftKey && document.activeElement === first){
        e.preventDefault(); last.focus();
      } else if(!e.shiftKey && document.activeElement === last){
        e.preventDefault(); first.focus();
      }
    }
  }

  closeButtons.forEach(b=>b.addEventListener('click', close));
  // click backdrop to close
  lightbox.querySelector('.lightbox-backdrop').addEventListener('click', close);

  // delegate clicks on "View" links
  document.addEventListener('click', function(e){
    const target = e.target.closest && e.target.closest('a.btn');
    if(!target) return;
    if(target.classList.contains('outline')) return; // leave Code links alone
    // find the nearest project card and image
    const card = target.closest('.project-card');
    if(!card) return;
    const thumb = card.querySelector('.project-thumb');
    if(!thumb) return;
    e.preventDefault();
    const src = thumb.getAttribute('src') || thumb.dataset.src;
    const alt = thumb.getAttribute('alt') || card.querySelector('h3')?.textContent || '';
    if(src) open(src, alt);
  });
})();
