import { categories, formatPrice, formatRating, getFavorites, getProducts, productUrl, setProductImage } from './demo-data.js';

export function renderProducts(grid, products) {
	const template = document.querySelector('[data-product-card]');
	if (!grid || !template) return;

	const favorites = getFavorites();
	const cards = products.map(product => {
		const card = template.content.cloneNode(true);
		const url = productUrl(product.id);
		const imageLink = card.querySelector('[data-product-image-link]');
		const detailsLink = card.querySelector('[data-product-link]');
		const favorite = card.querySelector('[data-favorite]');
		const add = card.querySelector('[data-cart-add]');

		imageLink.href = url;
		imageLink.setAttribute('aria-label', product.name);
		setProductImage(imageLink.querySelector('img'), product.photo);
		detailsLink.href = url;
		detailsLink.textContent = product.name;
		card.querySelector('[data-product-meta]').textContent = categories[product.category];
		card.querySelector('[data-product-price]').textContent = formatPrice(product.price);

		const rating = card.querySelector('[data-product-rating]');
		rating.textContent = formatRating(product.rating);
		rating.setAttribute('aria-label', product.rating ? rating.textContent + ' из 5' : 'Пока без отзывов');

		favorite.dataset.favorite = product.id;
		const saved = favorites.includes(product.id);
		favorite.setAttribute('aria-pressed', String(saved));
		favorite.setAttribute('aria-label', saved ? 'Убрать из избранного: ' + product.name : 'В избранное: ' + product.name);

		add.dataset.cartAdd = product.id;
		add.disabled = product.stock < 1;
		add.textContent = add.disabled ? 'Нет в наличии' : 'В корзину';
		add.setAttribute('aria-label', add.textContent + ': ' + product.name);
		return card;
	});

	grid.replaceChildren(...cards);
}

export function initProductList() {
	const home = document.querySelector('[data-products="bestsellers"]');
	const recommendations = document.querySelector('[data-products="recommendations"]');
	if (!home && !recommendations) return;

	const products = getProducts();
	if (home) renderProducts(home, products.filter(product => product.bestseller).slice(0, 4));
	if (recommendations) {
		const current = new URLSearchParams(location.search).get('id') ?? 'classic';
		const related = products.filter(product => product.id !== current && product.stock > 0);
		renderProducts(recommendations, related.slice(0, 4));
	}
}
