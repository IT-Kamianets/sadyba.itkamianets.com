import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const i18nDir = path.join(root, 'src', 'i18n');

const ua = {
	'Навігація': 'Навігація',
	'Номери': 'Номери',
	'Про нас': 'Про нас',
	'Галерея': 'Галерея',
	'Контакти': 'Контакти',
	'Для гостей': 'Для гостей',
	'Напої': 'Напої',
	'Сніданки': 'Сніданки',
	'Домашні гостинці': 'Домашні гостинці',
	'Кава та чай': 'Кава та чай',
	'Гостьовий будинок біля Кам’янця-Подільського':
		'Гостьовий будинок біля Кам’янця-Подільського',
	'Тихий сімейний відпочинок із теплим подільським настроєм':
		'Тихий сімейний відпочинок із теплим подільським настроєм',
	'Садиба - затишний гостьовий будинок для сімей, пар і мандрівників авто, які досліджують Кам’янець-Подільський, фортецю та маршрути Поділля.':
		'Садиба - затишний гостьовий будинок для сімей, пар і мандрівників авто, які досліджують Кам’янець-Подільський, фортецю та маршрути Поділля.',
	'Переглянути номери': 'Переглянути номери',
	'Зв’язатися щодо бронювання': 'Зв’язатися щодо бронювання',
	'Приватні кімнати': 'Приватні кімнати',
	'Wi-Fi і паркування': 'Wi-Fi і паркування',
	'Спільна кухня та зелена зона': 'Спільна кухня та зелена зона',
	'Кімната Садиби біля Кам’янця-Подільського':
		'Кімната Садиби біля Кам’янця-Подільського',
	'Номери для тихого сімейного відпочинку біля Кам’янця-Подільського':
		'Номери для тихого сімейного відпочинку біля Кам’янця-Подільського',
	'Садиба пропонує приватні кімнати для сімей, пар і мандрівників авто, які шукають спокійне практичне місце для відпочинку на Поділлі.':
		'Садиба пропонує приватні кімнати для сімей, пар і мандрівників авто, які шукають спокійне практичне місце для відпочинку на Поділлі.',
	'Гостям доступні Wi-Fi, паркування, сімейні номери, номери для некурців, спільна кухня та затишна загальна зона.':
		'Гостям доступні Wi-Fi, паркування, сімейні номери, номери для некурців, спільна кухня та затишна загальна зона.',
	'уточнюйте у господарів перед бронюванням':
		'уточнюйте у господарів перед бронюванням',
	'Що доступно гостям': 'Що доступно гостям',
	'Комфортні кімнати': 'Комфортні кімнати',
	'Сніданок для гостей': 'Сніданок для гостей',
	'Спільна кухня': 'Спільна кухня',
	'Сімейні номери': 'Сімейні номери',
	'Wi-Fi in rooms': 'Wi-Fi у номерах',
	'Паркування': 'Паркування',
	'Номери для некурців': 'Номери для некурців',
	'Зелена зона': 'Зелена зона',
	'Лаунж-зона': 'Лаунж-зона',
	'Цілодобова підтримка заїзду': 'Цілодобова підтримка заїзду',
	'Контакти Садиби': 'Контакти Садиби',
	'Planning a trip? We are here to help!':
		'Плануєте подорож? Ми поруч, щоб допомогти!',
	'Write or call us to check availability, accommodation conditions, or extra services. You can also conveniently book through Booking.com using the link above. See you at Sadyba!':
		'Напишіть або зателефонуйте, щоб уточнити наявність номерів, умови проживання чи додаткові послуги. Також можна зручно забронювати через Booking.com за посиланням вище. До зустрічі у Садибі!',
	'Call Sadyba': 'Зателефонувати до Садиби',
	'Open booking link': 'Відкрити посилання для бронювання',
	'Open Sadyba address on Google Maps': 'Відкрити адресу Садиби в Google Maps',
	'Телефон': 'Телефон',
	'Бронювання': 'Бронювання',
	'Розташування': 'Розташування',
	'Інформація для гостей': 'Інформація для гостей',
	'Цілодобова підтримка рецепції/заїзду вказана як доступна.':
		'Цілодобова підтримка рецепції/заїзду вказана як доступна.',
	'Паркування, Wi-Fi, сімейні номери та номери для некурців підтверджені.':
		'Паркування, Wi-Fi, сімейні номери та номери для некурців підтверджені.',
	'Сніданки та гостинці потрібно уточнювати у господарів.':
		'Сніданки та гостинці потрібно уточнювати у господарів.',
	'Про садибу': 'Про садибу',
	'Сімейний гостьовий будинок для спокійної подорожі Поділлям':
		'Сімейний гостьовий будинок для спокійної подорожі Поділлям',
	'Welcome to our cozy corner on Podillia!':
		'Ласкаво просимо до нашого затишного куточка на Поділлі!',
	'Our guesthouse is the perfect place for anyone looking to escape city bustle and enjoy peace. We created every comfort for you: bright private rooms, homey coziness, quiet atmosphere, and modern amenities.':
		'Наша садиба - ідеальне місце для тих, хто хоче втекти від міської метушні та насолодитися спокоєм. Ми створили для вас усе потрібне: світлі приватні кімнати, домашній затишок, тиху атмосферу та сучасні зручності.',
	'Located near the majestic Kamianets-Podilskyi, the guesthouse will be your reliable and comfortable base for unforgettable trips and exploring the picturesque region.':
		'Розташована біля величного Кам’янця-Подільського, садиба стане надійною й комфортною базою для незабутніх подорожей та знайомства з мальовничим краєм.',
	'Спільна зона для гостей у гостьовому будинку Садиба':
		'Спільна зона для гостей у гостьовому будинку Садиба',
	'Затишна приватна кімната': 'Затишна приватна кімната',
	'Світла практична кімната для пари або одного мандрівника. Підійде для спокійної ночівлі після прогулянок Кам\'янцем-Подільським і поїздок до фортеці.':
		'Світла практична кімната для пари або одного мандрівника. Підійде для спокійної ночівлі після прогулянок Кам’янцем-Подільським і поїздок до фортеці.',
	'ціну уточнюйте під час бронювання': 'ціну уточнюйте під час бронювання',
	'Затишна приватна кімната у Садибі': 'Затишна приватна кімната у Садибі',
	'Сімейна кімната': 'Сімейна кімната',
	'Простір для родини або гостей, які подорожують разом. Спокійна атмосфера, доступ до Wi-Fi, паркування та спільних зон для зручного перебування.':
		'Простір для родини або гостей, які подорожують разом. Спокійна атмосфера, доступ до Wi-Fi, паркування та спільних зон для зручного перебування.',
	'Сімейна кімната у гостьовому будинку Садиба':
		'Сімейна кімната у гостьовому будинку Садиба',
	'Кімната для мандрівників авто': 'Кімната для мандрівників авто',
	'Зручний формат для тих, хто приїздить власним транспортом і шукає бюджетне, охайне проживання в районі Кам\'янця-Подільського.':
		'Зручний формат для тих, хто приїздить власним транспортом і шукає бюджетне, охайне проживання в районі Кам’янця-Подільського.',
	'Практична кімната для мандрівників у Садибі':
		'Практична кімната для мандрівників у Садибі',
	'Домашні сирники зі сметаною': 'Домашні сирники зі сметаною',
	'Знайомий український сніданок у простому домашньому стилі.':
		'Знайомий український сніданок у простому домашньому стилі.',
	'Кава зі спіненим молоком для тихого ранку або вечора у лаунж-зоні.':
		'Кава зі спіненим молоком для тихого ранку або вечора у лаунж-зоні.',
	'уточнюйте': 'уточнюйте',
	'сніданок': 'сніданок',
	'гарячий напій': 'гарячий напій',
	'Уточніть ціну': 'Уточніть ціну',
	'Cappuccino': 'Капучино',
};

