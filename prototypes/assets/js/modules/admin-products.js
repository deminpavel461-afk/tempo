import { categories, formatPrice, getProducts, setProductImage } from './demo-data.js';

export function initAdminProducts() {
	const page = document.querySelector('[data-admin-products]');
	if (!page) return;

	const search = page.querySelector('[data-admin-product-query]');
	const rows = page.querySelector('[data-admin-product-rows]');
	const empty = page.querySelector('[data-admin-product-empty]');
	const count = page.querySelector('[data-admin-product-count]');
	const template = document.querySelector('[data-admin-product-row]');

	function render() {
		const query = search.value.trim().toLocaleLowerCase('ru');
		const products = getProducts().filter(product => [product.name, product.brand, product.sku].join(' ').toLocaleLowerCase('ru').includes(query));
		rows.replaceChildren(...products.map(product => {
			const fragment = template.content.cloneNode(true);
			setProductImage(fragment.querySelector('img'), product.photo, '', true);
			fragment.querySelector('[data-admin-name]').textContent = product.name;
			fragment.querySelector('[data-admin-sku]').textContent = product.sku;
			fragment.querySelector('[data-admin-category]').textContent = categories[product.category];
			fragment.querySelector('[data-admin-price]').textContent = formatPrice(product.price);
			fragment.querySelector('[data-admin-stock]').textContent = product.stock + ' шт.';
			const edit = fragment.querySelector('[data-admin-edit]');
			edit.href = 'product-form.html?' + new URLSearchParams({ id: product.id });
			edit.setAttribute('aria-label', 'Редактировать: ' + product.name);
			return fragment;
		}));
		count.textContent = 'Позиций: ' + products.length;
		empty.hidden = products.length > 0;
	}

	const params = new URLSearchParams(location.search);
	page.querySelector('[data-saved-product]').hidden = params.get('saved') !== '1';
	search.addEventListener('input', render);
	render();
}
