import s from './Header.module.scss';
import Nav from '@/components/Nav/Nav';

const navItems = [
	{ href: '#sobre-mi', label: 'Sobre mí', title:'Ver más sobre mí' },
	{ href: '#experiencia', label: 'Experiencia', title:'Ver más sobre mi experiencia' },
	{ href: '#stack', label: 'Stack', title:'Ver más sobre mi Stack' },
	{ href: '#proyectos', label: 'Proyectos', title:'Ver más sobre mis proyectos' }
];

export default function Header() {

	return (
		<header className={s.header}>
			<div className="o-container">
				<div className={s.track}>
					{/* <div className={s.progress} style={{ width: progress * 100 + '%' }} /> */}
				</div>
				<a className={s.skip} href='#main'>Ir al contenido principal</a>
				<a href="#top" className={s.brand}>
					<span className={s.logo}>E</span>
					<span className={s.brandText}>erick.dev</span>
				</a>

				<Nav items={navItems} />
			</div>
		</header>
	);
}