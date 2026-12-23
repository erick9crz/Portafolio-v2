'use client';
import { useState, useEffect, useRef } from 'react';
import s from './Nav.module.scss';
import { useActiveSection } from '@/hooks/useActiveSection';
import { nav } from '@/data/content';


// const SECTION_IDS = ['top', 'sobre-mi', 'experiencia', 'stack', 'proyectos'];
// Los ... "desempacan" esa lista dentro de la nueva, en lugar de meterla como una lista dentro de otra.
const SECTION_IDS = ['top', ...nav.map((item) => item.id)];

export default function Nav({ items = [] }) {
	const [isOpen, setIsOpen] = useState(false);
	const active = useActiveSection(SECTION_IDS);
	
	// Referencia al botón Toggle (Permite conservar una referencia directa al botón Toggle sin provocar renderizados adicionales)
	// Importante colocar ref={toggleRef} al elemento que se hace referencia
	const toggleRef = useRef(null);

	// Funcion para escuchar el teclado mientras el menú está abierto.
	useEffect(() => {
		if (!isOpen) return;

		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				setIsOpen(false);
				// Devuelve el foco al botón Toggle.
				toggleRef.current?.focus();
			}
		};

		document.addEventListener('keydown', handleKeyDown);

		// Limpiar el listener al cerrar el menú o desmontar el componente
		// Evita acumular listeners innecesarios cuando el menú se cierra.
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isOpen]);

	// Funcion que controla el cierre mediante el cambio de breakpoint.
	useEffect(() => {
		// Creamos una media query para detectar pantallas de 960px o superiores.
		const BREAKPOINT_MD = 960;
		const mq = window.matchMedia(`(min-width: ${BREAKPOINT_MD}px)`);

		// Función que se ejecutará cuando cambie el resultado de la media query.
		const handleMediaQuery = (event) => {
			// Si la pantalla alcanza los 960px o más, cerramos el menú.
			if (event.matches) {
				setIsOpen(false);
			}
		};

		// Escuchamos los cambios de la media query.
		mq.addEventListener('change', handleMediaQuery);
	
		// Eliminamos el listener cuando el componente se desmonte.
		return () => {
			mq.removeEventListener('change', handleMediaQuery);
		}
	}, []);
	
	return (
		<div className={s.nav}>
			{/* Forma de React que garantiza que estás trabajando con el valor más reciente del estado, algo especialmente útil cuando las actualizaciones dependen del valor anterior. */}
			<button ref={toggleRef} className={s.toggle} type='button' onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen} aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'} aria-controls='navigation-menu'>
				<span></span>
				<span></span>
				<span></span>
			</button>
			<div className={`${s.panel} ${isOpen ? s.active : ''}`} id="navigation-menu">
				<nav className={s.navMenu} aria-label='Navegación principal'>
					<ul className={s.list}>
						{items.map((item) => {
							const isActive = active === item.id;
							return (
								<li key={item.href}>
									<a
										href={`#${item.id}`}
										title={item.title}
										className={`${s.link} ${isActive ? s.linkActive : ''}`}
										aria-current={isActive ? 'location' : undefined}
										onClick={() => setIsOpen(false)}
									>
										{item.label}
									</a>
								</li>
							);
						})}
					</ul>
				</nav>
				<div className={s.actions}>
					<button className={s.lang} type='button'>ES / EN</button>
					<a href="#contacto" className={s.cta}>Contáctame</a>
				</div>
			</div>
		</div>
	);

}