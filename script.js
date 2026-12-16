// Replace placeholders automatically when a cover.jpg is added.
document.querySelectorAll('[data-image]').forEach(cover => {
  const img = new Image();
  img.alt = cover.closest('.tile')?.querySelector('h3')?.textContent
    || document.querySelector('h1')?.textContent
    || 'Project photograph';
  img.onload = () => cover.replaceChildren(img);
  img.src = cover.dataset.image;
});

// Update the footer year.
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Show the CV download when a PDF is available.
const cv = document.querySelector('#cv-link');
if (cv) fetch(cv.href, { method: 'HEAD' })
  .then(r => {
    if (r.ok && r.headers.get('content-type')?.includes('pdf')) {
      cv.hidden = false;
      document.querySelector('#cv-status').hidden = true;
    }
  })
  .catch(() => {});

// Link the sidebar index and gallery without changing navigation.
const tiles = [...document.querySelectorAll('.home .tile')];
document.querySelectorAll('.index-link').forEach(link => {
  const tile = tiles.find(t => t.getAttribute('href') === link.getAttribute('href'));
  if (!tile) return;
  for (const [source, target] of [[link, tile], [tile, link]]) {
    source.addEventListener('mouseenter', () => target.classList.add('linked'));
    source.addEventListener('mouseleave', () => target.classList.remove('linked'));
    source.addEventListener('focusin', () => target.classList.add('linked'));
    source.addEventListener('focusout', () => target.classList.remove('linked'));
  }
});
