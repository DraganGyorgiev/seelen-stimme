import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { buildWhatsAppUrl } from '../../utils/whatsapp.ts'

@localized()
@customElement('cta-section')
export class CtaSection extends LitElement {
	override render() {
		const reassurances = [
			msg('Kein Vorwissen nötig'),
			msg('Online & vor Ort in Neuberg'),
			msg('100 % unverbindliche Anfrage'),
		]

		return html`
			<section class="relative isolate overflow-hidden bg-linear-to-b from-white via-teal-50/35 to-amber-50/25 px-6 pt-6 pb-20 sm:pt-10 sm:pb-28 lg:px-8">
				<div class="pointer-events-none absolute -top-16 left-1/3 -z-10 size-72 rounded-full bg-teal-200/25 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute right-1/4 -bottom-16 -z-10 size-72 rounded-full bg-amber-100/50 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-4xl rounded-3xl bg-white px-6 py-12 text-center shadow-xl ring-1 ring-teal-950/10 sm:px-12 sm:py-16">
					<div class="flex flex-wrap items-center justify-center gap-2">
						${reassurances.map(
							(label) => html`
								<span class="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 ring-1 ring-teal-600/15 ring-inset">
									<span class="size-1.5 rounded-full bg-teal-600" aria-hidden="true"></span>
									${label}
								</span>
							`,
						)}
					</div>

					<h2 class="mt-6 text-2xl font-semibold tracking-tight text-balance text-gray-900 sm:text-3xl">
						${msg('Bereit für den ersten Schritt?')}
					</h2>
					<p class="mx-auto mt-4 max-w-xl text-base/7 text-pretty text-gray-600">
						${msg('Schreib mir unverbindlich über das Kontaktformular oder direkt per WhatsApp – gemeinsam schauen wir, wie ich dich am besten begleiten kann.')}
					</p>

					<div class="mt-8 flex flex-wrap items-center justify-center gap-4">
						<a
							href=${currentLocalePath('/contact')}
							@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/contact')}
							class="inline-flex items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
						>
							${msg('Termin anfragen')}
						</a>
						<a
							href=${buildWhatsAppUrl()}
							target="_blank"
							rel="noopener"
							class="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1da851] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
						>
							<svg class="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/>
							</svg>
							${msg('Direkt über WhatsApp schreiben')}
						</a>
					</div>
				</div>
			</section>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'cta-section': CtaSection
	}
}
