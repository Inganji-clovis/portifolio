// Page-aware gallery script — renders Quotes (small cards), Myself (portraits) and default gallery
const QUOTE_IMAGES = [
  "images/20240927_083407.jpg",
  "images/20240929_012211.jpg",
  "images/20240929_012231.jpg",
  "images/20241017_050629.jpg",
  "images/20241017_051651.jpg",
  "images/20241020_093645.jpg",
  "images/20241025_041849.jpg",
  "images/20241025_075100.jpg",
  "images/20241027_121303.jpg",
  "images/20241027_121518.jpg",
  "images/20241027_121556.jpg",
  "images/20241027_121613.jpg"
];

const PORTRAITS = [
  "images/PXL_20240302_171410140.PORTRAIT~2.jpg",
  "images/PXL_20240302_171438134.PORTRAIT~4.jpg",
  "images/PXL_20240302_172139943.PORTRAIT.jpg",
  "images/PXL_20240302_172532367.PORTRAIT.jpg",
  "images/PXL_20240423_103223026.PORTRAIT~2.jpg",
  "images/PXL_20240423_103230338.PORTRAIT~2.jpg",
  "images/PXL_20240423_103237437.PORTRAIT.jpg",
  "images/PXL_20240423_103244305.PORTRAIT.jpg"
];

(function(){
  const gallery = document.getElementById('gallery');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const caption = document.getElementById('caption');
  const closeBtn = document.getElementById('close');
  if(!gallery) return; // nothing to do if page has no gallery element

  function openLightbox(src, text){
    if(!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    caption.textContent = text || '';
    lightbox.setAttribute('aria-hidden','false');
  }
  function closeLightbox(){
    if(!lightbox || !lightboxImg) return;
    lightbox.setAttribute('aria-hidden','true');
    lightboxImg.src = '';
    caption.textContent = '';
  }

  function makeZoomButton(src){
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zoom-btn';
    btn.title = 'Zoom image';
    btn.textContent = 'Zoom';
    btn.addEventListener('click', (e)=>{ e.stopPropagation(); openLightbox(src); });
    return btn;
  }

  function createQuoteCard(src){
    const card = document.createElement('div');
    card.className = 'quote-card';
    const img = document.createElement('img');
    img.src = src; img.alt = src.split('/').pop(); img.loading = 'lazy';
    img.addEventListener('click', ()=> openLightbox(src));
    card.appendChild(img);
    // centered transparent zoom button
    card.appendChild(makeZoomButton(src));
    return card;
  }

  function createSimpleCard(src){
    const card = document.createElement('div');
    card.className = 'card';
    const img = document.createElement('img');
    img.src = src; img.alt = src.split('/').pop(); img.loading = 'lazy';
    img.addEventListener('click', ()=> openLightbox(src));
    const desc = document.createElement('div');
    desc.className = 'desc';
    desc.textContent = 'Photo';
    card.appendChild(img);
    card.appendChild(desc);
    card.appendChild(makeZoomButton(src));
    return card;
  }

  // determine page by body data-page or pathname
  const pageAttr = (document.body.getAttribute('data-page') || '').toLowerCase();

  function render(){
    gallery.innerHTML = '';
    gallery.classList.remove('quote-grid');
    if(pageAttr.includes('quote')){
      gallery.classList.add('quote-grid');
      QUOTE_IMAGES.forEach(src => gallery.appendChild(createQuoteCard(src)));
    } else if(pageAttr.includes('myself')){
      PORTRAITS.forEach(src => gallery.appendChild(createSimpleCard(src)));
    } else {
      // default: show small selection
      QUOTE_IMAGES.slice(0,12).forEach(src => gallery.appendChild(createSimpleCard(src)));
    }
  }

  render();

  if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if(lightbox) lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeLightbox(); });
})();
