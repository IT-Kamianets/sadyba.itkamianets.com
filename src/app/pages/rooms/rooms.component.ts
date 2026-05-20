import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslatePipe } from '../../shared/translate.pipe';
import { RoomService } from '../../feature/room/room.service';

type ContactLink = {
	label: string;
	href: string;
	description: string;
};

@Component({
	imports: [NgOptimizedImage, TranslatePipe],
	templateUrl: './rooms.component.html',
	styleUrl: './rooms.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoomsComponent {
	private readonly _roomService = inject(RoomService);

	protected readonly amenities = [
		'Комфортні кімнати',
		'Сніданок для гостей',
		'Спільна кухня',
		'Сімейні номери',
		'Wi-Fi in rooms',
		'Паркування',
		'Номери для некурців',
		'Зелена зона',
		'Лаунж-зона',
		'Цілодобова підтримка заїзду',
	];
	protected readonly loadingCards = [1, 2, 3];
	protected readonly rooms = this._roomService.rooms;
	protected readonly isLoading = this._roomService.isLoading;
	protected readonly hasRooms = computed(() => this.rooms().length > 0);

	protected readonly contactLinks: ContactLink[] = [
		{
			label: 'Зателефонувати',
			href: 'tel:+380679815939',
			description: '+38 67 981 59 39',
		},
		{
			label: 'Написати щодо наявності',
			href: 'https://www.booking.com/hotel/ua/sadiba-s-smotrich-kam-39-ianets-podils-kogo-r-n-khmel-nits-ka-obl.uk.html',
			description: 'Booking.com',
		},
		{
			label: 'Розташування',
			href: 'https://maps.app.goo.gl/HwMdZmKbT6uidfhr9',
			description: "вулиця Героїв Майдану, 10a, Кам'янець-Подільський, 32370",
		},
	];
}
