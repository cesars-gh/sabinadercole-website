/** Spanish (default language). The shape of this object defines `Dict` for the other languages. */
const es = {
	meta: {
		description:
			'Consultoría de Feng Shui y arquitectura consciente por Sabina D’Ercole en Londres.',
	},
	nav: {
		label: 'Navegación principal',
		homeAria: 'Sabina D’Ercole — Inicio',
		logoAlt: 'Logo de Sabina D’Ercole',
		home: 'Inicio',
		services: 'Servicios',
		workshops: 'Talleres',
		architecture: 'Arquitectura',
		about: 'Sobre mí',
		contact: 'Contacto',
		guides: 'Guías',
		allWorkshops: 'Todos los talleres',
	},
	langPicker: {
		label: 'Idioma',
	},
	footer: {
		follow: 'Sígueme',
		goTo: (label: string) => `Ir a la página de ${label}`,
		address: ['Notting Hill', 'Londres, Reino Unido.'],
		copyright: (year: number) => `© ${year} por Sabina D'Ercole.`,
	},
	common: {
		learnMore: 'Saber más',
		workTogether: 'Trabajemos juntos',
	},
	home: {
		title: 'Consultoría de Feng Shui por Sabina Dercole | Sabina Dercole',
		heroAlt:
			'Dormitorio sereno en tonos naturales con una silla colgante, plantas y láminas de dibujo lineal',
		heroTitle: 'Armoniza tu espacio interior y exterior',
		quote: '“Como es arriba, es abajo; como es adentro, es afuera.”',
		quoteSource: '— El Kybalión',
		paths: {
			architecture: {
				title: 'Arquitectura',
				alt: 'Sala de estar luminosa con materiales naturales, plantas y suave luz natural',
			},
			personal: {
				title: 'Personal',
				alt: "Sabina D'Ercole sonriendo sobre un fondo amarillo cálido",
			},
			together: {
				alt: 'Planos, muestras de materiales y tazas de té sobre una mesa de madera',
			},
		},
		fengShui: {
			lead: 'El Feng Shui es un arte y una ciencia de la observación.',
			text: 'Su objetivo es crear ambientes armoniosos que combinen la energía de un espacio y la de sus habitantes, para que disfruten de una existencia consciente y equilibrada.',
			alt: 'Persona meditando sobre un cojín en una habitación serena, luminosa y llena de plantas',
		},
		conscious: {
			title: 'Arquitectura Consciente',
			alt: 'Vista cenital de un patio minimalista con una pasarela y un espejo de agua',
			paragraphs: [
				'La arquitectura y el diseño se desarrollan con cuidado y se adaptan a tus objetivos y necesidades, dando forma a tu espacio y a la energía de quienes lo habitan.',
				'Da forma a tu espacio personal, crea tu hogar, renueva tu lugar de trabajo.',
				'Con el Feng Shui puedo cambiar la distribución de las áreas de un espacio determinado o readaptar la decoración interior para desarrollar energías positivas.',
				'¿Por qué no reorganizar tu entorno?',
				'Recibe asesoría personalizada de Feng Shui en línea para que juntos creemos un espacio especial, ¡en unos pocos y sencillos pasos!',
			],
		},
		bio: {
			title: 'Bioarquitectura',
			alt: 'Render de un edificio sostenible con terrazas verdes integradas en la fachada',
			paragraphs: [
				'La Arquitectura Sostenible, que estudié después de graduarme, responde a la necesidad de abordar los problemas ambientales a través de la arquitectura, generando un impacto positivo mediante la construcción de edificios autosostenibles.',
				'De este modo podemos unir arquitectura, naturaleza y personas para que convivan de manera equilibrada.',
			],
		},
	},
	reviews: {
		label: 'Opiniones de clientes',
		slideLabel: (current: number, total: number) => `Opinión ${current} de ${total}`,
		dotLabel: (index: number) => `Ir a la opinión ${index}`,
		items: [
			{
				alt: 'Mujer sonriendo mientras trabaja con un portátil en un escritorio con un jarrón de flores secas',
				quote:
					'Ahora que conozco mi min gua siento que fluyo con más facilidad en mi vida personal y profesional.',
				context: 'La energía de mi lado',
			},
			{
				alt: 'Dormitorio bohemio con un sillón pavo real de ratán, dosel mostaza y sombreros de paja en la pared',
				quote:
					'Pudimos sentir una diferencia real en nuestro espacio, que también se transmitió a nuestra relación como familia.',
				context: 'Un cambio en el espacio y en el sentir',
			},
			{
				alt: 'Comedor festivo con un árbol de Navidad, pared rosa texturizada y una mesa de madera servida',
				quote:
					'Fue hermoso aplicar el feng shui a nuestra cena de Navidad y ver cómo se sentía el lugar.',
				context: 'Una Navidad inolvidable',
			},
		],
	},
	services: {
		title: 'Consultoría experta de Feng Shui para personas y negocios | Sabina Dercole',
		heroAlt: 'Mano dibujando con un bolígrafo sobre un plano arquitectónico junto a un portátil',
		heading: 'Servicios',
		personalTitle: 'Feng Shui Personal',
		offer: 'Te ofrezco:',
		offerings: [
			{
				title: 'Min Gua',
				text: 'El estudio del feng shui a nivel personal, que se puede desarrollar a través de la consultoría.',
			},
			{
				title: 'Micro Feng Shui',
				text: 'Un cálculo de tus direcciones personales específicas (definidas como los grados de una brújula) que señala tus mejores orientaciones.',
			},
			{
				title: 'Branding',
				text: 'Un estudio a medida de la mejor imagen posible para tu negocio, basado en los principios del feng shui.',
			},
		],
		architectureTitle: 'Arquitectura Feng Shui',
		architectureText: 'Zai Gua Ba-Zai, San He, Hou Tian Ba-Gua, diseños de arquitectura y más.',
		architectureAlt: 'Exterior de una casa blanca moderna de líneas limpias con césped verde',
		projectTitle: 'Cuéntame más sobre tu proyecto',
		projectText:
			'Estoy dispuesta a participar en distintos proyectos en los que la sabiduría del feng shui pueda ser útil. Cuéntame lo que tienes en mente y te ayudaré, a través del feng shui, a aprovechar al máximo la energía y a que fluya mejor para ti.',
		getInTouch: 'Ponte en contacto',
		ratingLabel: 'Valoración de cinco estrellas',
		testimonials: [
			'Fue hermoso aplicar el feng shui a nuestra cena de Navidad y ver cómo se sentía el lugar.',
			'Pudimos sentir una diferencia real en nuestro espacio, que también se transmitió a nuestra relación como familia.',
		],
	},
	architecture: {
		title: 'Arquitectura Feng Shui | Sabina Dercole',
		heroAlt: 'Dibujo arquitectónico clásico a tinta de una escalera curva en planta y alzado',
		heading: 'Arquitectura',
		studyTitle: 'Estudio de Feng Shui',
		studyAlt: 'Entorno urbano alrededor de una casa: calles, edificios y estructuras circundantes',
		studyText:
			'La Escuela de las Formas, donde se observa la influencia del Qí en la casa: calles, edificios, entorno y estructuras determinantes (p. ej. antenas de telefonía, fábricas, cementerios, autopistas).',
		baZhaiAlt: 'Carta de brújula de feng shui con las ocho orientaciones sombreadas en distintos colores',
		baZhaiText:
			'Identificar las 8 orientaciones nos permite calcular el trigrama al que pertenece la casa y cuáles son sus 8 palacios: 4 favorables y 4 desfavorables.',
	},
	about: {
		title: 'Sobre mí | Sabina Dercole',
		heading: 'Sobre mí',
		portraitAlt: "Retrato de Sabina D'Ercole, consultora de feng shui y arquitecta",
		bio: [
			'Hace más de diez años comencé un viaje de autodescubrimiento a través de diversas experiencias y estudios. Dediqué mucha atención a encontrar un equilibrio en la relación entre las personas y la naturaleza.',
			'Al terminar mis estudios de arquitectura decidí irme a Roma, la ciudad del arte y la belleza, donde cursé un máster en construcción sostenible.',
			'Buscaba llegar a una forma de arquitectura que contribuyera a preservar las energías renovables del planeta.',
			'Como resultado de mi esfuerzo constante por ir más allá de los enfoques estrictamente estéticos y funcionales, me sentí inspirada a integrar la arquitectura sostenible con mi amor por la armonía y la belleza.',
			'Siento que he logrado esta integración por medio del Feng Shui, que me permite crear espacios personalizados donde las personas pueden experimentar paz y bienestar y vivir una vida próspera y plena.',
			'Te ofrezco una atención personalizada como profesional de la arquitectura sostenible unida a la cultura del Feng Shui, para ayudarte a hacer realidad tus deseos y a crear un espacio único y sostenible donde vivir en armonía sea tu prioridad.',
		],
		studiesTitle: 'Mis estudios',
		studies: [
			{ title: 'Arquitecta', detail: 'I.U.P.S.M. — Venezuela' },
			{
				title: 'Máster en Arquitectura Sostenible y Ahorro Energético',
				detail: 'Università La Sapienza — Roma — Italia',
			},
			{
				title: 'Feng Shui para Arquitectos',
				detail: 'Xing Shi Pai — FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Estrellas Voladoras',
				detail: 'FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Ba-zi Suan Ming',
				detail: 'FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Estrellas Voladoras Avanzadas',
				detail: 'Feng Shui for Environmental Designers — FSED — En línea',
			},
			{
				title: 'Feng Shui para el Desarrollo Inmobiliario',
				detail: 'European College of Feng Shui — Roma — Italia',
			},
			{
				title: 'El uso correcto de los sistemas de Feng Shui en la consultoría profesional',
				detail:
					'European College of Feng Shui (ECOFS) Berlín y Sídney, y FengShui Roma Architecture & Design School — En línea',
			},
		],
		workTitle: 'Mi trabajo',
		work: [
			'He participado en distintos ámbitos del diseño y la arquitectura:',
			'He trabajado como arquitecta en Cucine Berloni, como diseñadora de joyas en Picaza y como arquitecta independiente en el diseño de viviendas y negocios.',
			'También he participado en varios proyectos de diseño de interiores, y durante los últimos dos años me he dedicado exclusivamente a la consultoría de Feng Shui aplicada a la arquitectura y al branding, y como herramienta para profundizar en el autoconocimiento.',
		],
		workAlt: "Sabina D'Ercole en la entrada de una colorida casa adosada",
		philosophyTitle: 'Mi filosofía',
		philosophyIntro: 'Estos son los principios y valores que conforman mi filosofía personal:',
		philosophy: [
			{
				title: 'Integridad',
				text: 'Es imprescindible ser siempre honesta y actuar de manera ética.',
			},
			{
				title: 'Trascendencia',
				text: 'Creo que todo tiene un propósito y un impacto más allá de lo tangible.',
			},
			{
				title: 'Respeto',
				text: 'Valoro a todas las personas que quieren emprender el camino de la superación personal.',
			},
		],
		philosophyOutro:
			'Para mí es esencial que mi vida y mi profesión vayan de la mano y se apoyen mutuamente.',
	},
	contact: {
		title: 'Contacto | Sabina Dercole',
		heading: 'Me encantaría saber de ti',
		honeypot: 'No rellenes este campo si eres una persona:',
		name: 'Nombre',
		namePlaceholder: 'Tu nombre',
		lastName: 'Apellido',
		lastNamePlaceholder: 'Tu apellido',
		email: 'Tu correo electrónico',
		emailPlaceholder: 'Tu dirección de correo electrónico',
		message: 'Mensaje',
		messagePlaceholder: 'Escribe tu mensaje',
		submit: 'Enviar',
	},
	success: {
		title: 'Mensaje enviado | Sabina Dercole',
		heading: '¡Gracias!',
		text: 'Tu mensaje ha sido enviado. Te responderé lo antes posible.',
		back: 'Volver al inicio',
	},
	workshops: {
		title: 'Talleres | Sabina D’Ercole',
		description: 'Talleres de Sabina D’Ercole.',
		eyebrow: 'Talleres',
		heading: 'Explora los talleres',
		discover: 'Descubre el taller',
		crea2027: {
			name: 'Crea tu 2027',
			title: 'Crea tu 2027 | Talleres | Sabina D’Ercole',
			description: 'Taller Crea tu 2027 de Sabina D’Ercole.',
			open: 'Abrir el taller Crea tu 2027',
		},
	},
	guides: {
		title: 'Guías | Sabina D’Ercole',
		description: 'Guías de Feng Shui de Sabina D’Ercole.',
		eyebrow: 'Guías',
		heading: 'Guías para un espacio más armonioso',
		text: 'Muy pronto encontrarás aquí consejos prácticos de Feng Shui.',
	},
};

export type Dict = typeof es;

export default es;
