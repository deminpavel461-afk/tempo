export function initDsDemo() {
	const gallery = document.querySelector('.ds-layout');
	if (!gallery) return;

	for (const region of gallery.querySelectorAll('[data-ds-pagination]')) {
		let page = 1;
		const output = region.querySelector('output');
		region.addEventListener('click', event => {
			const button = event.target.closest('[data-ds-page]');
			if (!button) return;

			const action = button.dataset.dsPage;
			const target = action === 'prev' ? page - 1 : ['next', 'more'].includes(action) ? page + 1 : Number(action);
			page = Math.max(1, Math.min(3, target));
			output.value = action === 'more' ? `Показано ${page * 12} из 36 товаров` : `Страница ${page} из 3`;
			for (const item of region.querySelectorAll('[data-ds-page]')) {
				if (Number(item.dataset.dsPage) === page) item.setAttribute('aria-current', 'page');
				else item.removeAttribute('aria-current');
				item.disabled = (item.dataset.dsPage === 'prev' && page === 1)
					|| (['next', 'more'].includes(item.dataset.dsPage) && page === 3);
			}
		});
	}

	const timers = new WeakMap();
	gallery.addEventListener('click', event => {
		const dismiss = event.target.closest('[data-ds-dismiss]');
		if (dismiss) dismiss.closest('[data-ds-dismissible]').hidden = true;

		const trigger = event.target.closest('[data-ds-toast]');
		if (!trigger) return;

		const toast = document.getElementById(trigger.dataset.dsToast);
		clearTimeout(timers.get(toast));
		toast.hidden = false;
		timers.set(toast, setTimeout(() => { toast.hidden = true; }, 4000));
	});

	for (const form of gallery.querySelectorAll('[data-ds-form]')) {
		form.addEventListener('submit', event => {
			event.preventDefault();
			form.querySelector('output').value = 'Данные проверены в демонстрационной форме.';
		});
		form.addEventListener('reset', () => { form.querySelector('output').value = ''; });
	}

	const min = gallery.querySelector('[data-range-min]');
	const max = gallery.querySelector('[data-range-max]');
	if (min && max) {
		min.addEventListener('input', () => { if (+min.value > +max.value) max.value = min.value; });
		max.addEventListener('input', () => { if (+max.value < +min.value) min.value = max.value; });
	}
}
