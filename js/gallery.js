/* =========================================================
   gallery.js — Portfolio Filter + Lightbox
   ========================================================= */

(function () {
  'use strict';

  /* ── Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item, .masonry-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;

      /* Update active button */
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      /* Filter items */
      galleryItems.forEach((item, i) => {
        const itemCat = item.dataset.category;
        const show = cat === 'all' || itemCat === cat;

        if (show) {
          item.style.opacity = '0';
          item.style.display = '';
          setTimeout(() => { item.style.opacity = '1'; }, 20 + i * 15);
        } else {
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });

  /* ── Load More ── */
  const loadMoreBtn = document.getElementById('load-more');
  const hiddenItems = document.querySelectorAll('.gallery-item.hidden-item');
  let loadIndex = 0;
  const BATCH = 8;

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      let shown = 0;
      while (loadIndex < hiddenItems.length && shown < BATCH) {
        const item = hiddenItems[loadIndex];
        item.classList.remove('hidden-item');
        item.style.opacity = '0';
        item.style.display = '';
        const idx = loadIndex;
        setTimeout(() => { item.style.opacity = '1'; }, 20 * shown);
        loadIndex++;
        shown++;
      }
      if (loadIndex >= hiddenItems.length) {
        loadMoreBtn.style.display = 'none';
        const note = document.querySelector('.load-more-wrap p');
        if (note) note.textContent = 'All photos loaded';
      }
    });

    if (hiddenItems.length === 0) loadMoreBtn.style.display = 'none';
  }

  /* ── Lightbox ── */
  const lightbox     = document.getElementById('lightbox');
  const lbBackdrop   = document.getElementById('lightbox-backdrop');
  const lbImg        = document.getElementById('lightbox-img');
  const lbClose      = document.getElementById('lightbox-close');
  const lbPrev       = document.getElementById('lightbox-prev');
  const lbNext       = document.getElementById('lightbox-next');
  const lbCaption    = document.getElementById('lightbox-caption');
  const lbImgWrap    = document.getElementById('lightbox-img-wrap');

  if (!lightbox) return;

  let currentIndex = 0;
  let images = [];

  function getVisibleImages() {
    return Array.from(document.querySelectorAll('.gallery-item img, .masonry-item img'))
      .filter(img => img.closest('.gallery-item, .masonry-item').style.display !== 'none');
  }

  function openLightbox(index) {
    images = getVisibleImages();
    if (!images.length) return;
    currentIndex = Math.max(0, Math.min(index, images.length - 1));
    showImage();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbImgWrap.classList.add('entering');
    setTimeout(() => lbImgWrap.classList.remove('entering'), 50);
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showImage() {
    const img = images[currentIndex];
    lbImg.src = img.src.replace(/&w=\d+/, '&w=1400');
    lbImg.alt = img.alt || '';
    if (lbCaption) {
      const cat = img.closest('[data-category]');
      lbCaption.textContent = cat ? (cat.dataset.category + ' — ' + (currentIndex + 1) + ' / ' + images.length) : '';
    }
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(() => { showImage(); lbImg.style.opacity = '1'; }, 150);
  }
  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    lbImg.style.opacity = '0';
    setTimeout(() => { showImage(); lbImg.style.opacity = '1'; }, 150);
  }

  /* Attach open triggers */
  document.querySelectorAll('.gallery-item, .masonry-item').forEach((item, idx) => {
    item.addEventListener('click', () => {
      const allItems = Array.from(document.querySelectorAll('.gallery-item, .masonry-item'));
      const visibleBefore = allItems.filter((it, i) => i < idx && it.style.display !== 'none').length;
      openLightbox(visibleBefore);
    });
  });

  lbClose && lbClose.addEventListener('click', closeLightbox);
  lbBackdrop && lbBackdrop.addEventListener('click', closeLightbox);
  lbPrev && lbPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
  lbNext && lbNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });

  /* Keyboard nav */
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  prevImage();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'Escape')     closeLightbox();
  });

  /* Touch swipe */
  let touchStartX = 0;
  lbImg && lbImg.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lbImg && lbImg.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? nextImage() : prevImage(); }
  });

})();
