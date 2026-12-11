export const categories = {
	mens: 'Мужские часы',
	womens: 'Женские часы',
	sport: 'Спортивные часы',
	luxury: 'Люксовые часы',
	smart: 'Умные часы',
	accessories: 'Аксессуары',
};

export const collections = {
	city: 'Городская',
	petite: 'Petite',
	expedition: 'Expedition',
	ocean: 'Ocean',
	portugieser: 'Portugieser',
	active: 'Active',
	workshop: 'Workshop',
};

export const mechanisms = {
	mechanical: 'Механический',
	quartz: 'Кварцевый',
	digital: 'Электронный',
};

export const FEATURED_PRODUCT_ID = 'iwc-portugieser';
const featuredProduct = {
	id: FEATURED_PRODUCT_ID, sku: 'IW503202', name: 'IWC Portugieser Perpetual Calendar', brand: 'IWC',
	category: 'luxury', collection: 'portugieser', mechanism: 'mechanical', size: 44.2,
	material: 'Розовое золото 18 карат, тёмно-коричневый кожаный ремешок', water: '3 бар',
	price: 2490000, stock: 1, photo: 'iwc-portugieser', rating: 0, bestseller: false,
	description: 'Механические часы с автоподзаводом, вечным календарём и индикатором фаз Луны. Тёмный циферблат в корпусе из розового золота сочетается с коричневым кожаным ремешком.',
};

const products = [
	{
		id: 'classic', sku: 'TM-CL39', name: 'TEMPO Classic 39', brand: 'TEMPO',
		category: 'mens', collection: 'city', mechanism: 'mechanical', size: 39,
		material: 'Нержавеющая сталь', water: '5 ATM', price: 21900, stock: 8,
		photo: 'classic', rating: 4.8, bestseller: true,
		description: 'Стальные часы с графитовым циферблатом. Корпус 39 мм удобно помещается под манжетой рубашки.',
	},
	{
		id: 'atelier', sku: 'AT-PT30', name: 'Atelier Petite 30', brand: 'Atelier',
		category: 'womens', collection: 'petite', mechanism: 'quartz', size: 30,
		material: 'Сталь, кожаный ремешок', water: '3 ATM', price: 17500, stock: 5,
		photo: 'atelier', rating: 4.7, bestseller: true,
		description: 'Кварцевые часы с кремовым циферблатом и тонким ремешком из коричневой кожи.',
	},
	{
		id: 'field', sku: 'NL-FD40', name: 'Northline Field 40', brand: 'Northline',
		category: 'sport', collection: 'expedition', mechanism: 'quartz', size: 40,
		material: 'Сталь, текстильный ремешок', water: '10 ATM', price: 24900, stock: 7,
		photo: 'field', rating: 4.9, bestseller: true,
		description: 'Часы с матовым корпусом и контрастными метками для прогулок и поездок.',
	},
	{
		id: 'marine', sku: 'MD-DV42', name: 'Meridian Diver 42', brand: 'Meridian',
		category: 'luxury', collection: 'ocean', mechanism: 'mechanical', size: 42,
		material: 'Сталь, сапфировое стекло', water: '20 ATM', price: 54900, stock: 3,
		photo: 'marine', rating: 4.9, bestseller: true,
		description: 'Механические часы с автоподзаводом, синим циферблатом и вращающимся безелем.',
	},
	{
		id: 'pulse', sku: 'PL-ONE', name: 'Pulse One', brand: 'Pulse',
		category: 'smart', collection: 'active', mechanism: 'digital', size: 42,
		material: 'Алюминий, силиконовый ремешок', water: '5 ATM', price: 19900, stock: 0,
		photo: 'pulse', rating: 4.6, bestseller: false,
		description: 'Умные часы с уведомлениями, отслеживанием тренировок и сменными циферблатами.',
	},
	{
		id: 'strap', sku: 'TM-WS20', name: 'TEMPO Workshop 20', brand: 'TEMPO',
		category: 'accessories', collection: 'workshop', mechanism: '', size: 20,
		material: 'Натуральная кожа', water: '', price: 3900, stock: 12,
		photo: 'strap', rating: 4.7, bestseller: false,
		description: 'Коричневый кожаный ремешок для часов с шириной между ушками 20 мм.',
	},
	featuredProduct,
];

const orders = [
	{ id: 'TP-1042', date: '2026-12-07T12:00:00', buyer: 'Анна Волкова', status: 'new', delivery: 'Курьер', payment: 'Картой при получении', total: 21900, items: ['TEMPO Classic 39 × 1'] },
	{ id: 'TP-1041', date: '2026-12-06T12:00:00', buyer: 'Илья Орлов', status: 'processing', delivery: 'Самовывоз', payment: 'Наличными при получении', total: 24900, items: ['Northline Field 40 × 1'] },
	{ id: 'TP-1040', date: '2026-12-04T12:00:00', buyer: 'Мария Соколова', status: 'shipped', delivery: 'Курьер', payment: 'Картой при получении', total: 21400, items: ['Atelier Petite 30 × 1', 'TEMPO Workshop 20 × 1'] },
];

const storageKey = 'tempo-prototype-v1';
let fallback;

function read() {
	try {
		const saved = localStorage.getItem(storageKey);
		if (saved) {
			const state = JSON.parse(saved);
			if (Array.isArray(state.products) && !state.products.some(product => product.id === FEATURED_PRODUCT_ID)) {
				state.products.push(featuredProduct);
			}
			return state;
		}
		return fallback ?? { products, orders, cart: {}, favorites: [] };
	} catch {
		return fallback ?? { products, orders, cart: {}, favorites: [] };
	}
}

function write(state) {
	fallback = state;
	try {
		localStorage.setItem(storageKey, JSON.stringify(state));
		return true;
	} catch (error) {
		console.warn('Локальное хранилище демо недоступно.', error);
		return false;
	}
}

export function getProducts() { return read().products; }
export function getOrders() { return read().orders; }
export function getCart() { return read().cart; }
export function getFavorites() { return read().favorites; }

export function saveProducts(nextProducts) {
	return write({ ...read(), products: nextProducts });
}

export function saveOrders(nextOrders) {
	write({ ...read(), orders: nextOrders });
}

export function saveCart(cart) {
	write({ ...read(), cart });
}

export function saveFavorites(favorites) {
	write({ ...read(), favorites });
}

export function placeOrder(order) {
	const state = read();
	write({ ...state, orders: [order, ...state.orders], cart: {} });
}

const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const ratings = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 });

export function formatPrice(price) { return rubles.format(price); }
export function formatRating(rating) { return rating ? ratings.format(rating) : '—'; }

export function productImage(photo, admin = false) {
	if (typeof photo === 'object' && photo?.src) return photo;

	const root = admin ? '../' : '';
	if (photo === 'iwc-portugieser') {
		return { src: root + 'assets/img/tempo-luxury-hero.png', width: 2172, height: 724 };
	}
	if (photo === 'classic' || photo === 'detail') {
		const name = photo === 'classic' ? 'tempo-watch' : 'tempo-watch-detail';
		return { src: root + '../assets/img/' + name + '.jpg', width: 768, height: 512 };
	}
	return { src: root + 'assets/img/' + photo + '.svg', width: 480, height: 320 };
}

export function setProductImage(element, photo, alt = '', admin = false) {
	const image = productImage(photo, admin);
	element.alt = alt;
	element.width = image.width;
	element.height = image.height;
	element.src = image.src;
	element.classList.toggle('card__image--featured', photo === 'iwc-portugieser');
	return image;
}

export function productUrl(id) {
	return 'product.html?' + new URLSearchParams({ id });
}
