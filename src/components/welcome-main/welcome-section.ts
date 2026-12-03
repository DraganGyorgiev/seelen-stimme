import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import imgMain from '../../assets/about_me_main.webp'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import '../home/cta-buttons.ts'

export type HomeSectionTarget = 'services' | 'trainings' | 'reviews'

@localized()
@customElement('welcome-section')
export class WelcomeSection extends LitElement {
	private scrollToSection(section: HomeSectionTarget) {
		this.dispatchEvent(
			new CustomEvent<HomeSectionTarget>('scroll-to-section', {
				detail: section,
				bubbles: true,
				composed: true,
			}),
		)
	}

	override render() {
		const compassItems: { id: HomeSectionTarget; title: string; subtitle: string }[] = [
			{
				id: 'services',
				title: msg('Klarheit & neue Energie'),
				subtitle: msg('Einzelsitzungen & Zirkel'),
			},
			{
				id: 'trainings',
				title: msg('Hellsinne selbst entfalten'),
				subtitle: msg('1:1-Ausbildung mit Zertifikat'),
			},
			{
				id: 'reviews',
				title: msg('Echte Erfahrungen'),
				subtitle: msg('Kundenstimmen lesen'),
			},
		]

		return html`
			<section class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/65 via-white to-white pt-6 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
				<div class="pointer-events-none absolute -top-24 right-1/4 -z-10 size-80 rounded-full bg-teal-200/25 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute top-32 -left-20 -z-10 size-72 rounded-full bg-amber-100/45 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12">
						<div class="order-first md:order-last md:col-span-5">
							<div class="relative mx-auto w-44 sm:w-56 md:w-full md:max-w-md">
								<div class="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-linear-to-tr from-teal-200/60 via-teal-50/50 to-amber-100/70 blur-md md:-inset-3 md:-rotate-2 md:blur-none" aria-hidden="true"></div>

								<img
									class="aspect-4/5 w-full rounded-3xl object-cover object-top shadow-xl ring-4 ring-white md:aspect-auto md:h-auto"
									src=${imgMain}
									alt=${msg('Stefana Gyorgiev – Spirituelle Begleiterin')}
									fetchpriority="high"
									decoding="async"
								/>
							</div>
						</div>

						<div class="text-center md:col-span-7 md:text-left">
							<span class="inline-flex items-center rounded-full bg-teal-600/10 px-3.5 py-1 text-sm font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset sm:px-5 sm:py-2 sm:text-base">
								${msg('Mediale Begleitung & 1:1-Ausbildungen')}
							</span>

							<h1 class="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl lg:text-5xl lg:leading-tight">
								${msg('Klarheit, neue Kraft und Vertrauen auf deinem Seelenweg.')}
							</h1>

							<p class="mx-auto mt-4 max-w-xl text-base/7 text-pretty text-gray-700 sm:mt-5 sm:text-lg/8 md:mx-0">
								${msg(html`Schön, dass du hier bist. Ich bin <strong>Stefana Gyorgiev</strong> und begleite dich einfühlsam,
										bodenständig und auf Augenhöhe – bei persönlichen Lebensfragen, energetischer Balance und der
										Entfaltung deiner eigenen Hellsinne.`
								)}
							</p>

							<p class="mx-auto mt-3 hidden max-w-xl text-base/7 text-gray-600 sm:block md:mx-0">
								${msg('Aus der Erfahrung vieler berührender Jenseitskontakte und medialer Sitzungen biete ich dir einen geschützten Raum, in dem du dich sicher, verstanden und vollkommen angenommen fühlst.')}
								<a
									href=${currentLocalePath('/about')}
									@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/about')}
									class="ml-1 inline-flex items-center gap-1 rounded-sm font-semibold text-teal-700 hover:text-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
								>
									${msg('Mehr über mich')}
									<span aria-hidden="true">→</span>
								</a>
							</p>

							<div class="mt-6 flex justify-center sm:mt-8 md:justify-start">
								<cta-buttons></cta-buttons>
							</div>

							<div class="mt-4 sm:hidden">
								<a
									href=${currentLocalePath('/about')}
									@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/about')}
									class="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-600"
								>
									${msg('Mehr über meinen Weg erfahren')}
									<span aria-hidden="true">→</span>
								</a>
							</div>

							<div class="mt-6 flex justify-center md:justify-start">
								<button
									type="button"
									@click=${() => this.scrollToSection('reviews')}
									class="group inline-flex cursor-pointer flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl bg-amber-50/75 px-3.5 py-2 text-xs text-gray-700 ring-1 ring-amber-500/20 transition hover:bg-amber-50 md:justify-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
								>
									<span class="tracking-tight text-amber-500" aria-hidden="true">★★★★★</span>
									<span class="italic">„${msg('Es hat alles gestimmt – einfach magisch & berührend.')}“</span>
									<span class="font-semibold text-teal-700 group-hover:text-teal-600">
										${msg('Stimmen lesen')} ↓
									</span>
								</button>
							</div>
						</div>
					</div>

					<div class="mt-10 border-t border-teal-900/10 pt-6 sm:mt-12 sm:pt-8">
						<div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
							<p class="text-center text-xs font-semibold tracking-wider text-teal-800 uppercase lg:shrink-0 lg:text-left">
								${msg('Was bewegt dich gerade?')}
							</p>

							<div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex-1">
								${compassItems.map((item) => html`
									<button
										type="button"
										@click=${() => this.scrollToSection(item.id)}
										class="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-xs ring-1 ring-teal-900/10 transition-all duration-200 hover:bg-teal-50/50 hover:ring-teal-500/40 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
									>
										<span class="min-w-0">
											<span class="block truncate text-sm font-semibold text-gray-900 group-hover:text-teal-800">
												${item.title}
											</span>
											<span class="block truncate text-xs text-gray-500">${item.subtitle}</span>
										</span>
										<span aria-hidden="true" class="flex size-7 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700 transition-transform duration-200 group-hover:bg-teal-600 group-hover:text-white motion-safe:group-hover:translate-y-0.5">↓</span>
									</button>
								`)}
							</div>
						</div>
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
		'welcome-section': WelcomeSection
	}
}