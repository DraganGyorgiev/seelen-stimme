import { msg } from '@lit/localize'
import MedialeAusbildung from '../assets/Mediale-Ausbildung.webp'

export type TrainingModule = {
	number: number
	title: string
	summary: string
	highlight?: string
}

export type TrainingBlock = {
	number: number
	id: string
	rangeLabel: string
	title: string
	overview: string
	modules: TrainingModule[]
}

export type TrainingAudience = {
	title: string
	description: string
}

export type TrainingPaceOption = {
	id: string
	value: string
	title: string
	schedule: string
	description: string
}

export type TrainingSessionStep = {
	duration: string
	title: string
	description: string
}

export type TrainingHighlight = {
	label: string
	value: string
	detail: string
}

export type TrainingIntroOffer = {
	badge: string
	price: string
	savingsBadge: string
	description: string
}

export type TrainingProgram = {
	id: string
	introId: string
	introOptionTitle: string
	introPriceLabel: string
	image?: string
	imageAlt?: string
	badge: string
	title: string
	subtitle: string
	teaserDescription: string
	introParagraphs: string[]
	primaryCtaLabel: string
	durationSummary: string
	regularPrice: string
	numericPrice: string
	priceIncludes: string
	scarcityNote: string
	introOffer?: TrainingIntroOffer
	priceLabel: string
	audiencesTitle: string
	audiencesIntro: string
	audiences: TrainingAudience[]
	highlights: TrainingHighlight[]
	certificateNote: string
	paceOptions: TrainingPaceOption[]
	sessionSteps: TrainingSessionStep[]
	sessionNote: string
	legalDisclaimer: string
	blocks: TrainingBlock[]
}

export type TrainingOfferingMatch = {
	training: TrainingProgram
	isIntroCall: boolean
	optionId: string
	title: string
	priceLabel: string
}

