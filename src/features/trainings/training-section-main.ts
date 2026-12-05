import { LitElement, html, css, nothing } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getTrainings, type TrainingProgram } from '../../data/trainings.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import {auraBeamCss} from "../../styles/aura-beam.ts";

@localized()
@customElement('training-section-main')
export class TrainingSectionMain extends LitElement {
	override render() {
		const trainings = getTrainings()

		return html`
			<section class="relative isolate overflow-hidden border-y border-teal-900/5 bg-linear-to-br from-teal-50/70 via-teal-50/35 to-amber-50/50 py-20 sm:py-28">
				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="mx-auto max-w-2xl text-center">
						<p class="text-m font-semibold tracking-wide text-teal-700 uppercase">
							${msg('Zertifizierte 1:1-Begleitung')}
						</p>
						<h2 class="mt-2 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
							${msg('Meine Ausbildungen')}
						</h2>
						<p class="mt-4 text-lg/8 text-gray-600">
							${msg('Entfalte und vertiefe deine eigene mediale Wahrnehmung – persönlich im 1:1-Einzelunterricht begleitet.')}
						</p>
					</div>

					${trainings.length === 1
						? html`<div class="mt-14 sm:mt-16">${this.renderFeaturedCard(trainings[0])}</div>`
						: html`
							<div class="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-8 sm:mt-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
								${trainings.map((training) => this.renderGridCard(training))}
							</div>
						`}
				</div>
			</section>
		`
	}

	private renderFeaturedCard(training: TrainingProgram) {
		const detailsHref = `/trainings#${training.id}`
		const contactHref = `/contact?service=${training.introId}`

		return html`
			<div class="relative mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-teal-950/5 ring-1 ring-teal-950/10 transition-shadow duration-300 hover:shadow-2xl lg:max-w-none">
				<span class="aura-beam" aria-hidden="true"></span>
				<div class=${training.image ? 'grid grid-cols-1 lg:grid-cols-12 lg:items-center' : 'mx-auto max-w-3xl p-8 sm:p-12'}>
					${training.image ? html`
						<div class="lg:col-span-6 lg:p-6">
							<img
								class="aspect-3/2 w-full object-cover object-center lg:aspect-4/3 lg:rounded-2xl lg:shadow-md lg:ring-4 lg:ring-teal-50"
								src=${training.image}
								alt=${training.imageAlt ?? ''}
								loading="lazy"
								decoding="async"
							/>
						</div>
					` : nothing}

					<div class=${training.image ? 'p-6 sm:p-8 lg:col-span-6 lg:py-10 lg:pr-10 lg:pl-4' : ''}>
						<div class="flex flex-wrap items-center gap-2">
							<span class="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset">
								${training.badge}
							</span>
							${training.introOffer ? html`
								<span class="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-600/20 ring-inset">
									${training.introOffer.savingsBadge}
								</span>
							` : nothing}
						</div>

						<h3 class="mt-4 text-2xl font-semibold tracking-tight text-balance text-gray-900 sm:text-3xl xl:text-4xl">
							${training.title}
						</h3>
						<p class="mt-2 text-base font-medium text-teal-800">${training.subtitle}</p>
						<p class="mt-4 text-sm/6 text-pretty text-gray-600 sm:text-base/7">${training.teaserDescription}</p>

						<ul class="mt-6 flex flex-wrap gap-2">
							${training.highlights.map((item) => html`
								<li class="inline-flex items-center gap-1.5 rounded-full bg-teal-50/65 px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-teal-600/15">
									<span class="size-1.5 rounded-full bg-teal-600" aria-hidden="true"></span>
									<strong class="font-semibold text-gray-900">${item.value}</strong>
								</li>
							`)}
						</ul>

						<div class="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-gray-900/10 pt-6 lg:justify-start">
							<a
								href=${currentLocalePath(detailsHref)}
								@click=${(event: MouseEvent) => navigateFromLinkClick(event, detailsHref)}
								class="inline-flex items-center justify-center gap-1.5 rounded-md bg-teal-600 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
							>
								${msg('Lehrplan & alle 25 Module')}
								<span aria-hidden="true">→</span>
							</a>

							<a
								href=${currentLocalePath(contactHref)}
								@click=${(event: MouseEvent) => navigateFromLinkClick(event, contactHref)}
								class="inline-flex items-center justify-center rounded-md bg-white px-4 py-2.5 text-center text-sm font-semibold text-gray-900 ring-1 ring-gray-300 transition-colors duration-200 ring-inset hover:bg-teal-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
							>
								${training.primaryCtaLabel}
							</a>
						</div>
					</div>
				</div>
			</div>
		`
	}

	private renderGridCard(training: TrainingProgram) {
		const detailsHref = `/trainings#${training.id}`

		return html`
			<a
				href=${currentLocalePath(detailsHref)}
				@click=${(event: MouseEvent) => navigateFromLinkClick(event, detailsHref)}
				class="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-teal-950/5 ring-1 ring-teal-950/10 transition-all duration-300 hover:shadow-xl hover:ring-teal-500/40 motion-safe:hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
			>
				${training.image ? html`
					<div class="overflow-hidden">
						<img
							class="aspect-3/2 w-full object-cover object-center transition-transform duration-300 motion-safe:group-hover:scale-105"
							src=${training.image}
							alt=${training.imageAlt ?? ''}
							loading="lazy"
							decoding="async"
						/>
					</div>
				` : nothing}
				<div class="flex flex-1 flex-col p-8">
					<span class="w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset">
						${training.badge}
					</span>
					<h3 class="mt-4 text-xl font-semibold tracking-tight text-gray-900">${training.title}</h3>
					<p class="mt-2 text-sm/6 text-gray-600">${training.teaserDescription}</p>
					<span class="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-teal-700 transition-colors group-hover:text-teal-600">
						${msg('Lehrplan & Details ansehen')}
						<span aria-hidden="true" class="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5">→</span>
					</span>
				</div>
			</a>
		`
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
		'training-section-main': TrainingSectionMain
	}
}