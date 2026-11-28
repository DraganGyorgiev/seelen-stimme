import { msg, str } from '@lit/localize'

const whatsAppBaseUrl = 'https://wa.me/436602562563'

export function buildWhatsAppUrl(serviceTitle?: string) {
	const text = serviceTitle
		? msg(str`Hallo Stefana, ich interessiere mich für „${serviceTitle}“ und würde gerne einen Termin anfragen.`)
		: msg('Hallo Stefana, ich interessiere mich für dein Angebot und habe eine kurze Frage.')

	return `${whatsAppBaseUrl}?text=${encodeURIComponent(text)}`
}