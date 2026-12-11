import { cartLines } from './cart.js';
import { formatPrice, getOrders, placeOrder } from './demo-data.js';

const FREE_DELIVERY = 15000;
const COURIER_PRICE = 450;

export function initCheckout() {
	const form = document.querySelector('[data-checkout]');
	if (!form) return;

	const page = form.closest('[data-cart]');
	const address = form.querySelector('[data-courier-address]');
	const addressInput = address.querySelector('input');
	const pickup = form.querySelector('[data-pickup-address]');
	const summary = {
		subtotal: page.querySelector('[data-cart-subtotal]'),
		delivery: page.querySelector('[data-cart-delivery]'),
		total: page.querySelector('[data-cart-total]'),
		shipping: page.querySelector('[data-shipping-note]'),
	};

	function totals() {
		const lines = cartLines();
		const subtotal = lines.reduce((total, { product, quantity }) => total + product.price * quantity, 0);
		const courier = form.elements.delivery.value === 'courier';
		const shipping = courier && subtotal > 0 && subtotal < FREE_DELIVERY ? COURIER_PRICE : 0;
		return { lines, subtotal, courier, shipping, total: subtotal + shipping };
	}

	function render() {
		const { subtotal, courier, shipping, total } = totals();
		address.hidden = !courier;
		addressInput.disabled = !courier;
		pickup.hidden = courier;
		summary.subtotal.textContent = formatPrice(subtotal);
		summary.delivery.textContent = shipping ? formatPrice(shipping) : 'Бесплатно';
		summary.total.textContent = formatPrice(total);
		summary.shipping.textContent = courier && subtotal < FREE_DELIVERY
			? 'До бесплатной курьерской доставки осталось ' + formatPrice(FREE_DELIVERY - subtotal) + '.'
			: courier ? 'Бесплатная курьерская доставка для этого заказа.' : 'Самовывоз из магазина бесплатный.';
	}

	form.addEventListener('change', event => {
		if (event.target.name === 'delivery') render();
	});
	addressInput.addEventListener('input', () => addressInput.setCustomValidity(''));
	document.addEventListener('tempo:cart', render);

	form.addEventListener('submit', event => {
		event.preventDefault();
		const { lines, courier, total } = totals();
		if (!lines.length) return;

		const deliveryAddress = courier ? addressInput.value.trim() : '';
		if (courier && !deliveryAddress) {
			addressInput.setCustomValidity('Укажите адрес доставки.');
			addressInput.reportValidity();
			return;
		}

		const number = Math.max(1042, ...getOrders().map(order => Number(order.id.split('-')[1]))) + 1;
		const id = 'TP-' + number;
		placeOrder({
			id,
			date: new Date().toISOString(),
			buyer: form.elements.buyer.value.trim() || 'Покупатель',
			status: 'new',
			delivery: courier ? 'Курьер' : 'Самовывоз',
			...(courier ? { deliveryAddress } : {}),
			payment: form.elements.payment.value === 'card' ? 'Картой при получении' : 'Наличными при получении',
			total,
			items: lines.map(({ product, quantity }) => product.name + ' × ' + quantity),
		});

		form.reset();
		document.dispatchEvent(new Event('tempo:order'));
		const confirmation = page.querySelector('[data-order-confirmed]');
		confirmation.querySelector('[data-confirmation-copy]').textContent = 'Заказ ' + id + ' на ' + formatPrice(total) + ' появился в разделе «Заказы» демоадминки.';
		confirmation.hidden = false;
		confirmation.querySelector('h2').focus();
	});

	render();
}
