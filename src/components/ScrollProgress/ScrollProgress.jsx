'use client';
import { useEffect, useRef } from 'react';
import s from './ScrollProgress.module.scss';

/**
 * Barra de progreso del scroll.
 *
 * No usa useState: el progreso cambia decenas de veces por segundo y solo
 * afecta un estilo visual, así que escribimos directo en el DOM con un ref.
 * Resultado: el componente se renderiza una sola vez (al montar), sin
 * importar cuánto scroll haga el usuario.
 */
export default function ScrollProgress() {
	// Referencia al <div> de la barra. Cambiar barRef.current NO provoca renders.
	const barRef = useRef(null);

	useEffect(() => {
		// Variables locales del efecto. Las comparten update y onScroll gracias
		// al closure. No son estado (provocarían renders) ni refs (nadie fuera
		// de este efecto las necesita).

		// true mientras haya un frame agendado que todavía no se ejecuta.
		let ticking = false;

		// Id del último frame agendado; lo necesitamos para cancelarlo al desmontar.
		let frame = 0;

		// Calcula el progreso y lo pinta. Corre como máximo una vez por frame.
		const update = () => {
			// Distancia total que se puede recorrer:
			// alto del documento completo menos el alto visible de la ventana.
			const max = document.documentElement.scrollHeight - window.innerHeight;

			// Progreso de 0 a 1 (0 = arriba, 1 = abajo).
			// Math.min evita pasar de 1 (p. ej. con el "rebote" de Safari).
			// Si la página no tiene scroll (max = 0), evitamos dividir entre 0.
			const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;

			// Escribimos directo en el estilo. scaleX (y no width) porque
			// transform no recalcula el layout: lo resuelve la GPU.
			barRef.current.style.transform = `scaleX(${progress})`;

			// Frame terminado: ya se puede agendar el siguiente.
			ticking = false;
		};

		// Se dispara con cada evento de scroll (puede ser varias veces por frame).
		// No calcula nada: solo agenda update para el próximo frame, una vez.
		const onScroll = () => {
			// Ya hay un frame pendiente: ese cálculo cubrirá este evento también.
			if (ticking) return;

			ticking = true;
			frame = requestAnimationFrame(update);
		};

		// Cálculo inicial: si la página carga a media altura (p. ej. al recargar
		// o al entrar con un #ancla), la barra arranca en la posición correcta.
		frame = requestAnimationFrame(update);

		// passive: true le avisa al navegador que no llamaremos preventDefault(),
		// así puede hacer el scroll sin esperar a que termine nuestro código.
		window.addEventListener('scroll', onScroll, { passive: true });

		// Limpieza: se ejecuta al desmontar el componente.
		return () => {
			// Cancela el frame que haya quedado pendiente, para que update
			// no intente escribir en una barra que ya no existe.
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
		};
	}, []); // [] → el efecto corre una sola vez, al montar.

	return (
		<div className={s.track} aria-hidden="true">
			<div ref={barRef} className={s.progress} />
		</div>
	);
}
