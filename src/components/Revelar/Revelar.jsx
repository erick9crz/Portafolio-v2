'use client';
import { useEffect, useRef, useState } from 'react';
import s from './Revelar.module.scss';

/**
 * Anima su contenido cuando entra en pantalla, una sola vez.
 *
 * Props:
 * - children:  el contenido que se envuelve.
 * - escalonar: si es true, no se anima el bloque completo, sino cada hijo
 *              directo, uno tras otro (ver .escalonar en el SCSS).
 */
export default function Revelar({ children, escalonar = false }) {
	// Referencia al div que envuelve el contenido; el observer lo vigila.
	const divRef = useRef(null);
	// ¿Ya entró en pantalla? Es estado (y no ref) porque cambia la clase que
	// se dibuja, y solo cambia una vez: de false a true.
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		// Cada Revelar tiene su propio observer, que vigila solo su propio div.
		// Así no hace falta buscar elementos con querySelectorAll.
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					// La animación solo debe ocurrir una vez: dejamos de vigilar.
					observer.disconnect();
				}
			});
			// Recorta el 12% inferior de la pantalla: la animación empieza cuando
			// el elemento ya entró un poco, no justo en el borde.
		},{ rootMargin: '0px 0px -12% 0px' });

		// divRef.current es el elemento real; divRef es solo la "caja" que lo guarda.
		observer.observe(divRef.current);

		// Limpieza: si el componente se desmonta antes de verse, el observer
		// deja de vigilar y no intenta actualizar un componente que ya no existe.
		return () => observer.disconnect();
	}, []);

	// Clase base (revelar o escalonar) + visible cuando ya entró en pantalla.
	return <div className={`${escalonar ? s.escalonar : s.revelar} ${isVisible ? s.visible : ''}`} ref={divRef}>{children}</div>;
}