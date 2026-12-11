import { setProductImage } from './demo-data.js';

export function initGallery() {
	const gallery = document.querySelector('[data-product-gallery]');
	if (!gallery) return;
	const controls = gallery.querySelector('[data-gallery-controls]');
	if (controls.hidden) return;

	const main = gallery.querySelector('[data-gallery-main]');
	const frames = Array.from(gallery.querySelectorAll('[data-gallery-frame]'));
	const position = gallery.querySelector('[data-gallery-position]');
	const name = main.alt;
	let active = 0;

	gallery.addEventListener('click', event => {
		const trigger = event.target.closest('[data-gallery-frame], [data-gallery-step]');
		if (!trigger) return;
		active = trigger.dataset.galleryFrame === undefined
			? (active + Number(trigger.dataset.galleryStep) + frames.length) % frames.length
			: Number(trigger.dataset.galleryFrame);

		setProductImage(main, active === 0 ? 'classic' : 'detail', name + (active === 0 ? ', общий вид' : ', циферблат крупным планом'));
		frames.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));
		position.textContent = (active + 1) + ' из ' + frames.length;
	});
}
