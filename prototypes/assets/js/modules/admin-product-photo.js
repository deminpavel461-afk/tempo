import { setProductImage } from './demo-data.js';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_PIXELS = 25_000_000;
const MAX_SIDE = 1440;

async function preparePhoto(file) {
	if (!ACCEPTED_TYPES.includes(file.type)) throw new Error('Выберите файл JPG, PNG или WebP.');
	if (file.size > MAX_BYTES) throw new Error('Выберите изображение до 10 МБ.');

	const bitmap = await createImageBitmap(file).catch(() => {
		throw new Error('Изображение не открывается. Выберите другой файл.');
	});

	try {
		const { width: sourceWidth, height: sourceHeight } = bitmap;
		if (sourceWidth * sourceHeight > MAX_PIXELS) throw new Error('Площадь изображения превышает 25 Мп. Уменьшите файл и выберите его снова.');

		const scale = Math.min(1, MAX_SIDE / Math.max(sourceWidth, sourceHeight));
		const canvas = document.createElement('canvas');
		canvas.width = Math.max(1, Math.round(sourceWidth * scale));
		canvas.height = Math.max(1, Math.round(sourceHeight * scale));
		canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
		return {
			src: canvas.toDataURL('image/webp', 0.8),
			width: canvas.width,
			height: canvas.height,
			sourceWidth,
			sourceHeight,
		};
	} finally {
		bitmap.close();
	}
}

export function initProductPhoto(form, initialPhoto) {
	const fileInput = form.querySelector('[data-photo-file]');
	const choose = form.querySelector('[data-photo-choose]');
	const preview = form.querySelector('[data-photo-preview]');
	const size = form.querySelector('[data-photo-size]');
	const error = form.querySelector('[data-photo-error]');
	const submit = form.querySelector('[type="submit"]');
	const demo = form.elements.photo;
	let photo = initialPhoto;
	let request = 0;

	function render() {
		demo.value = typeof photo === 'string' ? photo : '';
		const image = setProductImage(preview, photo, 'Предпросмотр изображения товара', true);

		const currentSize = image.width + ' × ' + image.height + ' px';
		const resized = photo.sourceWidth && (photo.sourceWidth !== photo.width || photo.sourceHeight !== photo.height);
		size.textContent = resized
			? 'Исходный размер — ' + photo.sourceWidth + ' × ' + photo.sourceHeight + ' px. При сохранении — ' + currentSize + '.'
			: 'Размер изображения — ' + currentSize + '.';
	}

	choose.addEventListener('click', () => fileInput.click());
	demo.addEventListener('change', () => {
		request += 1;
		submit.disabled = false;
		error.hidden = true;
		photo = demo.value;
		render();
	});

	fileInput.addEventListener('change', async () => {
		const [file] = fileInput.files;
		if (!file) return;

		const current = ++request;
		submit.disabled = true;
		error.hidden = true;
		fileInput.value = '';

		try {
			const prepared = await preparePhoto(file);
			if (current !== request) return;
			photo = prepared;
			render();
		} catch (failure) {
			if (current !== request) return;
			error.textContent = failure.message;
			error.hidden = false;
		} finally {
			if (current === request) submit.disabled = false;
		}
	});

	render();
	return () => photo;
}
