import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getServices } from '../../data/services.ts'
import { navigateFromLinkClick } from '../../router/navigate.ts'

@localized()
@customElement('service-section-main')
export class ServiceSectionMain extends LitElement {
	override render() {
		const services = getServices()
		const lgGridCols = services.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'

		return html`
			<section class="bg-gray-50/80 py-24 ring-1 ring-gray-900/5 sm:py-32">
				<div class="mx-auto max-w-7xl px-6 text-center lg:px-8">
					<div class="mx-auto max-w-2xl">
						<h2 class="text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
							${msg('Meine Leistungen')}
						</h2>
						<p class="mt-4 text-lg/8 text-gray-600">
							${msg('Entdecke meine Angebote für deine spirituelle Entwicklung.')}
						</p>
					</div>

					<ul
						role="list"
						class="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none ${lgGridCols}"
					>
						${services.map(
							(service) => html`
								<li class="flex">
									<a
										href=${`/services#${service.id}`}
										@click=${(event: MouseEvent) => navigateFromLinkClick(event, `/services#${service.id}`)}
										class="
											group flex w-full flex-col items-center rounded-3xl bg-white p-8 text-center
											shadow-sm ring-1 ring-gray-900/5 transition-all duration-300
											hover:shadow-md hover:ring-teal-500/40 motion-safe:hover:-translate-y-1
											focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2
										"
									>
										<img
											class="mx-auto size-36 rounded-full object-cover shadow-md ring-4 ring-teal-50 transition-transform duration-300 motion-safe:group-hover:scale-105 lg:size-40"
											src=${service.image}
											alt=""
											loading="lazy"
											decoding="async"
										/>
										<h3 class="mt-6 text-lg/7 font-semibold tracking-tight text-gray-900">${service.title}</h3>
										<p class="mt-2 text-sm/6 text-gray-600">${service.subtitle}</p>
										<span
											class="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-teal-700 transition-colors group-hover:text-teal-600"
										>
											${msg('Mehr erfahren')}
											<span
												aria-hidden="true"
												class="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
											>→</span
											>
										</span>
									</a>
								</li>
							`,
						)}
					</ul>
				</div>
			</section>
		`
	}

	static override styles = tailwindCss
}

declare global {
	interface HTMLElementTagNameMap {
		'service-section-main': ServiceSectionMain;
	}
}