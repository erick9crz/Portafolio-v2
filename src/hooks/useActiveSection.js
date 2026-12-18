'use client';
import { useEffect, useState } from 'react';

export function useActiveSection(ids) {
	const [active, setActive] = useState(null);

	useEffect(() => {
		const elements = ids.map((id) => document.getElementById(id));

		const observer = new IntersectionObserver((entries) => {
		
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setActive(entry.target.id);
				}
				// console.log(entry.target.id, entry.isIntersecting ? 'entró' : 'salió');
			});
		},
		{ rootMargin: '-40% 0px -55% 0px' }   // ← nuevo: segundo parámetro
	);

		elements.forEach((el) => {
			if (el) observer.observe(el);
		});

		return () => observer.disconnect();
	}, [ids]);

	return active;
}