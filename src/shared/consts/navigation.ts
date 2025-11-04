interface INavigation {
	label: string;
	href: string;
	isActive?: boolean;
}

export const navigation: INavigation[] = [
	{ label: "Главная", href: "/", isActive: true },
	{ label: "Каталог", href: "/catalog" },
	{ label: "Бренды", href: "/brands" },
	{ label: "Доставка и оплата", href: "/pay" },
	{ label: "Помощь", href: "/help" },
	{ label: "Компания", href: "/company" },
];
