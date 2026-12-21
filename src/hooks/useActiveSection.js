'use client';
import { useEffect, useState } from 'react';

export function useActiveSection(ids) {
	const [active, setActive] = useState(null);

	useEffect(() => {
		const elements = ids.map((id) => document.getElementById(id));

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				// Solo nos interesa cuando una sección ENTRA a la franja.
				// Cuando sale no hacemos nada: la siguiente que entre tomará su lugar.
				if (entry.isIntersecting) {
					setActive(entry.target.id);
				}
			});
		},{ rootMargin: '-40% 0px -55% 0px' });
			//           ↑      ↑    ↑     ↑
			//         arriba  der  abajo  izq

		elements.forEach((el) => {
			if (el) observer.observe(el);
		});

		return () => observer.disconnect();
	}, [ids]);

	return active;
}