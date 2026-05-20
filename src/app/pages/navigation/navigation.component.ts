import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateDirective } from '@wawjs/ngx-translate';
import { TranslatePipe } from '../../shared/translate.pipe';

@Component({
	imports: [RouterLink, TranslateDirective, TranslatePipe],
	templateUrl: './navigation.component.html',
	styleUrl: './navigation.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationComponent {
	protected readonly navItems = [
		{ label: 'Menu', icon: 'restaurant_menu', route: '/' },
		{ label: 'Rooms', icon: 'hotel', route: '/rooms' },
		{ label: 'About', icon: 'info', route: '/team' },
		{ label: 'Gallery', icon: 'photo_library', route: '/gallery' },
		{ label: 'Contacts', icon: 'call', route: '/contacts' },
		{ label: 'Reviews', icon: 'rate_review', route: '/reviews' },
		{ label: 'Articles', icon: 'article', route: '/articles' },
		{ label: 'Events', icon: 'event', route: '/events' },
		{ label: 'Quests', icon: 'explore', route: '/quests' },
		{ label: 'Sales', icon: 'sell', route: '/sales' },
		{ label: 'Products', icon: 'shopping_bag', route: '/products' },
		{ label: 'Jobs', icon: 'work', route: '/jobs' },
	];
}
