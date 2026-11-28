import { msg } from '@lit/localize'

export type FaqEntry = {
	question: string
	answer: string
	teaserOrder?: number
}

export type FaqTopic = {
	id: string
	label: string
	entries: FaqEntry[]
}

export function getFaqTopics(): FaqTopic[] {
	return [
		{
			id: 'ablauf',
			label: msg('Ablauf & Organisation'),
			entries: [
				{
					question: msg('Wie vereinbare ich einen Termin?'),
					answer: msg(
						'Schreib mir über das Kontaktformular, per E-Mail oder direkt über WhatsApp und nenne mir die gewünschte Leistung. Ich melde mich mit möglichen Terminen bei dir zurück.',
					),
				},
				{
					teaserOrder: 1,
					question: msg('Wie finden die Sitzungen statt – online oder vor Ort?'),
					answer: msg(
						'Die Sitzungen und der Übungszirkel finden bequem online statt, sodass du ganz entspannt von zu Hause aus teilnehmen kannst. Wenn du aus der Nähe kommst und dir einen Termin vor Ort wünschst, sprich mich bei deiner Anfrage gerne darauf an.',
					),
				},
				{
					question: msg('In welcher Sprache finden die Sitzungen statt?'),
					answer: msg(
						'Die Sitzungen finden auf Deutsch oder auf Englisch statt. Sag mir bei der Terminanfrage einfach, was dir lieber ist.',
					),
				},
				{
					teaserOrder: 4,
					question: msg('Wie und wann bezahle ich?'),
					answer: msg(
						'Die Bezahlung erfolgt vor der Sitzung über die Zahlungsmethode, die wir gemeinsam vereinbaren. Die Details bekommst du von mir, sobald der Termin feststeht.',
					),
				},
				{
					teaserOrder: 3,
					question: msg('Muss ich mich auf die Sitzung vorbereiten?'),
					answer: msg(
						'Nein. Du brauchst nichts vorzubereiten und nichts mitzubringen. Sorge nur dafür, dass du während der Sitzung ungestört bist und eine stabile Internetverbindung hast.\n\nWenn du magst, kannst du dir vorher Fragen notieren – nötig ist das aber nicht.',
					),
				},
				{
					question: msg('Darf ich mir während der Sitzung Notizen machen?'),
					answer: msg(
						'Ja, sehr gerne. Viele Klientinnen und Klienten schreiben sich wichtige Impulse während oder direkt nach der Sitzung auf. Bitte hab Verständnis, dass Video- oder Tonaufzeichnungen nur nach vorheriger Absprache möglich sind.',
					),
				},
				{
					question: msg('Was ist, wenn ich während der Sitzung sehr emotional werde?'),
					answer: msg(
						'Das ist völlig in Ordnung und kommt häufig vor. Wir machen so lange Pause, wie du brauchst, und du bestimmst das Tempo. Es gibt nichts, was du „richtig“ machen musst.',
					),
				},
				{
					question: msg('Kann ich einen Termin verschieben oder absagen?'),
					answer: msg(
						'Ja. Bitte sage mindestens 24 Stunden vorher per E-Mail ab, dann finden wir einen neuen Termin. Bei kurzfristigeren Absagen wird der volle Preis der gebuchten Leistung als Ausfallgebühr fällig – die Details stehen in den AGB.',
					),
				},
			],
		},
		{
			id: 'angebote',
			label: msg('Leistungen & Auswahl'),
			entries: [
				{
					teaserOrder: 2,
					question: msg('Ich bin unsicher, welche Leistung gerade zu mir passt. Was kann ich tun?'),
					answer: msg(
						'Schreib mir einfach kurz über das Kontaktformular oder per WhatsApp, worum es dir geht. Wir schauen dann gemeinsam und ganz unverbindlich, welche Begleitung in deiner aktuellen Situation am sinnvollsten ist.',
					),
				},
				{
					question: msg('Brauche ich Vorkenntnisse für den medialen Übungszirkel?'),
					answer: msg(
						'Nein, überhaupt nicht. Der Übungszirkel ist sowohl für neugierige Einsteiger als auch für Fortgeschrittene offen. Du wirst Schritt für Schritt begleitet und übst in einer wertschätzenden, geschützten Gruppe.',
					),
				},
				{
					question: msg('Wie oft ist eine Sitzung oder Energieheilung sinnvoll?'),
					answer: msg(
						'Das entscheidest immer du selbst nach deinem eigenen Gefühl. Manchmal reicht schon ein einzelner Termin für einen klaren Impuls, manchmal tut eine Begleitung über mehrere Sitzungen gut. Es gibt keinerlei Verpflichtung zu Folgeterminen.',
					),
				},
				{
					question: msg('Kann ich eine Sitzung für eine andere Person buchen?'),
					answer: msg(
						'Eine Sitzung setzt immer das eigene Einverständnis und die Offenheit der teilnehmenden Person voraus. Du kannst mein Angebot gerne weiterempfehlen – die Terminvereinbarung und Teilnahme sollte aber immer freiwillig durch die Person selbst erfolgen.',
					),
				},
			],
		},
		{
			id: 'vertrauen',
			label: msg('Vertraulichkeit & Rahmen'),
			entries: [
				{
					question: msg('Bleiben unsere Gespräche vertraulich?'),
					answer: msg(
						'Ja, selbstverständlich. Alles, was du vor, während und nach einer Sitzung mit mir teilst, bleibt streng vertraulich in einem geschützten Rahmen.',
					),
				},
				{
					question: msg('Ersetzt eine Sitzung eine ärztliche oder therapeutische Behandlung?'),
					answer: msg(
						'Nein. Meine Arbeit dient der spirituellen und persönlichen Begleitung. Sie ersetzt keine medizinische, psychologische oder psychotherapeutische Diagnose oder Behandlung.',
					),
				},
				{
					question: msg('Gibt es ein Mindestalter für die Teilnahme?'),
					answer: msg('Meine Angebote richten sich grundsätzlich an volljährige Personen ab 18 Jahren.'),
				},
			],
		},
	]
}

export function getTeaserFaqs(): FaqEntry[] {
	return getFaqTopics()
	.flatMap((topic) => topic.entries)
	.filter((entry): entry is FaqEntry & { teaserOrder: number } => entry.teaserOrder !== undefined)
	.sort((a, b) => a.teaserOrder - b.teaserOrder)
}