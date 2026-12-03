import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import Logo from '../../assets/Logo-cropped.webp'
import { buildWhatsAppUrl } from '../../utils/whatsapp.ts'
import '../links/app-link.ts'
import '../ui/footer-social-link.ts'

const facebookUrl = 'https://www.facebook.com/profile.php?id=61571720355115'
const instagramUrl = 'https://www.instagram.com/stefanagyorgiev/'
const googleMapsUrl = 'https://www.google.com/maps/place/Stefana+Gyorgiev+-+Seelen-Stimme/@47.1781721,16.2507453,19z/data=!3m1!4b1!4m6!3m5!1s0x476eeddecec70f69:0x437700d17202b64d!8m2!3d47.1781712!4d16.251389!16s%2Fg%2F11_1rskjh2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D'

@localized()
@customElement('site-footer')
export class SiteFooter extends LitElement {
	override render() {
		const mainLinks = [
			{ label: msg('Über mich'), route: '/about' },
			{ label: msg('Leistungen'), route: '/services' },
			{ label: msg('Ausbildungen'), route: '/trainings' },
			{ label: msg('FAQ'), route: '/faq' },
			{ label: msg('Kontakt'), route: '/contact' },
		]

		const legalLinks = [
			{ label: msg('Impressum'), route: '/impressum' },
			{ label: msg('AGB'), route: '/agb' },
			{ label: msg('Datenschutz'), route: '/datenschutz' },
			{ label: msg('Cookies'), route: '/cookies' },
		]

		return html`
			<footer class="border-t border-teal-900/10 bg-linear-to-b from-teal-50/45 via-teal-50/20 to-amber-50/25 py-12 sm:py-16">
				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="flex flex-col items-center text-center">
						<app-link to="/" variant="logo">
							<span class="sr-only">${msg('Seelen-Stimme – zur Startseite')}</span>
							<img class="h-16 w-auto" src=${Logo} alt="Seelen-Stimme" width="192" height="80" loading="lazy" />
						</app-link>
						<p class="mt-3 max-w-md text-sm/6 text-gray-600">
							${msg('Mediale Begleitung & 1:1-Ausbildungen · Online')}
						</p>
					</div>

					<div class="mt-8 flex justify-center gap-x-4 sm:gap-x-5">
						<footer-social-link
							href=${facebookUrl}
							label=${msg('Seelen-Stimme auf Facebook')}
							colorClass="text-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:ring-[#1877F2]"
						>
							<svg class="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path
									fill-rule="evenodd"
									d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
									clip-rule="evenodd"
								/>
							</svg>
						</footer-social-link>

						<footer-social-link
							href=${instagramUrl}
							label=${msg('Seelen-Stimme auf Instagram')}
							colorClass="text-[#E4405F] hover:bg-[#E4405F] hover:text-white hover:ring-[#E4405F]"
						>
							<svg class="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path
									fill-rule="evenodd"
									d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 0 1 1.772 1.153 4.902 4.902 0 0 1 1.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 0 1-1.153 1.772 4.902 4.902 0 0 1-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 0 1-1.772-1.153 4.902 4.902 0 0 1-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 0 1 1.153-1.772A4.902 4.902 0 0 1 5.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 0 0-.748-1.15 3.098 3.098 0 0 0-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 1 1 0 10.27 5.135 5.135 0 0 1 0-10.27zm0 1.802a3.333 3.333 0 1 0 0 6.666 3.333 3.333 0 0 0 0-6.666zm5.338-3.205a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"
									clip-rule="evenodd"
								/>
							</svg>
						</footer-social-link>

						<footer-social-link
							href=${buildWhatsAppUrl()}
							label=${msg('Direkt über WhatsApp schreiben')}
							colorClass="text-[#25D366] hover:bg-[#25D366] hover:text-white hover:ring-[#25D366]"
						>
							<svg class="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/>
							</svg>
						</footer-social-link>

						<footer-social-link
							href=${googleMapsUrl}
							label=${msg('Seelen-Stimme auf Google Maps ansehen')}
							colorClass="text-[#EA4335] hover:bg-[#EA4335] hover:text-white hover:ring-[#EA4335]"
						>
							<svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" aria-hidden="true">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
								/>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
								/>
							</svg>
						</footer-social-link>

						<footer-social-link
							route="/contact"
							label=${msg('Nachricht über das Kontaktformular senden')}
							colorClass="text-teal-700 hover:bg-teal-600 hover:text-white hover:ring-teal-600"
						>
							<svg class="size-5" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" aria-hidden="true">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
								/>
							</svg>
						</footer-social-link>
					</div>

					<nav class="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm/6 font-medium" aria-label=${msg('Seitennavigation')}>
						${mainLinks.map((link) => html`<app-link to=${link.route}>${link.label}</app-link>`)}
					</nav>

					<nav class="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs/5 text-gray-500" aria-label=${msg('Rechtliches')}>
						${legalLinks.map((link) => html`<app-link to=${link.route}>${link.label}</app-link>`)}
					</nav>

					<div class="mt-8 border-t border-teal-900/10 pt-6 text-center space-y-1">
						<p class="text-sm/6 text-gray-600">
							<b>&copy; ${new Date().getFullYear()} Seelen-Stimme. ${msg('Alle Rechte vorbehalten.')}</b>
						</p>
						<p class="text-xs/5 text-gray-500">
							<b>${msg('Webdesign & Entwicklung:')}</b> Dipl.-Ing. Dragan Gyorgiev
						</p>
					</div>
				</div>
			</footer>
		`
	}

	static override styles = tailwindCss
}

declare global {
	interface HTMLElementTagNameMap {
		'site-footer': SiteFooter
	}
}