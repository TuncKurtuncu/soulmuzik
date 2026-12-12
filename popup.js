(async function () {
  const campaign = {
    id: 'magaza-acilis-1',
    image: './gorseller/acilis-duyurusu.jpg',
    imageWebp: './gorseller/acilis-duyurusu.webp',
    imageMobileWebp: './gorseller/acilis-duyurusu-560.webp',
    title: 'Enstrümanını bul.',
    description: 'Piyano, gitar ve keman seçeneklerini Soul Müzik’te keşfet.',
    buttonText: 'Mağazayı İncele',
    buttonUrl: './satis.html',
    storeButtonUrl: './satis.html#urunler',
  };

  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

  const storageKey = `soul-muzik:popup:${campaign.id}`;
  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch {
    // The popup can still open when the browser restricts session storage.
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'opening-popup';
  dialog.setAttribute('aria-labelledby', 'opening-popup-title');
  dialog.setAttribute('aria-describedby', 'opening-popup-description');
  dialog.innerHTML = `
    <button class="opening-popup-close" type="button" aria-label="Duyuruyu kapat" autofocus>×</button>
    <picture>
      <source media="(max-width: 720px)" type="image/webp">
      <source type="image/webp">
      <img class="opening-popup-image" width="1040" height="585" alt="" fetchpriority="high">
    </picture>
    <div class="opening-popup-body">
      <h2 id="opening-popup-title"></h2>
      <p id="opening-popup-description"></p>
      <a class="opening-popup-action"></a>
    </div>
  `;

  const image = dialog.querySelector('img');
  const [mobileImage, mainImage] = dialog.querySelectorAll('source');
  mobileImage.srcset = campaign.imageMobileWebp;
  mainImage.srcset = campaign.imageWebp;
  image.src = campaign.image;
  dialog.querySelector('h2').textContent = campaign.title;
  dialog.querySelector('p').textContent = campaign.description;

  const action = dialog.querySelector('a');
  action.textContent = campaign.buttonText;
  action.href = window.location.pathname.endsWith('/satis.html') ? campaign.storeButtonUrl : campaign.buttonUrl;
  action.addEventListener('click', () => dialog.close());
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });

  document.body.append(dialog);
  if (image.decode) {
    try {
      await image.decode();
    } catch {
      dialog.querySelector('picture').remove();
    }
  }
  dialog.showModal();
  try {
    sessionStorage.setItem(storageKey, '1');
  } catch {
    // The announcement remains usable without storage.
  }
})();
