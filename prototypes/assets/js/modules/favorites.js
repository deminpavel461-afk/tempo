import { getFavorites, getProducts, saveFavorites } from './demo-data.js';
import { notify } from './notify.js';

export function initFavorites() {
	const headerLink = document.querySelector('[data-favorites-link]');
	const headerCount = headerLink?.querySelector('[data-favorites-count]');
	if (!headerLink && !document.querySelector('[data-products], [data-product-page]')) return;

	function sync(favorites) {
		if (headerCount) {
			const count = favorites.length;
			headerCount.textContent = count;
			headerCount.hidden = count === 0;
			headerLink.classList.toggle('store-header__favorite--active', count > 0);
			headerLink.setAttribute('aria-label', count ? 'Избранное, товаров: ' + count : 'Избранное');
		}

		const products = getProducts();
		for (const button of document.querySelectorAll('[data-favorite]')) {
			const product = products.find(item => item.id === button.dataset.favorite);
			if (!product) continue;
			const saved = favorites.includes(product.id);
			button.setAttribute('aria-pressed', String(saved));
			button.setAttribute('aria-label', (saved ? 'Убрать из избранного: ' : 'В избранное: ') + product.name);
		}
	}

	sync(getFavorites());
	document.addEventListener('click', event => {
		const button = event.target.closest('[data-favorite]');
		if (!button) return;
		const id = button.dataset.favorite;
		const current = getFavorites();
		const alreadySaved = current.includes(id);
		const next = alreadySaved ? current.filter(productId => productId !== id) : [...current, id];
		saveFavorites(next);
		sync(next);
		notify(alreadySaved ? 'Товар убран из избранного' : 'Товар в избранном');
		document.dispatchEvent(new Event('tempo:favorites'));
	});
}
