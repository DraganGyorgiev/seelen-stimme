import { msg } from '@lit/localize'
import AR from '../assets/Aura-Reading.webp'
import EH from '../assets/Energieheilung.webp'
import OZ from '../assets/Medialer-Uebungszirkel.webp'
import MB from '../assets/Mediale-Begleitung.webp'

export type DurationOption = {
	value: string
	label: string
	price: string
}

export type Service = {
	id: string
	title: string
	subtitle: string
	image: string
	description: string
	duration?: string
	price?: string
	durationOptions?: DurationOption[]
}

export function getServices(): Service[] {
	return [
		{
			id: 'ar',
			title: msg('Aura-Reading'),
			subtitle: msg('Sich und seine Mitmenschen tiefer verstehen.'),
			image: AR,
			description: msg('Aura-Reading basiert auf der Wahrnehmung des energetischen Feldes eines Menschen.'),
			duration: msg('60 Minuten'),
			price: msg('150 EUR'),
		},
		{
			id: 'oz',
			title: msg('Medialer Übungszirkel'),
			subtitle: msg('Gemeinsam üben und wachsen.'),
			image: OZ,
			description: msg(
				'Der mediale Übungszirkel bietet Raum, um die eigene Wahrnehmung zu schulen, sich auszutauschen und gemeinsam spirituell zu wachsen. Dieser Zirkel ist sowohl für Einsteiger als auch für Fortgeschrittene geeignet.',
			),
			duration: msg('90 Minuten'),
			price: msg('20 EUR'),
		},
		{
			id: 'eh',
			title: msg('Energieheilung'),
			subtitle: msg('Blockaden lösen und neue Kraft schöpfen.'),
			image: EH,
			description: msg('Bei der Energieheilung wird dein energetisches Gleichgewicht sanft harmonisiert, um innere Blockaden zu lösen und deine Selbstheilungskräfte zu aktivieren.'),
			duration: msg('60 Minuten'),
			price: msg('150 EUR'),
		},
		{
			id: 'mb',
			title: msg('Mediale Begleitung'),
			subtitle: msg('Klarheit und Impulse aus der Geistigen Welt.'),
			image: MB,
			description: msg('Die mediale Begleitung bietet dir Antworten, Impulse und Orientierung zu aktuellen Lebensfragen – empathisch, achtsam und lösungsorientiert.'),
			duration: msg('30 – 90 Minuten'),
			price: msg('ab 75 EUR'),
			durationOptions: [
				{ value: '30 Minuten', label: msg('30 Minuten'), price: '75 EUR' },
				{ value: '60 Minuten', label: msg('60 Minuten'), price: '150 EUR' },
				{ value: '90 Minuten', label: msg('90 Minuten'), price: '225 EUR' },
			],
		},
	]
}

export function findService(id: string | null) {
	return getServices().find((service) => service.id === id)
}

export function defaultService() {
	return getServices()[0]
}
