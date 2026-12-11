export function initShopPreview() {
	for (const preview of document.querySelectorAll('[data-shop-preview]')) {
		const variant = preview.querySelector('[data-preview-variant]');
		const state = preview.querySelector('[data-preview-state]');
		const message = preview.querySelector('[data-preview-message]');
		const body = preview.querySelector('[data-preview-body]');

		function update() {
			preview.dataset.variant = variant?.value ?? '';
			preview.dataset.state = state?.value ?? '';
			const selected = state?.selectedOptions[0]?.textContent;
			message.textContent = selected ?? '';
			message.hidden = !selected;
			const pending = ['loading', 'adding', 'submitting', 'recalculating'].includes(state?.value);
			body.setAttribute('aria-busy', String(pending));
			body.inert = pending || ['empty', 'no_matches', 'image_unavailable'].includes(state?.value);

			const unavailable = ['out_of_stock', 'unavailable'].includes(state?.value);
			for (const item of body.querySelectorAll('[data-preview-availability]')) {
				item.textContent = unavailable ? 'Нет в наличии' : 'В наличии';
			}
			for (const button of body.querySelectorAll('[data-preview-action="added"]')) {
				button.disabled = unavailable || pending || ['added', 'added_to_cart'].includes(state?.value);
				button.textContent = ['added', 'added_to_cart'].includes(state?.value) ? 'В корзине' : 'В корзину';
			}
			for (const item of body.querySelectorAll('details')) {
				if (state?.value === 'expanded') item.open = item === body.querySelector('details');
				if (state?.value === 'collapsed') item.open = false;
			}
			const menu = body.querySelector('[data-preview-menu]');
			if (menu) menu.open = state?.value === 'menu_open';
		}

		variant?.addEventListener('change', update);
		state?.addEventListener('change', update);
		preview.addEventListener('click', event => {
			const action = event.target.closest('[data-preview-action]');
			if (!action) return;

			const actionState = action.dataset.previewAction;
			const option = [...(state?.options ?? [])].find(item => item.value === actionState
				|| (actionState === 'added' && item.value === 'added_to_cart'));
			if (option) {
				state.value = option.value;
				update();
			} else {
				message.hidden = false;
				message.textContent = action.dataset.previewAction === 'added' ? 'Добавлено в корзину' : 'Выбор сохранён';
			}
		});
		preview.dataset.variant = variant?.value ?? '';
	}

	const gallery = document.querySelector('[data-preview-gallery]');
	if (!gallery) return;

	const frames = [...gallery.querySelectorAll('[data-preview-frame]')];
	const photo = gallery.querySelector('.shop-preview__photo');
	const output = gallery.querySelector('output');
	let current = 0;

	function setFrame(index) {
		current = (index + frames.length) % frames.length;
		photo.src = frames[current].querySelector('img').src;
		photo.classList.toggle('shop-preview__photo--detail', current > 0);
		photo.alt = current > 0 ? 'Циферблат часов крупным планом' : 'Часы целиком';
		output.value = `${current + 1} / ${frames.length}`;
		frames.forEach((frame, i) => frame.setAttribute('aria-pressed', String(i === current)));
	}

	frames.forEach((frame, i) => frame.addEventListener('click', () => setFrame(i)));
	for (const step of gallery.querySelectorAll('[data-preview-gallery-step]')) {
		step.addEventListener('click', () => setFrame(current + Number(step.dataset.previewGalleryStep)));
	}
}
