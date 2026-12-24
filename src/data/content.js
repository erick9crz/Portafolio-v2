// Informacion del menu Nav
export const nav = [
	{ id: 'sobre-mi', label: 'Sobre mí', title:'Ver más sobre mí' },
	{ id: 'experiencia', label: 'Experiencia', title:'Ver más sobre mi experiencia' },
	{ id: 'stack', label: 'Stack', title:'Ver más sobre mi Stack' },
	{ id: 'proyectos', label: 'Proyectos', title:'Ver más sobre mis proyectos' },
];

// Informacion de la seccion sobre mi
export const about = {
	title: 'Del diseño al navegador, sin perder un pixel en el camino.',
	paragraphs: [
		'Llevo más de 8 años desarrollando sitios y aplicaciones web para empresas de México y Latinoamérica: sitios corporativos, tiendas en línea, micrositios y landing pages que nacen en Figma o Adobe XD y terminan funcionando igual de bien en cualquier dispositivo.',
		'Mi base es HTML, CSS y JavaScript, con SASS, Stylus y Pug; en los últimos años, React y Next.js con componentes reutilizables y APIs REST. Busco soluciones prácticas, código limpio e interfaces fáciles de mantener — con atención a rendimiento, accesibilidad y SEO.',
	],
	skills: [
		'Mantengo y refactorizo código heredado evaluando el riesgo y el impacto de cada cambio.',
		'Traduzco conceptos técnicos para clientes y colaboradores no técnicos.'
	],
	config: {
		file: 'erick.config.js',
		saved: 'guardado',
		entries: [
			{ key: 'rol', value: "'Front-End Developer'", type: 'string' },
			{ key: 'experiencia', value: "'8+ años'", type: 'string' },
			{ key: 'ubicacion', value: "'CDMX · Edo. Méx.'", type: 'string' },
			{ key: 'modalidad', value: "['híbrido', 'remoto']", type: 'array' },
			{ key: 'enfoque', value: "['pixel perfect', 'a11y', 'performance']", type: 'array' },
			{ key: 'disponible', value: 'true', type: 'boolean' },
		],
	},
};

// Informacion de la seccion experiencia
export const experience = {
	title: 'Trayectoria',
	hint: 'clic en cada commit para ver el detalle',
	sectorsLabel: 'sectores:',
	jobs: [
		{
			hash: 'a3f9c1e',
			head: true,
			years: 'ene 2020 — hoy',
			role: 'Desarrollador Front-End',
			company: 'INGENIA Agency',
			place: 'Ciudad de México · Agencia de marketing digital',
			sectors: 'Automotriz · Consumo masivo · Servicios financieros · Logística · Educación · Renta de autos',
			bullets: [
				'Desarrollo interfaces a partir de diseños de Figma y Adobe XD para sitios corporativos, tiendas en línea, micrositios, landing pages y aplicaciones web, respetando el diseño original.',
				'Desarrollé una aplicación web con React.js y Next.js con componentes reutilizables e integración de servicios vía APIs REST, AJAX y JSON.',
				'Optimicé el rendimiento con compresión de recursos, carga diferida y menos peticiones, y automaticé compilación y minificación con Gulp: Lighthouse Performance de 50 a 90.',
				'Mejoro la plantilla base (Node.js, Gulp, Pug, Stylus) y desarrollo una plantilla React + Next.js con Sass como punto de partida para futuros proyectos.',
				'Aplico HTML semántico y accesibilidad para teclado y lectores de pantalla; SEO on-page y etiquetado con Google Tag Manager.',
				'Desarrollé mailings y newsletters con MJML, probados en Outlook, Gmail y Apple Mail.',
				'Diseñé una skill personalizada en Claude que convierte referencias de diseño en HTML, estilos y lógica de interacción.'
			],
			tags: [
				'React.js',
				'Next.js',
				'JavaScript',
				'Pug',
				'Stylus',
				'SASS',
				'Gulp',
				'MJML',
				'GTM',
				'Lighthouse'
			],
		},{
			hash: '7b2d4e0',
			head: false,
			years: 'jul — dic 2019',
			role: 'Desarrollador Web',
			company: 'PEL – Publicidad en Línea',
			place: 'Ciudad de México · Agencia de marketing digital',
			sectors: '',
			bullets: [
				'Desarrollé interfaces con Bootstrap y estandaricé componentes para crear nuevas maquetas con una estructura visual consistente.',
				'Maqueté y personalicé plantillas de WordPress adaptadas a cada sitio y a sus diseños.',
				'Di seguimiento a métricas SEO e implementé ajustes on-page para mejorar visibilidad y tráfico orgánico, con control de versiones en Git.'
			],
			tags: [
				'Bootstrap',
				'WordPress',
				'SEO',
				'Git'
			],
		},{
			hash: 'c81e5a9',
			head: false,
			years: 'may 2018 — jul 2019',
			role: 'Programador Web',
			company: 'INMEGA – Desarrollo de Negocios',
			place: 'Ciudad de México',
			sectors: '',
			bullets: [
				'Desarrollé y mantuve plataformas web internas para el censo de sucursales de materiales de construcción en Latinoamérica.',
				'Creé apps móviles híbridas con Apache Cordova integradas con MySQL, SQL Server y SQLite.',
				'Automaticé web scraping con Node.js y Python para consolidar información de mercado.'
			],
			tags: [
				'Cordova',
				'Node.js',
				'Python',
				'MySQL',
				'SQLite'
			],
		},{
			hash: '0f4b2d7',
			head: false,
			years: 'sep 2017 — feb 2018',
			role: 'Desarrollador Web',
			company: 'Secretaría de Turismo',
			place: 'Ciudad de México',
			sectors: '',
			bullets: [
				'Maqueté la interfaz de un sistema web de mesa de ayuda con HTML5, CSS, JavaScript, jQuery y Bootstrap, enfocada en una navegación sencilla.'
			],
			tags: [
				'Adobe ColdFusion',
				'jQuery',
				'Bootstrap',
				'JavaScript'
			],
		},
	],
};

// Informacion de la seccion stack
export const stack = {
	title: 'Con qué construyo',
	path: '~/stack/',
	categories: [
		{ id: 'frontend', label: 'Front-End', items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Next.js', 'jQuery', 'Pug'] },
		{ id: 'estilos', label: 'Estilos y maquetación', items: ['SASS / SCSS', 'Stylus', 'LESS', 'Bootstrap', 'CSS Grid', 'Flexbox', 'Responsive', 'Mobile First', 'Accesibilidad web']},
		{ id: 'apis', label: 'APIs e integración', items: ['APIs REST', 'Fetch API', 'AJAX', 'JSON']},
		{ id: 'diseno', label: 'Herramientas y diseño', items: ['Node.js', 'Gulp', 'npm', 'Git', 'GitHub', 'SVN', 'VS Code', 'Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'WordPress']},
		{ id: 'rendimiento', label: 'Rendimiento y analítica', items: ['Lighthouse', 'PageSpeed Insights', 'SEO on-page', 'Google Tag Manager', 'Google Analytics']},
		{ id: 'backend', label: 'Back-End e IA', items: ['PHP', 'Python', 'MySQL', 'SQL Server', 'SQLite', 'Apache Cordova', 'UML', 'MJML', 'Claude', 'ChatGPT']}
	],
	aiNote: 'Diseñé una skill personalizada en Claude que convierte referencias de diseño en HTML, estilos y lógica de interacción, con criterios de optimización y manejo responsable de información. Uso Claude y ChatGPT a diario para refactorizar, documentar y depurar, validando cada resultado.',
};