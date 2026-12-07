import { LitElement, html, css } from 'lit'
import { customElement, eventOptions, state } from 'lit/decorators.js'
import { localized, msg, str } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getServices } from '../../data/services.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import { auraBeamCss } from '../../styles/aura-beam.ts'

@localized()
@customElement('service-section-main')
export class ServiceSectionMain extends LitElement {
	@state() private activeSlide = 0

	@eventOptions({ passive: true })
	private handleCarouselScroll(event: Event) {
		const list = event.currentTarget as HTMLElement
		const firstCard = list.querySelector('li')
		if (!firstCard) return

		const step = firstCard.offsetWidth + 16
		if (step <= 0) return

		const index = Math.round(list.scrollLeft / step)
		this.activeSlide = Math.max(0, Math.min(getServices().length - 1, index))
	}

	private scrollToSlide(index: number) {
		const list = this.renderRoot.querySelector<HTMLElement>('.services-carousel')
		const cards = list?.querySelectorAll<HTMLElement>('li')
		const target = cards?.[index]
		if (!list || !target) return

		const prefersReducedMotion =
			typeof window.matchMedia === 'function' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches

		list.scrollTo({
			left: Math.max(0, target.offsetLeft - 24),
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
		})
		this.activeSlide = index
	}

	override render() {
		const services = getServices()
		const lgGridCols = services.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'

		return html`
			<section class="relative isolate overflow-hidden bg-white py-16 sm:py-24">
				<div class="pointer-events-none absolute top-10 -right-24 -z-10 size-80 rounded-full bg-amber-100/40 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute bottom-6 -left-24 -z-10 size-80 rounded-full bg-teal-100/45 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 text-center lg:px-8">
					<div class="mx-auto max-w-2xl">
						<p class="text-m font-semibold tracking-wide text-teal-700 uppercase">
							${msg('Einzelsitzungen & Übungszirkel')}
						</p>
						<h2 class="mt-2 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
							${msg('Meine Leistungen')}
						</h2>
						<p class="mt-4 text-base/7 text-gray-600 sm:text-lg/8">
							${msg('Entdecke meine Angebote für deine spirituelle Entwicklung.')}
						</p>
					</div>

					<ul
						role="list"
						@scroll=${this.handleCarouselScroll}
						class="services-carousel -mx-6 mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pt-3 pb-6 sm:mx-auto sm:mt-16 sm:grid sm:max-w-2xl sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:mx-0 lg:max-w-none ${lgGridCols}"
					>
						${services.map((service) => {
							const serviceHref = `/services#${service.id}`
							return html`
								<li class="flex w-[78vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink">
									<a
										href=${currentLocalePath(serviceHref)}
										@click=${(event: MouseEvent) => navigateFromLinkClick(event, serviceHref)}
										class="group relative flex w-full flex-col items-center rounded-3xl bg-white p-7 text-center shadow-md ring-1 ring-teal-900/10 transition-all duration-300 hover:bg-teal-50/25 hover:shadow-lg hover:ring-teal-500/40 sm:p-8 motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
									>
										<span class="aura-beam-hover" aria-hidden="true"></span>
										<img
											class="mx-auto size-32 rounded-full object-cover shadow-md ring-4 ring-teal-50 transition-transform duration-300 sm:size-36 lg:size-40 motion-safe:group-hover:scale-105"
											src=${service.image}
											alt=""
											loading="lazy"
											decoding="async"
										/>
										<h3 class="mt-6 text-lg/7 font-semibold tracking-tight text-gray-900">${service.title}</h3>
										<p class="mt-2 text-sm/6 text-gray-600">${service.subtitle}</p>
										<span class="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-teal-700 transition-colors group-hover:text-teal-600">
											${msg('Mehr erfahren')}
											<span aria-hidden="true" class="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5">→</span>
										</span>
									</a>
								</li>
							`
						})}
					</ul>

					<div
						class="mt-2 flex items-center justify-center gap-2 sm:hidden"
						role="group"
						aria-label=${msg('Leistungen durchblättern')}
					>
						${services.map((service, index) => html`
							<button
								type="button"
								aria-label=${msg(str`Zu ${service.title} scrollen`)}
								aria-current=${this.activeSlide === index ? 'true' : 'false'}
								@click=${() => this.scrollToSlide(index)}
								class="h-2 cursor-pointer rounded-full transition-all duration-200 ${this.activeSlide === index ? 'w-6 bg-teal-600' : 'w-2 bg-teal-200 hover:bg-teal-300'}"
							></button>
						`)}
					</div>
				</div>
			</section>
		`
	}

	static override styles = [
		tailwindCss,
		auraBeamCss,
		css`
			:host {
				display: block;
			}

			.services-carousel {
				scrollbar-width: none;
				-ms-overflow-style: none;
			}

			.services-carousel::-webkit-scrollbar {
				display: none;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'service-section-main': ServiceSectionMain
	}
}
