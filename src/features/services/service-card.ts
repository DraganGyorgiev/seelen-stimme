import { LitElement, html, css, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import { navigateTo } from '../../router/navigate.ts'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import '../../components/ui/app-button.ts'
import {auraBeamCss} from "../../styles/aura-beam.ts";

@localized()
@customElement('service-card')
export class ServiceCard extends LitElement {
	@property({ type: String }) serviceId = ''
	@property({ type: String }) serviceTitle = ''
	@property({ type: String }) subtitle = ''
	@property({ type: String }) image = ''
	@property({ type: String }) description = ''
	@property({ type: String }) duration?: string
	@property({ type: String }) price?: string

	override render() {
		return html`
			<article class="group relative mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-lg shadow-teal-950/5 ring-1 ring-teal-950/10 transition-all duration-300 hover:shadow-xl hover:ring-teal-600/30 sm:p-10">
				<span class="aura-beam-hover" aria-hidden="true"></span>
				<div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
					<div class="relative isolate mx-auto aspect-square w-48 shrink-0 sm:w-56 lg:mx-0 lg:w-64 xl:w-72">
						<div class="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-linear-to-tr from-teal-200/45 via-teal-50/25 to-amber-100/55 blur-sm" aria-hidden="true"></div>
						<img
							src=${this.image}
							alt=${this.serviceTitle}
							loading="lazy"
							decoding="async"
							class="size-full rounded-2xl object-cover shadow-md ring-4 ring-teal-50/80 transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
						/>
					</div>

					<div class="flex min-w-0 flex-1 flex-col text-center lg:text-left">
						<h2 class="hyphens-auto text-2xl font-semibold tracking-tight text-balance text-gray-900 sm:text-3xl md:text-4xl">
							${this.serviceTitle}
						</h2>

						<p class="mt-2 text-base font-medium text-teal-800 md:text-lg">${this.subtitle}</p>

						<p class="mt-4 text-base/7 text-pretty text-gray-600">${this.description}</p>

						<div class="mt-8 flex flex-col items-center gap-5 border-t border-gray-900/10 pt-6 sm:flex-row sm:justify-between">
							<div class="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
								${this.duration ? html`
									<span class="inline-flex items-center gap-1.5 rounded-full bg-teal-50/75 px-3.5 py-1.5 text-xs font-medium text-gray-700 ring-1 ring-teal-600/20 ring-inset sm:text-sm">
										<span class="size-1.5 rounded-full bg-teal-600" aria-hidden="true"></span>
										<span class="text-gray-600">${msg('Dauer')}:</span>
										<strong class="font-semibold text-gray-900">${this.duration}</strong>
									</span>
								` : nothing}
								${this.price ? html`
									<span class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-gray-700 ring-1 ring-amber-500/25 ring-inset sm:text-sm">
										<span class="text-gray-600">${msg('Preis')}:</span>
										<strong class="font-semibold text-gray-900">${this.price}</strong>
									</span>
								` : nothing}
							</div>

							<div class="shrink-0">
								<app-button variant="primary" @click=${this.goToContact}>
									${msg('Termin anfragen')}
								</app-button>
							</div>
						</div>
					</div>
				</div>
			</article>
		`
	}

	private goToContact() {
		navigateTo(`/contact?service=${this.serviceId}`)
	}

	static override styles = [
		tailwindCss,
		auraBeamCss,
		css`
			:host {
				display: block;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'service-card': ServiceCard
	}
}