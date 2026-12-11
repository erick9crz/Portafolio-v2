import s from './Header.module.scss';

export default function Header() {
	const navItems = [
		{ href: '#about', label: 'Sobre mí' },
		{ href: '#experiencia', label: 'Experiencia' },
		{ href: '#stack', label: 'Stack' },
		{ href: '#proyectos', label: 'Proyectos' }
	];

	return (
		<header className={s.header}>
			<nav className={s.nav} aria-label='Navegación principal'>

			</nav>
		</header>
	);
}