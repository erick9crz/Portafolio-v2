import s from './Header.module.scss';
import ScrollProgress from '@/components/ScrollProgress/ScrollProgress';
import Nav from '@/components/Nav/Nav';
import { nav } from '@/data/content';
 

export default function Header() {

	return (
		<header className={s.header}>
			<div className="o-container">
				<ScrollProgress/>
				<a className={s.skip} href='#main'>Ir al contenido principal</a>
				<a href="#top" className={s.brand}>
					<span className={s.logo}>E</span>
					<span className={s.brandText}>erick.dev</span>
				</a>

				<Nav items={nav} />
			</div>
		</header>
	);
}