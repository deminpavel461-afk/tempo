export function initDsTheme() {
	const button = document.querySelector('[data-tempo-theme]');
	if (!button) return;

	function setTheme(isDark) {
		document.documentElement.classList.toggle('dark-mode', isDark);
		button.setAttribute('aria-pressed', String(isDark));
	}

	setTheme(localStorage.getItem('tempo-design-theme') === 'dark');
	button.addEventListener('click', () => {
		const isDark = button.getAttribute('aria-pressed') !== 'true';
		setTheme(isDark);
		localStorage.setItem('tempo-design-theme', isDark ? 'dark' : 'light');
	});
}
