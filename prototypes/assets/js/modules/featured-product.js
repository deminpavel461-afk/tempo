import { FEATURED_PRODUCT_ID, formatPrice, getProducts } from './demo-data.js';

export function initFeaturedProduct() {
	const preview = document.querySelector('[data-featured-product]');
	if (!preview) return;

	const product = getProducts().find(item => item.id === FEATURED_PRODUCT_ID);
	if (!product) return;

	preview.querySelector('[data-featured-name]').textContent = product.name;
	preview.querySelector('[data-featured-price]').textContent = formatPrice(product.price);
}
