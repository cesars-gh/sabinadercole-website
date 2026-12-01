import type { Dict } from './es';

const en: Dict = {
	meta: {
		description: 'Feng Shui consulting and conscious architecture by Sabina D’Ercole in London.',
	},
	nav: {
		label: 'Main navigation',
		homeAria: 'Sabina D’Ercole — Home',
		logoAlt: 'Sabina D’Ercole logo',
		home: 'Home',
		services: 'Services',
		workshops: 'Workshops',
		architecture: 'Architecture',
		about: 'About',
		contact: 'Contact',
		guides: 'Guides',
		allWorkshops: 'All workshops',
	},
	langPicker: {
		label: 'Language',
	},
	footer: {
		follow: 'Follow me',
		goTo: (label) => `Go to ${label} page`,
		address: ['Notting Hill', 'London, United Kingdom.'],
		copyright: (year) => `© ${year} by Sabina D'Ercole.`,
	},
	common: {
		learnMore: 'Learn more',
		workTogether: "Let's work together",
	},
	home: {
		title: 'Feng Shui Consulting Services by Sabina Dercole | Sabina Dercole',
		heroAlt: 'Serene bedroom in natural tones with a hanging chair, plants and line-art prints',
		heroTitle: 'Harmonise your inner and outer space',
		quote: '“As above, so below; as inside, so outside.”',
		quoteSource: '— The Kybalion',
		paths: {
			architecture: {
				title: 'Architecture',
				alt: 'Bright living room with natural materials, plants and soft daylight',
			},
			personal: {
				title: 'Personal',
				alt: "Sabina D'Ercole smiling against a warm yellow background",
			},
			together: {
				alt: 'Floor plans, material samples and cups of tea laid out on a wooden table',
			},
		},
		fengShui: {
			lead: 'Feng Shui is an art and science of observation.',
			text: 'The goal is to create harmonious environments that combine the energy of a space and its inhabitants, so that they benefit from a conscious and balanced existence.',
			alt: 'Person meditating on a cushion in a serene light-filled room full of plants',
		},
		conscious: {
			title: 'Conscious Architecture',
			alt: 'Top-down view of a minimalist courtyard with a walkway and reflecting pool',
			paragraphs: [
				'Architecture and design are carried out carefully and adapted to your goals and needs, so shaping your space and the energy of its occupants.',
				'Shape your personal space, create your home, renew your workplace.',
				'With the use of Feng Shui I can change the distribution of areas within a specific space or re-adapt the internal decor so as to develop positive energies.',
				'Why not reorganise your environment?',
				'Get advice from personalised online Feng Shui consulting so that we can create a particular area together — in just a few simple steps!',
			],
		},
		bio: {
			title: 'Bio Architecture',
			alt: 'Rendering of a sustainable building with green terraces integrated into the facade',
			paragraphs: [
				'Sustainable Architecture, which I studied after graduating, responds to the need to address environmental issues by means of architecture, generating a positive impact by the construction of self-sustaining buildings.',
				'By doing this we can bring together architecture, nature and people so that they coexist in a balanced manner.',
			],
		},
	},
	reviews: {
		label: 'Customer reviews',
		slideLabel: (current, total) => `Review ${current} of ${total}`,
		dotLabel: (index) => `Go to review ${index}`,
		items: [
			{
				alt: 'Woman smiling while working on a laptop at a desk with a vase of dried flowers',
				quote:
					'Now that I know my min gua I feel that I flow in my personal and business life more easily.',
				context: 'The energy by my side',
			},
			{
				alt: 'Boho bedroom with a rattan peacock chair, mustard canopy and straw hats on the wall',
				quote:
					'We could feel a real difference in our space that was also transmitted to our relationship as a family.',
				context: 'A change in the space and feeling',
			},
			{
				alt: 'Festive dining room with a Christmas tree, pink textured wall and a set wooden table',
				quote:
					'It was beautiful to apply feng shui to our Christmas dinner and see how the place felt.',
				context: 'An unforgettable Christmas',
			},
		],
	},
	services: {
		title: 'Expert Feng Shui Consulting Services for Personal and Business | Sabina Dercole',
		heroAlt: 'Hand drawing over an architectural floor plan with a pen beside a laptop',
		heading: 'Services',
		personalTitle: 'Personal Feng Shui',
		offer: 'I can offer:',
		offerings: [
			{
				title: 'Min Gua',
				text: 'The study of feng shui at a personal level, which can be developed through consulting.',
			},
			{
				title: 'Micro Feng Shui',
				text: 'A calculation of your personal specific directions (defined as the degrees in a compass) which outlines your best orientations.',
			},
			{
				title: 'Branding',
				text: 'A tailor-made study of the best possible image for your business based on feng shui’s principles.',
			},
		],
		architectureTitle: 'Feng Shui Architecture',
		architectureText: 'Zai Gua Ba-Zai, San He, Hou Tian Ba-Gua, Architecture designs and more.',
		architectureAlt: 'Modern white house exterior with clean lines and a green lawn',
		projectTitle: 'Tell me more about your project',
		projectText:
			"I am willing to participate in different projects where feng shui wisdom can be useful. Let me know what you have in mind and I'll help you through feng shui to get the most out of the energy and make sure that it flows better for you.",
		getInTouch: 'Get in touch',
		ratingLabel: 'Five star rating',
		testimonials: [
			'It was beautiful to apply feng shui to our Christmas dinner and see how the place felt.',
			'We could feel a real difference in our space that was also transmitted to our relationship as a family.',
		],
	},
	architecture: {
		title: 'Feng Shui Architecture | Sabina Dercole',
		heroAlt: 'Classical architectural ink drawing of a curved staircase in plan and elevation',
		heading: 'Architecture',
		studyTitle: 'Feng Shui Study',
		studyAlt: 'City environment around a house: streets, buildings and surrounding structures',
		studyText:
			'The School of Forms, where the influence of Qí in the House is observed: streets, buildings, surroundings, determining structures (e.g. cell phone antennas, factories, cemeteries, highways).',
		baZhaiAlt: 'Feng shui compass chart with the eight orientations shaded in different colours',
		baZhaiText:
			'Identifying the 8 orientations allows us to calculate the trigram to which the house belongs and which are its 8 palaces; 4 favorable and 4 unfavorable.',
	},
	about: {
		title: 'About | Sabina Dercole',
		heading: 'About me',
		portraitAlt: "Portrait of Sabina D'Ercole, feng shui consultant and architect",
		bio: [
			'Over ten years ago I began a journey of self-discovery by means of a range of experiences and studies. I devoted a great deal of attention to finding a balance in the relationship between people and nature.',
			"When I had finished my architectural studies I decided to go to Rome, the city of art and beauty, where I took a master's degree in sustainable construction.",
			'I was trying to arrive at a form of architecture that would operate so as to preserve the renewable energies of the planet.',
			'As a result of my continuing efforts to go beyond strictly aesthetic and functional approaches I was inspired to try to integrate sustainable architecture with my love of harmony and beauty.',
			'I feel that I have achieved this process of integration by means of Feng Shui, which allows me to create personalised spaces where individuals are able to experience peace and well-being and to live prosperous and fulfilling lives.',
			'I can offer personalised time as a practitioner of sustainable architecture married to Feng Shui culture, so helping you to realise your wishes and to create a unique and sustainable space where living harmoniously is your priority.',
		],
		studiesTitle: 'My studies',
		studies: [
			{ title: 'Architect', detail: 'I.U.P.S.M. — Venezuela' },
			{
				title: 'Master in Sustainable Architecture and Energy Saving',
				detail: 'Università La Sapienza — Rome — Italy',
			},
			{
				title: 'Feng Shui for Architects',
				detail: 'Xing Shi Pai — FengShui Roma Architecture & Design School — Rome — Italy',
			},
			{
				title: 'Flying Stars',
				detail: 'FengShui Roma Architecture & Design School — Rome — Italy',
			},
			{
				title: 'Ba-zi Suan Ming',
				detail: 'FengShui Roma Architecture & Design School — Rome — Italy',
			},
			{
				title: 'Advanced Flying Stars',
				detail: 'Feng Shui for Environmental Designers — FSED — Online',
			},
			{
				title: 'Feng Shui for Property Development',
				detail: 'European College of Feng Shui — Rome — Italy',
			},
			{
				title: 'The Correct Use of Feng Shui Systems in Professional Consultancy',
				detail:
					'European College of Feng Shui (ECOFS) Berlin and Sydney, and FengShui Roma Architecture & Design School — Online',
			},
		],
		workTitle: 'My work',
		work: [
			'I have been involved in different aspects of design and architecture as follows:',
			'I have worked as an architect at Cucine Berloni, as a jewellery designer at Picaza and as an independent architect in the field of home and business designs.',
			'I have also participated in various interior design projects, while for the last two years I have dedicated myself exclusively to Feng Shui consulting as applied to architecture and to branding, and as a tool for increasing self-knowledge.',
		],
		workAlt: "Sabina D'Ercole at the entrance of a colourful townhouse",
		philosophyTitle: 'My philosophy',
		philosophyIntro: 'These are the principles and values that make up my personal philosophy:',
		philosophy: [
			{
				title: 'Integrity',
				text: 'It is imperative always to be honest and to behave in an ethical manner.',
			},
			{
				title: 'Transcendence',
				text: 'I believe that everything has a purpose and an impact beyond the tangible.',
			},
			{
				title: 'Respect',
				text: 'I value everybody who wants to take the path that leads to self-improvement.',
			},
		],
		philosophyOutro:
			'For me it is essential that my life and my profession go hand-in-hand and are mutually supportive.',
	},
	contact: {
		title: 'Contact | Sabina Dercole',
		heading: 'I would love to hear from you',
		honeypot: "Don't fill this out if you're human:",
		name: 'Name',
		namePlaceholder: 'Your name',
		lastName: 'Last name',
		lastNamePlaceholder: 'Your last name',
		email: 'Your email',
		emailPlaceholder: 'Your email address',
		message: 'Message',
		messagePlaceholder: 'Enter your message',
		submit: 'Submit',
	},
	success: {
		title: 'Message sent | Sabina Dercole',
		heading: 'Thank you!',
		text: 'Your message has been sent. I will get back to you as soon as possible.',
		back: 'Back to home',
	},
	workshops: {
		title: 'Workshops | Sabina D’Ercole',
		description: 'Workshops by Sabina D’Ercole.',
		eyebrow: 'Workshops',
		heading: 'Explore the workshops',
		discover: 'Discover the workshop',
		crea2027: {
			name: 'Create Your 2027',
			title: 'Create Your 2027 | Workshops | Sabina D’Ercole',
			description: 'Create Your 2027 workshop by Sabina D’Ercole.',
			open: 'Open the Create Your 2027 workshop',
		},
	},
	guides: {
		title: 'Guides | Sabina D’Ercole',
		description: 'Feng Shui guides by Sabina D’Ercole.',
		eyebrow: 'Guides',
		heading: 'Guides for a more harmonious space',
		text: 'Practical Feng Shui guidance is coming soon.',
	},
};

export default en;