const en = {
	'Навігація': 'Navigation',
	'Номери': 'Rooms',
	'Про нас': 'About us',
	'Галерея': 'Gallery',
	'Контакти': 'Contacts',
	'Для гостей': 'For guests',
	'Напої': 'Drinks',
	'Сніданки': 'Breakfasts',
	'Домашні гостинці': 'Homemade treats',
	'Кава та чай': 'Coffee and tea',
	'Гостьовий будинок біля Кам’янця-Подільського':
		'Guest house near Kamianets-Podilskyi',
	'Тихий сімейний відпочинок із теплим подільським настроєм':
		'A quiet family stay with a warm Podillia feeling',
	'Переглянути номери': 'View rooms',
	'Зв’язатися щодо бронювання': 'Contact for booking',
	'Приватні кімнати': 'Private rooms',
	'Wi-Fi і паркування': 'Wi-Fi and parking',
	'Спільна кухня та зелена зона': 'Shared kitchen and green area',
	'Кімната Садиби біля Кам’янця-Подільського':
		'Sadyba guest room near Kamianets-Podilskyi',
	'Номери для тихого сімейного відпочинку біля Кам’янця-Подільського':
		'Rooms for a quiet family stay near Kamianets-Podilskyi',
	'Що доступно гостям': 'What is available for guests',
	'Комфортні кімнати': 'Comfortable rooms',
	'Сніданок для гостей': 'Breakfast for guests',
	'Спільна кухня': 'Shared kitchen',
	'Сімейні номери': 'Family rooms',
	'Wi-Fi in rooms': 'Wi-Fi in rooms',
	'Паркування': 'Parking',
	'Номери для некурців': 'Non-smoking rooms',
	'Зелена зона': 'Green area',
	'Лаунж-зона': 'Lounge area',
	'Цілодобова підтримка заїзду': '24-hour check-in support',
	'Контакти Садиби': 'Sadyba contacts',
	'Call Sadyba': 'Call Sadyba',
	'Open booking link': 'Open booking link',
	'Open Sadyba address on Google Maps': 'Open Sadyba address on Google Maps',
	'Телефон': 'Phone',
	'Бронювання': 'Booking',
	'Розташування': 'Location',
	'Інформація для гостей': 'Guest information',
	'Про садибу': 'About the guest house',
	'Сімейний гостьовий будинок для спокійної подорожі Поділлям':
		'A family-friendly guest house for calm travel in Podillia',
	'Спільна зона для гостей у гостьовому будинку Садиба':
		'Shared guest area at Sadyba guest house',
	'Затишна приватна кімната': 'Cozy private room',
	'ціну уточнюйте під час бронювання': 'confirm price when booking',
	'Затишна приватна кімната у Садибі': 'Cozy private room at Sadyba',
	'Сімейна кімната': 'Family room',
	'Сімейна кімната у гостьовому будинку Садиба':
		'Family room at Sadyba guest house',
	'Кімната для мандрівників авто': 'Room for car travelers',
	'Практична кімната для мандрівників у Садибі':
		'Practical room for travelers at Sadyba',
	'Домашні сирники зі сметаною': 'Homemade syrnyky with sour cream',
	'уточнюйте': 'ask host',
	'сніданок': 'breakfast',
	'гарячий напій': 'hot drink',
	'Уточніть ціну': 'Ask for price',
	'Cappuccino': 'Cappuccino',
	'Planning a trip? We are here to help!':
		'Planning a trip? We are here to help!',
	'Write or call us to check availability, accommodation conditions, or extra services. You can also conveniently book through Booking.com using the link above. See you at Sadyba!':
		'Write or call us to check availability, accommodation conditions, or extra services. You can also conveniently book through Booking.com using the link above. See you at Sadyba!',
	'Welcome to our cozy corner on Podillia!':
		'Welcome to our cozy corner on Podillia!',
	'Our guesthouse is the perfect place for anyone looking to escape city bustle and enjoy peace. We created every comfort for you: bright private rooms, homey coziness, quiet atmosphere, and modern amenities.':
		'Our guesthouse is the perfect place for anyone looking to escape city bustle and enjoy peace. We created every comfort for you: bright private rooms, homey coziness, quiet atmosphere, and modern amenities.',
	'Located near the majestic Kamianets-Podilskyi, the guesthouse will be your reliable and comfortable base for unforgettable trips and exploring the picturesque region.':
		'Located near majestic Kamianets-Podilskyi, the guesthouse will be your reliable and comfortable base for unforgettable trips and exploring the picturesque region.',
};

