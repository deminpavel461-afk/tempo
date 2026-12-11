export function initAccordion() {
	for (const accordion of document.querySelectorAll('[data-accordion="single"]')) {
		const items = [...accordion.querySelectorAll('details')];
		for (const item of items) {
			item.addEventListener('toggle', () => {
				if (!item.open) return;
				for (const other of items) {
					if (other !== item) other.open = false;
				}
			});
		}
	}
}
