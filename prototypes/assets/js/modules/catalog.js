import { categories, collections, formatPrice, getFavorites, getProducts, mechanisms } from './demo-data.js';
import { renderProducts } from './product-list.js';

export function initCatalog() {
	const catalog = document.querySelector('[data-catalog]');
	if (!catalog) return;

	const form = catalog.querySelector('[data-catalog-form]');
	const panel = catalog.querySelector('[data-filter-panel]');
	const sort = catalog.querySelector('#catalog-sort');
	const grid = catalog.querySelector('[data-products="catalog"]');
	const count = catalog.querySelector('[data-results-count]');
	const empty = catalog.querySelector('[data-empty-results]');
	const emptyCopy = catalog.querySelector('[data-empty-copy]');
	const applied = catalog.querySelector('[data-applied-filters]');
	const error = catalog.querySelector('[data-filter-error]');
	const title = catalog.querySelector('[data-catalog-title]');
	const categoryLinks = catalog.querySelectorAll('[data-category]');
	const params = new URLSearchParams(location.search);
	const favoritesOnly = params.get('favorites') === '1';
	let category = Object.hasOwn(categories, params.get('category')) ? params.get('category') : '';

	if (favoritesOnly) catalog.querySelector('[data-catalog-intro]').textContent = 'Сохранённые модели и аксессуары.';

	for (const control of form.elements) {
		if (control.name && params.has(control.name)) control.value = params.get(control.name);
	}

	const mobile = matchMedia('(max-width: 768px)');
	const adaptPanel = () => { panel.open = !mobile.matches; };
	adaptPanel();
	mobile.addEventListener('change', adaptPanel);

	function render(updateUrl = false) {
		const values = new FormData(form);
		const query = values.get('q').trim().toLocaleLowerCase('ru');
		const brand = values.get('brand');
		const collection = values.get('collection');
		const mechanism = values.get('mechanism');
		const min = values.get('min');
		const max = values.get('max');

		error.hidden = !min || !max || Number(max) >= Number(min);
		if (!error.hidden) {
			error.textContent = 'Максимальная цена должна быть не меньше минимальной.';
			return;
		}

		const favorites = getFavorites();
		const products = getProducts().filter(product =>
			(!category || product.category === category)
			&& (!favoritesOnly || favorites.includes(product.id))
			&& (!query || [product.name, product.brand, collections[product.collection], product.sku].join(' ').toLocaleLowerCase('ru').includes(query))
			&& (!brand || product.brand === brand)
			&& (!collection || product.collection === collection)
			&& (!mechanism || product.mechanism === mechanism)
			&& (!min || product.price >= Number(min))
			&& (!max || product.price <= Number(max))
		);

		const comparators = {
			'price-asc': (first, second) => first.price - second.price,
			'price-desc': (first, second) => second.price - first.price,
			rating: (first, second) => second.rating - first.rating,
		};
		if (Object.hasOwn(comparators, sort.value)) products.sort(comparators[sort.value]);

		title.textContent = favoritesOnly ? 'Избранное' : categories[category] ?? 'Каталог часов';
		count.textContent = 'Найдено: ' + products.length;
		empty.hidden = products.length > 0;
		emptyCopy.textContent = favoritesOnly ? 'Сохраните понравившиеся модели кнопкой с сердцем в каталоге.' : 'Сбросьте фильтры или измените запрос.';
		const filters = [
			query && 'Поиск «' + values.get('q').trim() + '»',
			brand, collections[collection], mechanisms[mechanism],
			min && 'от ' + formatPrice(Number(min)), max && 'до ' + formatPrice(Number(max)),
		].filter(Boolean);
		applied.hidden = filters.length === 0;
		applied.textContent = filters.join(' · ');
		renderProducts(grid, products);

		const url = new URL(location.href);
		url.search = '';
		if (favoritesOnly) url.searchParams.set('favorites', '1');
		for (const [name, value] of values) {
			if (value && !(name === 'sort' && value === 'featured')) url.searchParams.set(name, value);
		}
		if (category) url.searchParams.set('category', category);
		if (updateUrl) history.replaceState(null, '', url);

		for (const link of categoryLinks) {
			const target = new URL(url);
			target.searchParams.delete('category');
			if (link.dataset.category) target.searchParams.set('category', link.dataset.category);
			link.href = target.pathname + target.search;
			if (link.dataset.category === category) link.setAttribute('aria-current', 'page');
			else link.removeAttribute('aria-current');
		}
	}

	form.addEventListener('submit', event => {
		event.preventDefault();
		render(true);
		if (mobile.matches && error.hidden) panel.open = false;
	});
	sort.addEventListener('change', () => render(true));
	catalog.querySelector('[data-clear-filters]').addEventListener('click', () => {
		for (const control of form.elements) {
			if (control.name) control.value = control === sort ? 'featured' : '';
		}
		render(true);
	});
	for (const link of categoryLinks) {
		link.addEventListener('click', event => {
			if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			event.preventDefault();
			category = link.dataset.category;
			render(true);
		});
	}
	if (favoritesOnly) {
		document.addEventListener('tempo:favorites', () => {
			const index = Array.from(grid.querySelectorAll('[data-favorite]')).indexOf(document.activeElement);
			render();
			if (index < 0) return;
			const buttons = grid.querySelectorAll('[data-favorite]');
			(buttons[Math.min(index, buttons.length - 1)] ?? empty.querySelector('a')).focus();
		});
	}
	render();
}
