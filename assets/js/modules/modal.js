export function initModal() {
	for (const button of document.querySelectorAll('[data-modal-open]')) {
		const dialog = document.getElementById(button.dataset.modalOpen);
		if (!(dialog instanceof HTMLDialogElement)) continue;

		button.addEventListener('click', () => dialog.showModal());
		dialog.addEventListener('close', () => button.focus());
		dialog.querySelector('[data-modal-close]')?.addEventListener('click', () => dialog.close());
	}
}
