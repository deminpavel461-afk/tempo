/*
Точка входа. Здесь только импорты модулей и их вызов.
Никакой логики в этом файле быть не должно.

Каждый модуль:
— лежит отдельным файлом в modules/;
— экспортирует одну init-функцию;
— сам проверяет, есть ли его элементы на странице, и молча выходит, если нет.
*/

import { initThemeToggle } from './modules/theme-toggle.js';
import { initConfirmSubmit } from './modules/confirm-submit.js';
import { initPasswordToggle } from './modules/password-toggle.js';
import { initCopyLink } from './modules/copy-link.js';
import { initSmtpForm } from './modules/smtp-form.js';
import { initNavCurrent } from './modules/nav-current.js';
import { initModal } from './modules/modal.js';
import { initTabs } from './modules/tabs.js';
import { initAccordion } from './modules/accordion.js';
import { initDsSidebar } from './modules/ds-sidebar.js';
import { initDsTheme } from './modules/ds-theme.js';
import { initDsDemo } from './modules/ds-demo.js';
import { initShopPreview } from './modules/shop-preview.js';

initThemeToggle();
initConfirmSubmit();
initPasswordToggle();
initCopyLink();
initSmtpForm();
initNavCurrent();

document.addEventListener('DOMContentLoaded', () => {
	initModal();
	initTabs();
	initAccordion();
	initDsSidebar();
	initDsTheme();
	initDsDemo();
	initShopPreview();
});
