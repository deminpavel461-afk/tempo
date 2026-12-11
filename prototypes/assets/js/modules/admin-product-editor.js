import { getProducts, saveProducts } from './demo-data.js';
import { initProductPhoto } from './admin-product-photo.js';

export function initAdminProductEditor() {
	const form = document.querySelector('[data-product-editor]');
	if (!form) return;

	const params = new URLSearchParams(location.search);
	const adding = params.get('mode') === 'new';
	const id = params.get('id') ?? 'classic';
	const existing = adding ? null : getProducts().find(product => product.id === id);
	const title = document.querySelector('[data-edit-title]');
	const error = form.querySelector('[data-editor-error]');

	if (!adding && !existing) {
		title.textContent = 'Товар не найден';
		form.hidden = true;
		return;
	}

	title.textContent = adding ? 'Добавить товар' : 'Редактировать товар';
	if (existing) {
		for (const field of form.elements) {
			if (field.name && field.name !== 'photo' && Object.hasOwn(existing, field.name)) field.value = existing[field.name];
		}
	}
	const getPhoto = initProductPhoto(form, existing?.photo ?? form.elements.photo.value);

	form.addEventListener('input', () => {
		error.hidden = true;
		form.elements.sku.removeAttribute('aria-invalid');
	});
	form.addEventListener('submit', event => {
		event.preventDefault();
		const values = Object.fromEntries(new FormData(form));
		for (const key of ['name', 'sku', 'description', 'material', 'water']) values[key] = values[key].trim();
		const missing = ['name', 'sku', 'material', 'description'].find(key => !values[key]);
		if (missing) {
			error.textContent = 'Заполните обязательные поля карточки товара.';
			error.hidden = false;
			form.elements[missing].focus();
			return;
		}

		const current = getProducts();
		if (current.some(product => product.id !== existing?.id && product.sku.toUpperCase() === values.sku.toUpperCase())) {
			error.textContent = 'Этот артикул уже используется. Укажите другой артикул.';
			error.hidden = false;
			form.elements.sku.setAttribute('aria-invalid', 'true');
			form.elements.sku.focus();
			return;
		}

		const product = {
			...(existing ?? { id: crypto.randomUUID(), rating: 0, bestseller: false }),
			...values,
			photo: getPhoto(),
			price: Number(values.price),
			stock: Number(values.stock),
			size: Number(values.size),
		};
		const saved = saveProducts(adding ? [...current, product] : current.map(item => item.id === id ? product : item));
		if (!saved) {
			error.textContent = 'Не удалось сохранить товар в браузере. Проверьте доступ к локальному хранилищу или выберите изображение меньшего размера.';
			error.hidden = false;
			return;
		}
		location.href = 'products.html?saved=1';
	});
}
