export function initAdminLogin() {
	const form = document.querySelector('[data-demo-login]');
	if (!form) return;

	const email = form.elements.email;
	const password = form.elements.password;
	const error = form.querySelector('[data-login-error]');

	form.addEventListener('input', () => {
		error.hidden = true;
		password.removeAttribute('aria-invalid');
	});

	form.addEventListener('submit', event => {
		event.preventDefault();
		if (email.value.trim().toLowerCase() === 'demo@tempo.example' && password.value === 'tempo-demo') {
			location.href = 'products.html';
			return;
		}
		error.textContent = 'Проверьте демонстрационный адрес и пароль, указанные над формой.';
		error.hidden = false;
		password.setAttribute('aria-invalid', 'true');
		password.focus();
	});
}