const localized = {
	de: {
		'Навігація': 'Navigation',
		'Номери': 'Zimmer',
		'Про нас': 'Über uns',
		'Галерея': 'Galerie',
		'Контакти': 'Kontakte',
		'Переглянути номери': 'Zimmer ansehen',
		'Зв’язатися щодо бронювання': 'Zur Buchung kontaktieren',
		'Контакти Садиби': 'Kontakte von Sadyba',
		'Planning a trip? We are here to help!': 'Planen Sie eine Reise? Wir helfen gern!',
		'Про садибу': 'Über das Gästehaus',
	},
	fr: {
		'Навігація': 'Navigation',
		'Номери': 'Chambres',
		'Про нас': 'À propos',
		'Галерея': 'Galerie',
		'Контакти': 'Contacts',
		'Переглянути номери': 'Voir les chambres',
		'Зв’язатися щодо бронювання': 'Contacter pour réserver',
		'Контакти Садиби': 'Contacts de Sadyba',
		'Planning a trip? We are here to help!':
			'Vous préparez un voyage ? Nous sommes là pour vous aider !',
		'Про садибу': 'À propos de la maison d’hôtes',
	},
	pl: {
		'Навігація': 'Nawigacja',
		'Номери': 'Pokoje',
		'Про нас': 'O nas',
		'Галерея': 'Galeria',
		'Контакти': 'Kontakt',
		'Переглянути номери': 'Zobacz pokoje',
		'Зв’язатися щодо бронювання': 'Kontakt w sprawie rezerwacji',
		'Контакти Садиби': 'Kontakt do Sadyby',
		'Planning a trip? We are here to help!': 'Planujesz podróż? Chętnie pomożemy!',
		'Про садибу': 'O pensjonacie',
	},
	ro: { 'Номери': 'Camere', 'Про нас': 'Despre noi', 'Контакти': 'Contacte' },
	hu: { 'Номери': 'Szobák', 'Про нас': 'Rólunk', 'Контакти': 'Kapcsolat' },
	el: { 'Номери': 'Δωμάτια', 'Про нас': 'Σχετικά', 'Контакти': 'Επαφές' },
	cs: { 'Номери': 'Pokoje', 'Про нас': 'O nás', 'Контакти': 'Kontakty' },
	it: { 'Номери': 'Camere', 'Про нас': 'Chi siamo', 'Контакти': 'Contatti' },
	es: { 'Номери': 'Habitaciones', 'Про нас': 'Sobre nosotros', 'Контакти': 'Contactos' },
	nl: { 'Номери': 'Kamers', 'Про нас': 'Over ons', 'Контакти': 'Contacten' },
	pt: { 'Номери': 'Quartos', 'Про нас': 'Sobre nós', 'Контакти': 'Contactos' },
	sv: { 'Номери': 'Rum', 'Про нас': 'Om oss', 'Контакти': 'Kontakt' },
};

for (const fileName of fs.readdirSync(i18nDir).filter((file) => file.endsWith('.json'))) {
	const lang = fileName.replace('.json', '');
	const filePath = path.join(i18nDir, fileName);
	const current = JSON.parse(fs.readFileSync(filePath, 'utf8'));
	const patch = lang === 'ua' ? ua : { ...en, ...(localized[lang] ?? {}) };

	fs.writeFileSync(filePath, `${JSON.stringify({ ...current, ...patch }, null, 2)}\n`);
}
