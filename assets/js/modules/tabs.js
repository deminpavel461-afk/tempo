export function initTabs() {
	for (const group of document.querySelectorAll('[data-tabs]')) {
		const tabs = [...group.querySelectorAll('[role="tab"]')];

		function select(tab) {
			for (const item of tabs) {
				const selected = item === tab;
				item.setAttribute('aria-selected', String(selected));
				item.tabIndex = selected ? 0 : -1;
				document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
			}
		}

		tabs.forEach((tab, index) => {
			tab.addEventListener('click', () => select(tab));
			tab.addEventListener('keydown', event => {
				const targets = {
					ArrowLeft: (index + tabs.length - 1) % tabs.length,
					ArrowRight: (index + 1) % tabs.length,
					Home: 0,
					End: tabs.length - 1,
				};
				const next = targets[event.key];
				if (next === undefined) return;

				event.preventDefault();
				select(tabs[next]);
				tabs[next].focus();
			});
		});
	}
}
