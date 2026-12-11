import { formatPrice, getCart, getProducts, productUrl, saveCart, setProductImage } from './demo-data.js';
import { notify } from './notify.js';
import { flyToCart } from './cart-flight.js';

export function cartLines() {
	const cart = getCart();
	return getProducts().flatMap(product => {
		const quantity = Math.min(product.stock, cart[product.id] ?? 0);
		return quantity > 0 ? [{ product, quantity }] : [];
	});
}

export function updateCartCount() {
	const count = cartLines().reduce((total, line) => total + line.quantity, 0);
	for (const label of document.querySelectorAll('[data-cart-count]')) {
		label.textContent = count;
		label.closest('[data-cart-link]').setAttribute('aria-label', 'Корзина, товаров: ' + count);
	}
}

function setQuantity(id, quantity) {
	const cart = getCart();
	if (quantity > 0) cart[id] = quantity;
	else delete cart[id];
	saveCart(cart);
	updateCartCount();
}

export function initCart() {
	const page = document.querySelector('[data-cart]');
	if (!document.querySelector('[data-cart-count]') && !page) return;
	updateCartCount();

	document.addEventListener('click', event => {
		const add = event.target.closest('[data-cart-add]');
		if (!add || add.disabled) return;
		const id = add.dataset.cartAdd;
		const product = getProducts().find(item => item.id === id);
		if (!product) return;

		const quantity = getCart()[id] ?? 0;
		if (quantity >= product.stock) {
			notify('В корзине уже всё доступное количество');
			return;
		}
		setQuantity(id, quantity + 1);
		flyToCart(add);
		notify('«' + product.name + '» добавлен в корзину.');
	});

	if (!page) return;

	const content = page.querySelector('[data-cart-content]');
	const empty = page.querySelector('[data-cart-empty]');
	const list = page.querySelector('[data-cart-lines]');
	const template = document.querySelector('[data-cart-line]');

	function render() {
		const lines = cartLines();
		content.hidden = lines.length === 0;
		empty.hidden = lines.length > 0;
		list.replaceChildren(...lines.map(({ product, quantity }) => {
			const fragment = template.content.cloneNode(true);
			const item = fragment.firstElementChild;
			const link = item.querySelector('[data-line-name]');
			const image = item.querySelector('[data-line-image-link]');
			item.dataset.line = product.id;
			link.href = productUrl(product.id);
			link.textContent = product.name;
			image.href = link.href;
			image.setAttribute('aria-label', product.name);
			setProductImage(image.querySelector('img'), product.photo);
			item.querySelector('[data-line-unit]').textContent = formatPrice(product.price) + ' за штуку';
			item.querySelector('[data-line-quantity]').textContent = quantity;
			item.querySelector('[data-line-total]').textContent = formatPrice(product.price * quantity);
			item.querySelector('[data-line-step="-1"]').setAttribute('aria-disabled', String(quantity === 1));
			item.querySelector('[data-line-step="1"]').setAttribute('aria-disabled', String(quantity >= product.stock));
			return fragment;
		}));
	}

	list.addEventListener('click', event => {
		const button = event.target.closest('[data-line-remove], [data-line-step]');
		if (!button || button.getAttribute('aria-disabled') === 'true') return;
		const row = button.closest('[data-line]');
		const rows = Array.from(list.children);
		const index = rows.indexOf(row);
		const id = row.dataset.line;
		const remove = button.hasAttribute('data-line-remove');
		const quantity = Number(row.querySelector('[data-line-quantity]').textContent);
		setQuantity(id, remove ? 0 : quantity + Number(button.dataset.lineStep));
		render();

		const nextRow = list.children[Math.min(index, list.children.length - 1)];
		const nextSelector = remove ? '[data-line-remove]' : '[data-line-step="' + button.dataset.lineStep + '"]';
		(nextRow?.querySelector(nextSelector) ?? empty.querySelector('a')).focus();
		document.dispatchEvent(new Event('tempo:cart'));
	});

	document.addEventListener('tempo:order', () => {
		content.hidden = true;
		empty.hidden = true;
		updateCartCount();
	});
	render();
}
