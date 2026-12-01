import type { Dict } from './es';

const it: Dict = {
	meta: {
		description:
			'Consulenza Feng Shui e architettura consapevole di Sabina D’Ercole a Londra.',
	},
	nav: {
		label: 'Navigazione principale',
		homeAria: 'Sabina D’Ercole — Home',
		logoAlt: 'Logo di Sabina D’Ercole',
		home: 'Home',
		services: 'Servizi',
		workshops: 'Workshop',
		architecture: 'Architettura',
		about: 'Chi sono',
		contact: 'Contatti',
		guides: 'Guide',
		allWorkshops: 'Tutti i workshop',
	},
	langPicker: {
		label: 'Lingua',
	},
	footer: {
		follow: 'Seguimi',
		goTo: (label) => `Vai alla pagina ${label}`,
		address: ['Notting Hill', 'Londra, Regno Unito.'],
		copyright: (year) => `© ${year} di Sabina D'Ercole.`,
	},
	common: {
		learnMore: 'Scopri di più',
		workTogether: 'Lavoriamo insieme',
	},
	home: {
		title: 'Consulenza Feng Shui di Sabina Dercole | Sabina Dercole',
		heroAlt:
			'Camera da letto serena dai toni naturali con una poltrona sospesa, piante e stampe a tratto',
		heroTitle: 'Armonizza il tuo spazio interiore ed esteriore',
		quote: '“Come in alto, così in basso; come dentro, così fuori.”',
		quoteSource: '— Il Kybalion',
		paths: {
			architecture: {
				title: 'Architettura',
				alt: 'Soggiorno luminoso con materiali naturali, piante e una morbida luce naturale',
			},
			personal: {
				title: 'Personale',
				alt: "Sabina D'Ercole sorridente su uno sfondo giallo caldo",
			},
			together: {
				alt: 'Planimetrie, campioni di materiali e tazze di tè su un tavolo di legno',
			},
		},
		fengShui: {
			lead: 'Il Feng Shui è un’arte e una scienza dell’osservazione.',
			text: 'L’obiettivo è creare ambienti armoniosi che uniscano l’energia di uno spazio e quella dei suoi abitanti, affinché possano godere di un’esistenza consapevole ed equilibrata.',
			alt: 'Persona che medita su un cuscino in una stanza serena, luminosa e piena di piante',
		},
		conscious: {
			title: 'Architettura Consapevole',
			alt: 'Vista dall’alto di un cortile minimalista con una passerella e uno specchio d’acqua',
			paragraphs: [
				'L’architettura e il design vengono sviluppati con cura e adattati ai tuoi obiettivi e alle tue esigenze, dando forma al tuo spazio e all’energia di chi lo vive.',
				'Dai forma al tuo spazio personale, crea la tua casa, rinnova il tuo luogo di lavoro.',
				'Con il Feng Shui posso modificare la distribuzione delle aree di uno spazio specifico o riadattare l’arredamento interno per sviluppare energie positive.',
				'Perché non riorganizzare il tuo ambiente?',
				'Richiedi una consulenza Feng Shui online personalizzata per creare insieme uno spazio speciale, in pochi semplici passi!',
			],
		},
		bio: {
			title: 'Bioarchitettura',
			alt: 'Rendering di un edificio sostenibile con terrazze verdi integrate nella facciata',
			paragraphs: [
				'L’Architettura Sostenibile, che ho studiato dopo la laurea, risponde alla necessità di affrontare le questioni ambientali attraverso l’architettura, generando un impatto positivo con la costruzione di edifici autosufficienti.',
				'In questo modo possiamo unire architettura, natura e persone affinché convivano in modo equilibrato.',
			],
		},
	},
	reviews: {
		label: 'Recensioni dei clienti',
		slideLabel: (current, total) => `Recensione ${current} di ${total}`,
		dotLabel: (index) => `Vai alla recensione ${index}`,
		items: [
			{
				alt: 'Donna sorridente che lavora al portatile a una scrivania con un vaso di fiori secchi',
				quote:
					'Ora che conosco il mio min gua sento di fluire più facilmente nella mia vita personale e professionale.',
				context: 'L’energia dalla mia parte',
			},
			{
				alt: 'Camera da letto boho con una poltrona pavone in rattan, baldacchino color senape e cappelli di paglia alla parete',
				quote:
					'Abbiamo sentito una vera differenza nel nostro spazio, che si è trasmessa anche al nostro rapporto come famiglia.',
				context: 'Un cambiamento nello spazio e nel sentire',
			},
			{
				alt: 'Sala da pranzo in festa con un albero di Natale, parete rosa materica e una tavola di legno apparecchiata',
				quote:
					'È stato bellissimo applicare il feng shui alla nostra cena di Natale e vedere come si percepiva l’ambiente.',
				context: 'Un Natale indimenticabile',
			},
		],
	},
	services: {
		title: 'Consulenza Feng Shui esperta per privati e aziende | Sabina Dercole',
		heroAlt: 'Mano che disegna con una penna su una planimetria accanto a un portatile',
		heading: 'Servizi',
		personalTitle: 'Feng Shui Personale',
		offer: 'Ti offro:',
		offerings: [
			{
				title: 'Min Gua',
				text: 'Lo studio del feng shui a livello personale, che può essere sviluppato attraverso la consulenza.',
			},
			{
				title: 'Micro Feng Shui',
				text: 'Un calcolo delle tue direzioni personali specifiche (definite come i gradi di una bussola) che indica i tuoi orientamenti migliori.',
			},
			{
				title: 'Branding',
				text: 'Uno studio su misura della migliore immagine possibile per la tua attività, basato sui principi del feng shui.',
			},
		],
		architectureTitle: 'Architettura Feng Shui',
		architectureText: 'Zai Gua Ba-Zai, San He, Hou Tian Ba-Gua, progetti di architettura e altro.',
		architectureAlt: 'Esterno di una moderna casa bianca dalle linee pulite con un prato verde',
		projectTitle: 'Raccontami di più sul tuo progetto',
		projectText:
			'Sono disponibile a partecipare a diversi progetti in cui la saggezza del feng shui possa essere utile. Raccontami cosa hai in mente e ti aiuterò, attraverso il feng shui, a ottenere il massimo dall’energia e a farla fluire meglio per te.',
		getInTouch: 'Contattami',
		ratingLabel: 'Valutazione di cinque stelle',
		testimonials: [
			'È stato bellissimo applicare il feng shui alla nostra cena di Natale e vedere come si percepiva l’ambiente.',
			'Abbiamo sentito una vera differenza nel nostro spazio, che si è trasmessa anche al nostro rapporto come famiglia.',
		],
	},
	architecture: {
		title: 'Architettura Feng Shui | Sabina Dercole',
		heroAlt: 'Disegno architettonico classico a inchiostro di una scala curva in pianta e in alzato',
		heading: 'Architettura',
		studyTitle: 'Studio Feng Shui',
		studyAlt: 'Contesto urbano attorno a una casa: strade, edifici e strutture circostanti',
		studyText:
			'La Scuola della Forma, in cui si osserva l’influenza del Qí sulla casa: strade, edifici, dintorni e strutture determinanti (ad es. antenne telefoniche, fabbriche, cimiteri, autostrade).',
		baZhaiAlt: 'Schema di bussola feng shui con gli otto orientamenti evidenziati in colori diversi',
		baZhaiText:
			'Individuare gli 8 orientamenti ci permette di calcolare il trigramma a cui appartiene la casa e quali sono i suoi 8 palazzi: 4 favorevoli e 4 sfavorevoli.',
	},
	about: {
		title: 'Chi sono | Sabina Dercole',
		heading: 'Chi sono',
		portraitAlt: "Ritratto di Sabina D'Ercole, consulente feng shui e architetta",
		bio: [
			'Più di dieci anni fa ho iniziato un viaggio alla scoperta di me stessa attraverso diverse esperienze e studi. Ho dedicato molta attenzione alla ricerca di un equilibrio nel rapporto tra le persone e la natura.',
			'Terminati gli studi di architettura ho deciso di andare a Roma, la città dell’arte e della bellezza, dove ho conseguito un master in edilizia sostenibile.',
			'Cercavo di arrivare a una forma di architettura capace di preservare le energie rinnovabili del pianeta.',
			'Grazie al mio impegno costante per andare oltre gli approcci strettamente estetici e funzionali, mi sono sentita ispirata a integrare l’architettura sostenibile con il mio amore per l’armonia e la bellezza.',
			'Sento di aver raggiunto questa integrazione grazie al Feng Shui, che mi permette di creare spazi personalizzati in cui le persone possono vivere pace e benessere e condurre una vita prospera e appagante.',
			'Ti offro un’attenzione personalizzata come professionista dell’architettura sostenibile unita alla cultura del Feng Shui, per aiutarti a realizzare i tuoi desideri e a creare uno spazio unico e sostenibile in cui vivere in armonia sia la tua priorità.',
		],
		studiesTitle: 'I miei studi',
		studies: [
			{ title: 'Architetta', detail: 'I.U.P.S.M. — Venezuela' },
			{
				title: 'Master in Architettura Sostenibile e Risparmio Energetico',
				detail: 'Università La Sapienza — Roma — Italia',
			},
			{
				title: 'Feng Shui per Architetti',
				detail: 'Xing Shi Pai — FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Stelle Volanti',
				detail: 'FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Ba-zi Suan Ming',
				detail: 'FengShui Roma Architecture & Design School — Roma — Italia',
			},
			{
				title: 'Stelle Volanti Avanzate',
				detail: 'Feng Shui for Environmental Designers — FSED — Online',
			},
			{
				title: 'Feng Shui per lo Sviluppo Immobiliare',
				detail: 'European College of Feng Shui — Roma — Italia',
			},
			{
				title: 'L’uso corretto dei sistemi Feng Shui nella consulenza professionale',
				detail:
					'European College of Feng Shui (ECOFS) Berlino e Sydney, e FengShui Roma Architecture & Design School — Online',
			},
		],
		workTitle: 'Il mio lavoro',
		work: [
			'Mi sono occupata di diversi ambiti del design e dell’architettura:',
			'Ho lavorato come architetta presso Cucine Berloni, come designer di gioielli presso Picaza e come architetta indipendente nella progettazione di abitazioni e attività commerciali.',
			'Ho inoltre partecipato a vari progetti di interior design, mentre negli ultimi due anni mi sono dedicata esclusivamente alla consulenza Feng Shui applicata all’architettura e al branding, e come strumento per approfondire la conoscenza di sé.',
		],
		workAlt: "Sabina D'Ercole all'ingresso di una colorata casa a schiera",
		philosophyTitle: 'La mia filosofia',
		philosophyIntro: 'Questi sono i principi e i valori che compongono la mia filosofia personale:',
		philosophy: [
			{
				title: 'Integrità',
				text: 'È fondamentale essere sempre onesti e comportarsi in modo etico.',
			},
			{
				title: 'Trascendenza',
				text: 'Credo che ogni cosa abbia uno scopo e un impatto che va oltre il tangibile.',
			},
			{
				title: 'Rispetto',
				text: 'Apprezzo tutte le persone che vogliono intraprendere il cammino della crescita personale.',
			},
		],
		philosophyOutro:
			'Per me è essenziale che la mia vita e la mia professione vadano di pari passo e si sostengano a vicenda.',
	},
	contact: {
		title: 'Contatti | Sabina Dercole',
		heading: 'Mi farebbe piacere sentirti',
		honeypot: 'Non compilare questo campo se sei una persona:',
		name: 'Nome',
		namePlaceholder: 'Il tuo nome',
		lastName: 'Cognome',
		lastNamePlaceholder: 'Il tuo cognome',
		email: 'La tua email',
		emailPlaceholder: 'Il tuo indirizzo email',
		message: 'Messaggio',
		messagePlaceholder: 'Scrivi il tuo messaggio',
		submit: 'Invia',
	},
	success: {
		title: 'Messaggio inviato | Sabina Dercole',
		heading: 'Grazie!',
		text: 'Il tuo messaggio è stato inviato. Ti risponderò il prima possibile.',
		back: 'Torna alla home',
	},
	workshops: {
		title: 'Workshop | Sabina D’Ercole',
		description: 'Workshop di Sabina D’Ercole.',
		eyebrow: 'Workshop',
		heading: 'Scopri i workshop',
		discover: 'Scopri il workshop',
		crea2027: {
			name: 'Crea il tuo 2027',
			title: 'Crea il tuo 2027 | Workshop | Sabina D’Ercole',
			description: 'Workshop Crea il tuo 2027 di Sabina D’Ercole.',
			open: 'Apri il workshop Crea il tuo 2027',
		},
	},
	guides: {
		title: 'Guide | Sabina D’Ercole',
		description: 'Guide di Feng Shui di Sabina D’Ercole.',
		eyebrow: 'Guide',
		heading: 'Guide per uno spazio più armonioso',
		text: 'Presto troverai qui consigli pratici di Feng Shui.',
	},
};

export default it;
