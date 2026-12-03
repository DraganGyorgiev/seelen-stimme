import { msg } from '@lit/localize'
import { getLocale, localizedPath, stripLocale, type Locale } from '../i18n/locale.ts'

const siteOrigin = 'https://seelen-stimme.at'

type PageMeta = { title: string; description: string }

export function getPageMeta(): Record<string, PageMeta> {
	return {
		'/': {
			title: msg('Seelen-Stimme – Stefana Gyorgiev'),
			description: msg(
				'Stefana Gyorgiev begleitet dich medial und einfühlsam: Aura-Reading, Medialer Übungszirkel, Energieheilung und mediale Begleitung.',
			),
		},
		'/about': {
			title: msg('Über mich – Seelen-Stimme'),
			description: msg('Wie ich zur medialen Arbeit gekommen bin: mein Weg als spirituelle Begleiterin.'),
		},
		'/services': {
			title: msg('Leistungen – Seelen-Stimme'),
			description: msg(
				'Aura-Reading, Medialer Übungszirkel, Energieheilung und mediale Begleitung – mit Dauer und Preisen.',
			),
		},
		'/trainings': {
			title: msg('Ausbildungen – Seelen-Stimme'),
			description: msg(
				'Zertifizierte mediale Ausbildung im 1:1-Einzelunterricht online: 25 Praxis-Module für Einsteiger & Fortgeschrittene in 6 oder 12 Monaten.',
			),
		},
		'/faq': {
			title: msg('Häufig gestellte Fragen – Seelen-Stimme'),
			description: msg(
				'Antworten auf häufige Fragen rund um Ablauf, Vorbereitung, Bezahlung und Rahmenbedingungen deiner Sitzung bei Seelen-Stimme.',
			),
		},
		'/contact': {
			title: msg('Kontakt & Terminanfrage – Seelen-Stimme'),
			description: msg(
				'Sende eine unverbindliche Terminanfrage für Aura-Reading, Medialer Übungszirkel, Energieheilung, mediale Begleitung oder Ausbildungen.',
			),
		},
		'/impressum': {
			title: msg('Impressum – Seelen-Stimme'),
			description: msg(
				'Anbieterkennzeichnung gemäß § 5 ECG: Name, Adresse und Kontaktdaten der Betreiberin von seelen-stimme.at.',
			),
		},
		'/datenschutz': {
			title: msg('Datenschutzerklärung – Seelen-Stimme'),
			description: msg(
				'Welche personenbezogenen Daten seelen-stimme.at verarbeitet, zu welchem Zweck, auf welcher Rechtsgrundlage und welche Rechte dir dabei zustehen.',
			),
		},
		'/agb': {
			title: msg('AGB – Seelen-Stimme'),
			description: msg(
				'Allgemeine Geschäftsbedingungen für Sitzungen: Leistungsumfang, Terminvereinbarung, Stornofristen, Zahlung und Haftung.',
			),
		},
		'/cookies': {
			title: msg('Cookie-Richtlinie – Seelen-Stimme'),
			description: msg(
				'Diese Website setzt keine Cookies. Was das für dich bedeutet und welche Dienste beim Absenden des Formulars beteiligt sind.',
			),
		},
	}
}

function getNotFoundMeta(): PageMeta {
	return {
		title: msg('Seite nicht gefunden – Seelen-Stimme'),
		description: msg('Diese Seite existiert nicht oder wurde verschoben.'),
	}
}

export function resolvePageMeta(pathname: string) {
	const pages = getPageMeta()
	const canonicalPath = stripLocale(pathname)
	return Object.prototype.hasOwnProperty.call(pages, canonicalPath) ? pages[canonicalPath] : getNotFoundMeta()
}

export function applyPageMeta(pathname: string) {
	const pages = getPageMeta()
	const canonicalPath = stripLocale(pathname)
	const isKnownPage = Object.prototype.hasOwnProperty.call(pages, canonicalPath)
	const meta = isKnownPage ? pages[canonicalPath] : getNotFoundMeta()
	const locale = getLocale() as Locale
	const canonicalUrl = `${siteOrigin}${localizedPath(canonicalPath, locale)}`

	document.title = meta.title
	document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl)

	const contentBySelector: Record<string, string> = {
		'meta[name="description"]': meta.description,
		'meta[property="og:title"]': meta.title,
		'meta[property="og:description"]': meta.description,
		'meta[property="og:url"]': canonicalUrl,
		'meta[property="og:locale"]': locale === 'en' ? 'en_GB' : 'de_AT',
	}

	for (const [selector, content] of Object.entries(contentBySelector)) {
		document.head.querySelector(selector)?.setAttribute('content', content)
	}

	applyAlternateLinks(canonicalPath, isKnownPage)
}

function applyAlternateLinks(canonicalPath: string, isKnownPage: boolean) {
	for (const link of document.head.querySelectorAll('link[rel="alternate"]')) link.remove()
	if (!isKnownPage) return

	const alternates: [string, string][] = [
		['de', `${siteOrigin}${canonicalPath}`],
		['en', `${siteOrigin}${localizedPath(canonicalPath, 'en')}`],
		['x-default', `${siteOrigin}${canonicalPath}`],
	]

	for (const [hreflang, href] of alternates) {
		const link = document.createElement('link')
		link.rel = 'alternate'
		link.hreflang = hreflang
		link.href = href
		document.head.append(link)
	}
}