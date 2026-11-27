import { msg } from '@lit/localize'
import { getServices } from '../data/services.ts'
import { getFaqTopics } from '../data/faqs.ts'
import { getLocale, localizedPath, stripLocale, type Locale } from '../i18n/locale.ts'

const siteOrigin = 'https://seelen-stimme.at'
const scriptId = 'structured-data'

export function applyStructuredData(pathname = window.location.pathname) {
	const locale = getLocale() as Locale
	const homeUrl = `${siteOrigin}${localizedPath('/', locale)}`
	const servicesUrl = `${siteOrigin}${localizedPath('/services', locale)}`

	const business = {
		'@type': 'LocalBusiness',
		'@id': `${siteOrigin}/#business`,
		name: 'Seelen-Stimme',
		description: msg(
			'Stefana Gyorgiev begleitet dich medial und einfühlsam: Aura-Reading, Medialer Übungszirkel, Energieheilung und mediale Beratung.',
		),
		founder: { '@type': 'Person', name: 'Stefana Gyorgiev' },
		url: homeUrl,
		telephone: '+436602562563',
		email: 'office.seelenstimme@gmail.com',
		image: `${siteOrigin}/og-image.png`,
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'Obere Hauptstrasse 109',
			postalCode: '7537',
			addressLocality: 'Neuberg im Burgenland',
			addressCountry: 'AT',
		},
		areaServed: [
			{ '@type': 'Country', name: locale === 'en' ? 'Austria' : 'Österreich' },
			{ '@type': 'Country', name: locale === 'en' ? 'Germany' : 'Deutschland' },
		],
		sameAs: ['https://www.facebook.com/profile.php?id=61571720355115'],
	}

	const offers = getServices().map((service) => ({
		'@type': 'Service',
		name: service.title,
		description: service.subtitle,
		serviceType: service.title,
		provider: { '@id': `${siteOrigin}/#business` },
		url: `${servicesUrl}#${service.id}`,
	}))

	const graph = {
		'@context': 'https://schema.org',
		'@graph': [business, ...offers, ...faqPageFor(pathname, locale)],
	}

	const existing = document.getElementById(scriptId)
	const script = existing ?? document.createElement('script')
	script.id = scriptId
	script.setAttribute('type', 'application/ld+json')
	script.textContent = JSON.stringify(graph)
	if (!existing) document.head.append(script)
}

function faqPageFor(pathname: string, locale: Locale) {
	if (stripLocale(pathname) !== '/faq') return []

	const faqUrl = `${siteOrigin}${localizedPath('/faq', locale)}`
	return [
		{
			'@type': 'FAQPage',
			'@id': `${faqUrl}#faq`,
			mainEntity: getFaqTopics().flatMap((topic) =>
				topic.entries.map((entry) => ({
					'@type': 'Question',
					name: entry.question,
					acceptedAnswer: { '@type': 'Answer', text: entry.answer },
				})),
			),
		},
	]
}