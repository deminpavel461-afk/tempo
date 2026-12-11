export function initDsSidebar() {
	const sidebar = document.querySelector('[data-ds-sidebar]');
	if (!sidebar) return;

	const toggle = sidebar.querySelector('[data-ds-toggle]');
	const links = [...sidebar.querySelectorAll('[data-ds-anchor]')];
	const headings = links.map(link => document.getElementById(link.hash.slice(1)));
	const mobile = matchMedia('(width < 900px)');

	function highlight(link) {
		for (const item of links) {
			item.classList.toggle('ds-sidebar__link--active', item === link);
			if (item === link) item.setAttribute('aria-current', 'true');
			else item.removeAttribute('aria-current');
		}
	}

	sidebar.classList.add('ds-sidebar--collapsible');
	toggle.addEventListener('click', () => {
		toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
	});
	sidebar.addEventListener('keydown', event => {
		if (event.key !== 'Escape' || !mobile.matches || toggle.getAttribute('aria-expanded') !== 'true') return;
		toggle.setAttribute('aria-expanded', 'false');
		toggle.focus();
	});
	for (const link of links) {
		link.addEventListener('click', () => {
			toggle.setAttribute('aria-expanded', 'false');
			highlight(link);
			if (mobile.matches) {
				const heading = document.getElementById(link.hash.slice(1));
				heading.tabIndex = -1;
				heading.focus({ preventScroll: true });
			}
		});
	}

	const observer = new IntersectionObserver(() => {
		const top = mobile.matches ? toggle.getBoundingClientRect().bottom + 24 : 24;
		const visible = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= top);
		highlight(links[Math.max(0, visible)]);
	}, { rootMargin: '-76px 0px -40% 0px' });

	for (const heading of headings) observer.observe(heading);
	highlight(links.find(link => link.hash === location.hash) ?? links[0]);
}
