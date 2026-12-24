'use client';
import { useState } from 'react';
import Revelar from '@/components/Revelar/Revelar';
import s from './Stack.module.scss';
import {stack} from '@/data/content';

export default function Stack() {
	const [activeId, setActiveId] = useState(stack.categories[0].id);
	const activeCategory = stack.categories.find((cat) => cat.id === activeId);

	const handleKeyDown = (event) => {
		// 1. Devuelve la posicion (indice) del objeto que cumple con la condicion
		const index = stack.categories.findIndex((cat) => cat.id === activeId);

		// 2. Según la tecla, calcula la posición de la siguiente pestaña
		let nextIndex;
		if (event.key === 'ArrowRight') {
			// aqui avanzamos a la siguiente posicion pero utilizando tambien
			// el operador que se llamada modulo (%) para evitar que intente
			// acceder a una posicion que no existe es decir si se encuenta 
			// en la ultima posicion y le decimos que avance a la siguiente 
			// volvera al inicio ya que no existira la siguiente posicion
			nextIndex = (index + 1) % stack.categories.length;
		} else if (event.key === 'ArrowLeft') {
			// se realiza de la siguiente forma para evitar obtener un indice
			// negativo cuando estamos en la primera categoria.
			// Asi regresamos a la ultima categoria. 
			nextIndex = (index - 1 + stack.categories.length) % stack.categories.length;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = stack.categories.length - 1;
		} else {
			return;
		}

		// 3. Evita que la página haga scroll con las flechas
		event.preventDefault();

		// 4. Activa esa pestaña…
		const nextCategory = stack.categories[nextIndex];
		setActiveId(nextCategory.id);

		// 5. …y mueve el foco a su botón
		document.getElementById(`tab-${nextCategory.id}`).focus();
	};

	return (
		<section id='stack' className={s.stack}>
			<div className='o-container'>
				<Revelar>
					<h2>{stack.title}</h2>
					<div className={s.grid}>
						<div className={s.tabs} role='tablist' aria-label='Categorías de tecnologías' onKeyDown={handleKeyDown}>
							{stack.categories.map((category) => (
								<button type='button' key={category.id} role='tab' id={`tab-${category.id}`} aria-selected={category.id === activeId} aria-controls='stack-panel' onClick={() => setActiveId(category.id)} tabIndex={category.id === activeId ? 0 : -1}>
									{category.label}
									<span>{category.items.length}</span>
								</button>
							))}
						</div>
						<div className={s.panel} role='tabpanel' id='stack-panel' aria-labelledby={`tab-${activeId}`} tabIndex={0}>
							<div className={s.path}>
								{stack.path}<span>{activeCategory.id}</span>
							</div>
							<ul className={s.items} key={activeId}>
								{activeCategory.items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
							<div className={s.ai}>
								<span>IA</span>
								<p>{stack.aiNote}</p>
							</div>
						</div>
					</div>
				</Revelar>
			</div>
		</section>
	);
}