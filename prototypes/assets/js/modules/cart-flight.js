export function flyToCart(button) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const card = button.closest('[data-cart-flight-source]');
	const source = card?.querySelector('[data-gallery-main]') ?? card;
	const target = document.querySelector('[data-cart-link] svg');
	if (!source || !target || !source.animate) return;

	const start = source.getBoundingClientRect();
	const end = target.getBoundingClientRect();
	if (!start.width || !end.width) return;

	const copy = source.cloneNode(true);
	copy.classList.add('cart-flight');
	copy.setAttribute('aria-hidden', 'true');
	copy.inert = true;
	for (const element of [copy, ...copy.querySelectorAll('*')]) {
		for (const attribute of element.getAttributeNames()) {
			if (attribute === 'id' || attribute.startsWith('data-')) element.removeAttribute(attribute);
		}
	}
	document.body.append(copy);

	const size = { width: start.width + 'px', height: start.height + 'px' };
	const scale = Math.min(end.width / start.width, end.height / start.height);
	const transform = (x, y, zoom) => 'translate(' + x + 'px, ' + y + 'px) scale(' + zoom + ')';
	const endX = end.left + (end.width - start.width * scale) / 2;
	const endY = end.top + (end.height - start.height * scale) / 2;
	const glideX = start.left + (endX - start.left) * 0.5;
	const glideY = start.top + (endY - start.top) * 0.55 - 24;

	const flight = copy.animate([
		{ ...size, transform: transform(start.left, start.top, 1), opacity: 1 },
		{ ...size, transform: transform(start.left, start.top - 12, 1.02), opacity: 1, offset: 0.16 },
		{ ...size, transform: transform(glideX, glideY, 0.48), opacity: 0.95, offset: 0.57 },
		{ ...size, transform: transform(endX, endY, scale), opacity: 0.2 },
	], { duration: 660, easing: 'cubic-bezier(0.3, 0, 0.3, 1)', fill: 'both' });

	source.animate([{ opacity: 1 }, { opacity: 0.45, offset: 0.22 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
	flight.onfinish = flight.oncancel = () => copy.remove();
}
