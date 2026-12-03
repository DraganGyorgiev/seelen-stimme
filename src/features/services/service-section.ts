import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getServices } from '../../data/services.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import './service-card.ts'

@localized()
@customElement('service-section')
export class ServiceSection extends LitElement {
	private readonly onHashChange = () => this.scrollToHashedService()

	override connectedCallback() {
		super.connectedCallback()
		window.addEventListener('hashchange', this.onHashChange)
		window.addEventListener('vaadin-router-location-changed', this.onHashChange)
	}

	override disconnectedCallback() {
		window.removeEventListener('hashchange', this.onHashChange)
		window.removeEventListener('vaadin-router-location-changed', this.onHashChange)
		super.disconnectedCallback()
	}

	override firstUpdated() {
		this.scrollToHashedService()
	}

	private scrollToService(serviceId: string) {
		const section = this.renderRoot.querySelector(`section[id="${CSS.escape(serviceId)}"]`)
		if (!section) return

		history.replaceState(null, '', `${window.location.pathname}#${encodeURIComponent(serviceId)}`)
		section.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	private scrollToHashedService() {
		const serviceId = decodeURIComponent(location.hash.slice(1))
		if (!serviceId) return

		const section = this.renderRoot.querySelector(`section[id="${CSS.escape(serviceId)}"]`)
		requestAnimationFrame(() => section?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
	}

	override render() {
		const services = getServices()

		return html`
			<div class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/55 via-teal-50/15 to-amber-50/25">
				<div class="pointer-events-none absolute -top-24 right-1/4 -z-10 size-80 rounded-full bg-teal-200/20 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute top-1/2 -left-24 -z-10 size-96 rounded-full bg-amber-100/35 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 pt-14 pb-24 sm:pt-24 sm:pb-32 lg:px-8">
					<header class="mx-auto max-w-3xl text-center">
						<p class="text-sm font-semibold tracking-wide text-teal-700 uppercase">
							${msg('Einzelsitzungen & Übungszirkel')}
						</p>
						<h1 class="mt-2 text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-6xl">
							${msg('Meine Leistungen')}
						</h1>
						<p class="mt-4 text-base/7 text-pretty text-gray-600 sm:mt-6 sm:text-lg/8">
							${msg('Entdecke meine Angebote für deine spirituelle Entwicklung.')}
						</p>

						<nav aria-label=${msg('Direkt zu einer Leistung springen')} class="mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3">
							${services.map((service) => html`
								<button
									type="button"
									@click=${() => this.scrollToService(service.id)}
									class="cursor-pointer rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-800 shadow-sm ring-1 ring-teal-950/10 transition hover:bg-teal-50 hover:text-teal-800 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
								>
									${service.title}
								</button>
							`)}
						</nav>
					</header>

					<div class="mt-12 space-y-10 sm:mt-16 sm:space-y-12">
						${services.map(
							(service) => html`
								<section id=${service.id} class="scroll-mt-32 xl:scroll-mt-40">
									<service-card
										.serviceId=${service.id}
										.serviceTitle=${service.title}
										.subtitle=${service.subtitle}
										.description=${service.description}
										.image=${service.image}
										.duration=${service.duration}
										.price=${service.price}
									></service-card>
								</section>
							`,
						)}
					</div>

					<aside class="mx-auto mt-16 max-w-5xl rounded-3xl bg-white p-8 text-center shadow-lg shadow-teal-950/5 ring-1 ring-teal-950/10 sm:mt-20 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-10 sm:text-left">
						<div>
							<p class="text-xs font-semibold tracking-wider text-teal-700 uppercase">
								${msg('Zertifizierte 1:1-Begleitung')}
							</p>
							<h2 class="mt-1 text-xl font-semibold text-gray-900 sm:text-2xl">
								${msg('Mediale Ausbildung im 1:1-Einzelunterricht')}
							</h2>
							<p class="mt-1.5 text-sm/6 text-gray-600">
								${msg('Entfalte und vertiefe deine eigene mediale Wahrnehmung – persönlich im 1:1-Einzelunterricht begleitet.')}
							</p>
						</div>

						<div class="mt-6 shrink-0 sm:mt-0">
							<a
								href=${currentLocalePath('/trainings')}
								@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/trainings')}
								class="inline-flex items-center justify-center gap-1.5 rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
							>
								${msg('Lehrplan & Details ansehen')}
								<span aria-hidden="true">→</span>
							</a>
						</div>
					</aside>
				</div>
			</div>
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
		'service-section': ServiceSection
	}
}