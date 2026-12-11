import s from './Header.module.scss';

export default function Header() {
	const navItems = [
		{ href: '#about', label: 'Sobre mí', title:'Ver más sobre mí' },
		{ href: '#experiencia', label: 'Experiencia', title:'Ver más sobre mí experiencia' },
		{ href: '#stack', label: 'Stack', title:'Ver más sobre mí Stack' },
		{ href: '#proyectos', label: 'Proyectos', title:'Ver más sobre mis proyectos' }
	];

	return (
		<header className={s.header}>
			<nav className={s.nav} aria-label='Navegación principal'>
				<ul className={s.list}>
					{navItems.map((item) => (
						<li key={item.href}>
							<a href={item.href} title={item.title}>{item.label}</a>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}