import { formatPrice, getOrders, saveOrders } from './demo-data.js';

const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });

export function initAdminOrders() {
	const page = document.querySelector('[data-admin-orders]');
	if (!page) return;

	const filter = page.querySelector('[data-order-filter]');
	const count = page.querySelector('[data-order-count]');
	const rows = page.querySelector('[data-order-rows]');
	const template = document.querySelector('[data-order-row]');
	const empty = page.querySelector('[data-order-empty]');
	const feedback = page.querySelector('[data-order-feedback]');
	const dialog = page.querySelector('[data-order-dialog]');
	const addressRow = dialog.querySelector('[data-dialog-address-row]');
	const address = addressRow.querySelector('[data-dialog-address]');
	const form = dialog.querySelector('[data-order-update]');
	const status = form.elements.status;
	const labels = Object.fromEntries(Array.from(status.options, option => [option.value, option.label]));
	let activeId;

	function render(focusId) {
		const orders = getOrders().filter(order => !filter.value || order.status === filter.value);
		rows.replaceChildren(...orders.map(order => {
			const fragment = template.content.cloneNode(true);
			fragment.querySelector('[data-order-id]').textContent = order.id;
			fragment.querySelector('[data-order-buyer]').textContent = order.buyer;
			fragment.querySelector('[data-order-date]').textContent = dateFormat.format(new Date(order.date));
			fragment.querySelector('[data-order-total]').textContent = formatPrice(order.total);
			fragment.querySelector('[data-order-status]').textContent = labels[order.status];
			const button = fragment.querySelector('[data-order-open]');
			button.dataset.orderOpen = order.id;
			button.setAttribute('aria-label', 'Открыть заказ ' + order.id);
			return fragment;
		}));
		count.textContent = 'Заказов: ' + orders.length;
		empty.hidden = orders.length > 0;

		if (focusId) {
			const trigger = Array.from(rows.querySelectorAll('[data-order-open]')).find(button => button.dataset.orderOpen === focusId);
			(trigger ?? filter).focus();
		}
	}

	filter.addEventListener('change', () => {
		feedback.hidden = true;
		render();
	});
	rows.addEventListener('click', event => {
		const button = event.target.closest('[data-order-open]');
		if (!button) return;
		const order = getOrders().find(item => item.id === button.dataset.orderOpen);
		if (!order) return;
		activeId = order.id;
		dialog.querySelector('[data-dialog-title]').textContent = 'Заказ ' + order.id;
		dialog.querySelector('[data-dialog-buyer]').textContent = order.buyer;
		dialog.querySelector('[data-dialog-delivery]').textContent = order.delivery;
		addressRow.hidden = order.delivery !== 'Курьер';
		address.textContent = addressRow.hidden ? '' : order.deliveryAddress || 'Адрес не сохранён';
		dialog.querySelector('[data-dialog-payment]').textContent = order.payment;
		dialog.querySelector('[data-dialog-total]').textContent = formatPrice(order.total);
		dialog.querySelector('[data-dialog-items]').replaceChildren(...order.items.map(item => {
			const line = document.createElement('li');
			line.textContent = item;
			return line;
		}));
		status.value = order.status;
		dialog.showModal();
	});

	form.addEventListener('submit', event => {
		event.preventDefault();
		saveOrders(getOrders().map(order => order.id === activeId ? { ...order, status: status.value } : order));
		dialog.close();
		render(activeId);
		feedback.hidden = false;
	});
	render();
}
