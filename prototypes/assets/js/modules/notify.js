let hideTimer;
let notice;

export function initNotify() {
	if (!document.querySelector('.store-page')) return;
	notice = document.createElement('div');
	notice.setAttribute('role', 'status');
	notice.setAttribute('aria-atomic', 'true');
	notice.className = 'sr-only';
	document.body.append(notice);
}

export function notify(message) {
	if (!notice) return;
	clearTimeout(hideTimer);
	notice.className = 'store-notice';
	notice.textContent = message;
	hideTimer = setTimeout(() => {
		notice.className = 'sr-only';
		notice.textContent = '';
	}, 3500);
}