export function getTrainings(): TrainingProgram[] {
	return [
		{
			id: 'ma',
			introId: 'ma-intro',
			introOptionTitle: msg('Kostenloses Kennenlerngespräch (Mediale Ausbildung)'),
			introPriceLabel: msg('0 EUR (Kostenloses Kennenlerngespräch)'),
			image: MedialeAusbildung,
			imageAlt: msg('Aquarell-Illustration zweier Personen im vertrauensvollen 1:1-Gespräch mit warmem Licht'),
			badge: msg('100 % persönlicher 1:1-Einzelunterricht · Online · Mit Zertifikat'),
			title: msg('Mediale Ausbildung im 1:1-Einzelunterricht'),
			subtitle: msg('Entfalte und vertiefe deine Hellsinne – für jeden offen, praxisnah und in deinem eigenen Tempo.'),
			teaserDescription: msg('In meiner zertifizierten 25-teiligen Einzelausbildung hole ich dich genau dort ab, wo du geradestehst – egal ob Einsteiger oder Fortgeschrittener. Im persönlichen 1:1-Unterricht via Zoom oder WhatsApp entwickeln wir deine Wahrnehmung, sichere Jenseitskontakte und ethische Praxis Schritt für Schritt – für dein persönliches Wachstum oder die Begleitung anderer Menschen.'),
			introParagraphs: [
				msg('Du spürst, dass da mehr ist als das Sichtbare? Vielleicht stehst du noch ganz am Anfang und möchtest deine Intuition sowie deine Hellsinne entdecken – oder du hast bereits erste Erfahrungen gesammelt und wünschst dir jetzt ein klares Fundament, mehr Sicherheit und tiefe Praxis im Jenseitskontakt sowie in der medialen Arbeit.'),
				msg('In meiner zertifizierten medialen Einzelausbildung hole ich dich genau dort ab, wo du geradestehst. Durch den persönlichen 1:1-Einzelunterricht via Zoom oder WhatsApp richtet sich die Ausbildung an jeden – ganz egal, ob Neuling, feinfühliger Suchender oder bereits Fortgeschrittener, der seine Wahrnehmung schärfen und professionalisieren möchte – ob für dein eigenes persönliches Wachstum im Alltag oder für die Begleitung anderer Menschen.'),
			],
			primaryCtaLabel: msg('Kostenloses Kennenlerngespräch vereinbaren'),
			durationSummary: msg('25 Module à 60 Min. (6 oder 12 Monate)'),
			regularPrice: msg('2.500 €'),
			numericPrice: '2500',
			priceIncludes: msg('für alle 25 Einzelmodule inkl. Live-Praxis, persönlicher 1:1-Begleitung und Zertifikat'),
			scarcityNote: msg('Da ich im reinen 1:1-Einzelunterricht arbeite, kann ich immer nur eine begrenzte Anzahl an Ausbildungsplätzen gleichzeitig vergeben.'),
			// Comment out `introOffer` once the first 3 introductory spots are filled:
			introOffer: {
				badge: msg('Besonderes Einführungsangebot'),
				price: msg('2.250 €'),
				savingsBadge: msg('10 % Rabatt – du sparst 250 €'),
				description: msg('Die ersten 3 Anmeldungen erhalten 10 % Rabatt! Damit sicherst du dir die komplette 1:1-Ausbildung zum Einführungspreis von nur 2.250 € (du sparst 250 €).'),
			},
			priceLabel: msg('2.500 EUR (Einführungsangebot: 2.250 EUR)'),
			audiencesTitle: msg('Für wen ist diese Ausbildung geeignet?'),
			audiencesIntro: msg('Diese Ausbildung ist für jeden geeignet, der seinen medialen Weg ehrlich, geerdet und praxisnah gehen möchte:'),
			audiences: [
				{
					title: msg('Für Einsteiger'),
					description: msg('Du hast noch keine Vorkenntnisse? Kein Problem – wir bauen deine Wahrnehmung Schritt für Schritt und leicht verständlich auf.'),
				},
				{
					title: msg('Für Fortgeschrittene & Praktizierende'),
					description: msg('Du bringst schon Vorwissen oder erste Erfahrungen mit? Im 1:1-Unterricht vertiefen wir gezielt Beweisführung, inneren Fokus, Abgrenzung und Sitzungssicherheit.'),
				},
				{
					title: msg('Für alle, die persönliche Begleitung suchen'),
					description: msg('Keine anonymen Gruppen, sondern volle Aufmerksamkeit und individuelle Anpassung an dein persönliches Tempo und deine Hellsinne.'),
				},
			],
			highlights: [
				{
					label: msg('Umfang'),
					value: msg('25 Praxis-Module'),
					detail: msg('25 aufeinander aufbauende, praxisorientierte Module (jeweils 60 Minuten).'),
				},
				{
					label: msg('Format'),
					value: msg('100 % 1:1 Online'),
					detail: msg('100 % persönlicher 1:1-Einzelunterricht online via Zoom oder WhatsApp.'),
				},
				{
					label: msg('Ausbildungsdauer'),
					value: msg('6 oder 12 Monate'),
					detail: msg('Wähle flexibel zwischen Option A (6 Monate) oder Option B (12 Monate).'),
				},
				{
					label: msg('Abschluss'),
					value: msg('Mit Zertifikat'),
					detail: msg('Offizielles Ausbildungszertifikat nach allen 25 Modulen & begleitetem Abschluss-Jenseitskontakt.'),
				},
			],
			certificateNote: msg('Nach erfolgreichem Abschluss aller 25 Module und deines begleiteten Abschluss-Jenseitskontakts erhältst du dein offizielles Ausbildungszertifikat, das deine mediale Ausbildung bestätigt.'),
			paceOptions: [
				{
					id: 'option-a',
					value: 'Option A: 6 Monate (ca. 1 Sitzung pro Woche)',
					title: msg('Option A: 6 Monate'),
					schedule: msg('ca. 1 Sitzung pro Woche'),
					description: msg('In der Regel 1 Sitzung pro Woche inkl. kleinem Puffer für Urlaub oder Pausen.'),
				},
				{
					id: 'option-b',
					value: 'Option B: 12 Monate (entspannter 2-Wochen-Rhythmus)',
					title: msg('Option B: 12 Monate'),
					schedule: msg('entspannter Rhythmus'),
					description: msg('Mit entspanntem Rhythmus und viel Raum zum Integrieren zwischen den Sitzungen.'),
				},
			],
			sessionSteps: [
				{
					duration: msg('5 Min.'),
					title: msg('Ankommen & Rückblick'),
					description: msg('Kurzes Einchecken und Besprechen deiner Erfahrungen aus der Wochenübung.'),
				},
				{
					duration: msg('15 Min.'),
					title: msg('Theorie-Input'),
					description: msg('Kompaktes, bodenständiges Hintergrundwissen zum jeweiligen Modulthema.'),
				},
				{
					duration: msg('30 Min.'),
					title: msg('Live-Praxis (2 Runden)'),
					description: msg('Praktisches Üben im geschützten 1:1-Rahmen – mit gezielten Wahrnehmungs-, Reading- und Jenseitskontakt-Übungen.'),
				},
				{
					duration: msg('10 Min.'),
					title: msg('Erdung & Wochenaufgabe'),
					description: msg('Bewusstes Abschließen, Reflexion und eine alltagstaugliche Übung zum Vertiefen.'),
				},
			],
			sessionNote: msg('Besonderheit in Modul 24: Für deinen begleiteten Abschluss-Jenseitskontakt inklusive ausführlichem Mentoring-Feedback sind volle 60 Minuten Praxis eingeplant.'),
			legalDisclaimer: msg('Meine mediale Ausbildung dient der persönlichen und spirituellen Weiterentwicklung sowie der Schulung der eigenen Wahrnehmung. Sie ersetzt keine ärztliche, psychotherapeutische oder medizinische Ausbildung bzw. Behandlung. Es werden keine Diagnosen gestellt und keine Heilversprechen abgegeben.'),
			blocks: [
				{
					number: 1,
					id: 'block-1',
					rangeLabel: msg('Module 1–5'),
					title: msg('Fundament & Energetische Basis'),
					overview: msg('Wir aktivieren und überprüfen deine Hellsinne (Hellsehen, Hellhören, Hellfühlen, Hellwissen), üben sanften energetischen Schutz und Erdung, erspüren das menschliche Energiefeld (Aura), trainieren fokussierte Konzentration (inklusive theoretischer Einführung in Bewusstseinszustände und Trance) und lesen erste Energien über Gegenstände (Psychometrie).'),
					modules: [
						{
							number: 1,
							title: msg('Einführung & Aktivierung der Hellsinne'),
							summary: msg('Kennenlernen von Hellsehen, Hellhören, Hellfühlen und Hellwissen – und herausfinden, über welchen Kanal deine Wahrnehmung am natürlichsten anspringt.'),
						},
						{
							number: 2,
							title: msg('Erdung, Energetischer Schutz & Ethik-Basis'),
							summary: msg('Warum Erdung immer vor dem Schutz steht, wie gesunde Abgrenzung ohne Angst gelingt und welche ethischen Grundsätze jede seriöse Arbeit tragen.'),
						},
						{
							number: 3,
							title: msg('Das menschliche Energiefeld (Aura-Wahrnehmung)'),
							summary: msg('Aufbau der Aura verstehen und Energiefelder entspannt über Bauchgefühl, Wärme und innere Stimmungsbilder wahrnehmen.'),
						},
						{
							number: 4,
							title: msg('Fokussierte Konzentration & Bewusstseinszustände'),
							summary: msg('Innere Stille und fokussierten Empfangsmodus trainieren – inklusive theoretischer Einführung in Bewusstseinszustände und Trance.'),
						},
						{
							number: 5,
							title: msg('Psychometrie – Energie von Gegenständen lesen'),
							summary: msg('Über persönliche Gegenstände gespeicherte Stimmungen, Charakterzüge und Geschichten erspüren und erste Eindrücke frei aussprechen.'),
						},
					],
				},
				{
					number: 2,
					id: 'block-2',
					rangeLabel: msg('Module 6–10'),
					title: msg('Sensitivität & Das Lesen von Energie'),
					overview: msg('Du lernst, strukturierte Aura-Readings zu geben, trainierst Fernwahrnehmung (Remote Viewing), beschäftigst dich mit feinstofflicher Chakra-Wahrnehmung, entschlüsselst deine eigene mediale Bildersprache und festigst klare ethische Grenzen für jede Sitzung.'),
					modules: [
						{
							number: 6,
							title: msg('Strukturiertes Aura-Reading'),
							summary: msg('Aufbau eines klaren, wertschätzenden Aura-Readings anhand von drei Leitfragen: Stärken, aktuelles Thema und nächster Entwicklungsschritt.'),
						},
						{
							number: 7,
							title: msg('Fernwahrnehmung & Remote Viewing'),
							summary: msg('Erleben, warum Energie keinen räumlichen Abstand kennt, und unbekannte Räume von ersten groben Eindrücken bis zu feinen Details beschreiben.'),
						},
						{
							number: 8,
							title: msg('Chakra-Wahrnehmung & Energetische Balance'),
							summary: msg('Die sieben Hauptchakren und ihre Lebensthemen feinstofflich wahrnehmen und sanfte, alltagstaugliche Impulse ohne Diagnosen ableiten.'),
						},
						{
							number: 9,
							title: msg('Symbole & die eigene mediale Bildersprache'),
							summary: msg('Aufbau deines persönlichen Symbol-Wörterbuchs und Übersetzen innerer Bildwelten in klare, mutmachende Botschaften.'),
						},
						{
							number: 10,
							title: msg('Grenzüberschreitung vs. Ethik im Reading'),
							summary: msg('Mitfühlend, aber klar in der eigenen Verantwortung bleiben – ohne Entscheidungen abzunehmen oder Gesundheits- und Zukunftsprognosen abzugeben.'),
						},
					],
				},
				{
					number: 3,
					id: 'block-3',
					rangeLabel: msg('Module 11–15'),
					title: msg('Kontaktaufnahme zur Geistigen Welt'),
					overview: msg('Wir tauchen tief in das kraftvolle „Sitting in the Power“ ein. Du begegnest deinem persönlichen Geistführer (Guide), lernst mit ihm im Alltag zusammenzuarbeiten, feinstoffliche Energien sicher zu unterscheiden und behutsam das Tor für deinen Jenseitskontakt zu öffnen – und wieder sauber zu schließen.'),
					modules: [
						{
							number: 11,
							title: msg('Der „Sitting in the Power“-Zustand'),
							summary: msg('Die eigene Seelenkraft in ruhiger Meditation ausdehnen und eine stabile, hohe Schwingung aufbauen, ohne etwas zu erzwingen.'),
						},
						{
							number: 12,
							title: msg('Begegnung mit dem Geistführer (Guide)'),
							summary: msg('Die subtile Signatur deines persönlichen Geistführers kennenlernen und echte geistige Impulse zuverlässig von eigenem Wunschdenken unterscheiden.'),
						},
						{
							number: 13,
							title: msg('Zusammenarbeit mit dem Geistführer im Alltag'),
							summary: msg('Geistige Eindrücke und Bilder in klare, verständliche und alltagstaugliche Orientierungshilfen zu realen Lebensfragen übersetzen.'),
						},
						{
							number: 14,
							title: msg('Unterscheidung feinstofflicher Energien'),
							summary: msg('Verschiedene Energien – etwa Mensch, Tier, Geistführer oder hohe lichtvolle Ebenen – in ihrer Qualität, Dichte und Anmutung sicher zuordnen.'),
						},
						{
							number: 15,
							title: msg('Das Tor öffnen – Der erste Jenseitskontakt'),
							summary: msg('Behutsamer Ablauf eines Jenseitskontakts: Präsenz einladen, erste Eindrücke wahrnehmen, dankbar verabschieden und das Energiefeld wieder sauber schließen.'),
							highlight: msg('Meilenstein'),
						},
					],
				},
				{
					number: 4,
					id: 'block-4',
					rangeLabel: msg('Module 16–20'),
					title: msg('Evidentielle Jenseitskontakte & Beweisführung'),
					overview: msg(
						'Hier wird deine Arbeit greifbar und klar: Du übst, eindeutige Beweise aus der Geistigen Welt zu empfangen, den roten Faden auch bei Unsicherheit ruhig zu halten, tröstende und stärkende Botschaften liebevoll zu überbringen, mehrere Kontakte sauber zu trennen und über inspiriertes (mediales) Schreiben in den Fluss zu kommen.',
					),
					modules: [
						{
							number: 16,
							title: msg('Evidentielle Medialität – Die Beweiskette'),
							summary: msg('Konkrete, überprüfbare Details zu Charakter, Vorlieben, Erinnerungen und Lebensumfeld strukturiert empfangen, bevor die Botschaft folgt.'),
						},
						{
							number: 17,
							title: msg('Den roten Faden im Jenseitskontakt halten'),
							summary: msg('Auch bei Unsicherheit ruhig und souverän bleiben und den Kanal entspannt über einen anderen Hellsinn neu justieren.'),
						},
						{
							number: 18,
							title: msg('Tröstende & stärkende Botschaften überbringen'),
							summary: msg('Persönliche Herzensbotschaften liebevoll, ruhig und wertfrei formulieren, sodass sie Trost und innere Stärke schenken.'),
						},
						{
							number: 19,
							title: msg('Mehrere Kontakte sauber trennen (Double-Link)'),
							summary: msg('Den Überblick behalten und Energien klar voneinander abgrenzen, wenn sich während einer Sitzung mehr als eine verstorbene Person zeigt.'),
						},
						{
							number: 20,
							title: msg('Inspiriertes (mediales) Schreiben'),
							summary: msg('In ruhiger Entspannung im freien Schreibfluss Impulse aus der Geistigen Welt empfangen, ohne Sätze im Kopf vorzuformulieren.'),
						},
					],
				},
				{
					number: 5,
					id: 'block-5',
					rangeLabel: msg('Module 21–25'),
					title: msg('Medialität, Professionalität & Jenseitskontakt-Abschluss'),
					overview: msg('Du vertiefst deine mediale Präsenz, erhältst einen fundierten Überblick über Trance-Medialität und ihre Techniken, lernst den souveränen Umgang mit herausfordernden oder emotional intensiven Sitzungen und rundest deine Ausbildung mit deinem begleiteten Abschluss-Jenseitskontakt ab. Nach dem gemeinsamen Ethik- & Praxischeck erhältst du dein Zertifikat und einen persönlichen Ausblick für deinen weiteren Weg.'),
					modules: [
						{
							number: 21,
							title: msg('Vertiefung deiner medialen Präsenz'),
							summary: msg('Deine Wahrnehmung weiter verfeinern, Stabilität in der Verbindung halten und deiner eigenen medialen Führung noch tiefer vertrauen.'),
						},
						{
							number: 22,
							title: msg('Überblick über Trance-Medialität & ihre Techniken'),
							summary: msg('Fundierter Überblick über die verschiedenen Formen, Bewusstseinsebenen und Techniken der Trance-Medialität im Vergleich zur mentalen Medialität.'),
						},
						{
							number: 23,
							title: msg('Umgang mit herausfordernden oder emotionalen Sitzungen'),
							summary: msg('In herausfordernden, skeptischen oder emotional intensiven Momenten ruhig bleiben, klare Grenzen wahren und einfühlsam begleiten.'),
						},
						{
							number: 24,
							title: msg('Begleiteter Abschluss-Jenseitskontakt (60 Min.)'),
							summary: msg('Durchführung deines zusammenhängenden, begleiteten Abschluss-Jenseitskontakts mit wertschätzendem Mentoring-Feedback.'),
							highlight: msg('60 Min. Live-Praxis'),
						},
						{
							number: 25,
							title: msg('Ethik- & Praxischeck, Zertifikat & persönlicher Ausblick'),
							summary: msg('Gemeinsamer Ethik- & Praxischeck zum Abschluss, feierliche Übergabe deines Ausbildungszertifikats und ein persönlicher Ausblick für deinen weiteren Weg.'),
							highlight: msg('Zertifikat'),
						},
					],
				},
			],
		},
	]
}

export function findTraining(id: string | null) {
	return getTrainings().find((training) => training.id === id)
}

export function findTrainingOffering(id: string | null): TrainingOfferingMatch | undefined {
	if (!id) return undefined

	for (const training of getTrainings()) {
		if (id === training.introId) {
			return {
				training,
				isIntroCall: true,
				optionId: training.introId,
				title: training.introOptionTitle,
				priceLabel: training.introPriceLabel,
			}
		}
		if (id === training.id) {
			return {
				training,
				isIntroCall: false,
				optionId: training.id,
				title: training.title,
				priceLabel: training.priceLabel,
			}
		}
	}

	return undefined
}