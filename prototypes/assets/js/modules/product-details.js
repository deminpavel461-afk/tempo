import { collections, formatPrice, formatRating, getProducts, mechanisms, setProductImage } from './demo-data.js';

export function initProductDetails() {
	const page = document.querySelector('[data-product-page]');
	if (!page) return;

	const id = new URLSearchParams(location.search).get('id') ?? 'classic';
	const product = getProducts().find(item => item.id === id);
	if (!product) {
		const section = document.createElement('section');
		section.className = 'store-empty';
		const heading = document.createElement('h1');
		heading.textContent = 'Товар не найден';
		const link = document.createElement('a');
		link.href = 'catalog.html';
		link.className = 'ds-control ds-control--primary';
		link.textContent = 'Вернуться в каталог';
		section.append(heading, link);
		page.replaceChildren(section);
		return;
	}

	document.title = product.name + ' | TEMPO';
	page.querySelector('[data-product-name]').textContent = product.name;
	page.querySelector('[data-product-crumb]').textContent = product.name;
	page.querySelector('[data-product-brand]').textContent = product.brand + ' / ' + collections[product.collection];
	page.querySelector('[data-product-description]').textContent = product.description;
	page.querySelector('[data-product-price]').textContent = formatPrice(product.price);
	for (const rating of page.querySelectorAll('[data-product-rating]')) {
		rating.textContent = product.rating ? formatRating(product.rating) + ' из 5' : 'Пока без отзывов';
	}
	page.querySelector('[data-product-review]').hidden = product.id !== 'classic';

	const stock = page.querySelector('[data-product-stock]');
	stock.textContent = product.stock ? 'В наличии' : 'Нет в наличии';
	stock.classList.toggle('product-purchase__stock--out', !product.stock);

	const add = page.querySelector('[data-cart-add]');
	add.dataset.cartAdd = product.id;
	add.disabled = product.stock < 1;
	page.querySelector('[data-favorite]').dataset.favorite = product.id;

	const specs = [
		['Механизм', mechanisms[product.mechanism]],
		[product.category === 'accessories' ? 'Ширина ремешка' : 'Диаметр корпуса', product.size.toLocaleString('ru-RU') + ' мм'],
		['Материал', product.material],
		['Водозащита', product.water],
	];

	page.querySelector('[data-product-specs]').replaceChildren(...specs.filter(([, value]) => value).map(([label, value]) => {
		const row = document.createElement('div');
		const key = document.createElement('dt');
		const detail = document.createElement('dd');
		key.textContent = label;
		detail.textContent = value;
		row.append(key, detail);
		return row;
	}));

	setProductImage(page.querySelector('[data-gallery-main]'), product.photo, product.name);
	page.querySelector('[data-gallery-controls]').hidden = product.photo !== 'classic';
}
