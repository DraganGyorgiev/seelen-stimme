import { LitElement, html, css, nothing } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getTrainings, type TrainingProgram } from '../../data/trainings.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import { buildWhatsAppUrl } from '../../utils/whatsapp.ts'
import './mediumship-training.ts'
import {auraBeamCss} from "../../styles/aura-beam.ts";

@localized()
@customElement('trainings-section')
export class TrainingsSection extends LitElement {
	private readonly onHashChange = () => this.scrollToHashedTraining()

	override connectedCallback() {
		super.connectedCallback()
		window.addEventListener('hashchange', this.onHashChange)
		window.addEventListener('vaadin-router-location-changed', this.onHashChange)
	}

	override disconnectedCallback() {
		super.disconnectedCallback()
		window.removeEventListener('hashchange', this.onHashChange)
		window.removeEventListener('vaadin-router-location-changed', this.onHashChange)
	}

	override firstUpdated() {
		this.scrollToHashedTraining()
	}

	private scrollToHashedTraining() {
		const id = decodeURIComponent(location.hash.slice(1))
		if (!id) return

		const target = this.renderRoot.querySelector(`article[id="${CSS.escape(id)}"]`)
		requestAnimationFrame(() => target?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
	}

	private scrollToCurriculum(programId: string) {
		this.renderRoot
			.querySelector(`#curriculum-${CSS.escape(programId)}`)
			?.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	override render() {
		const trainings = getTrainings()

		return html`
			<div class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/55 via-teal-50/15 to-amber-50/25">
				<div class="pointer-events-none absolute -top-24 right-1/4 -z-10 size-80 rounded-full bg-teal-200/20 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute top-1/3 -left-24 -z-10 size-96 rounded-full bg-amber-100/35 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute right-1/4 bottom-24 -z-10 size-80 rounded-full bg-teal-100/40 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 pt-14 pb-24 sm:pt-24 sm:pb-32 lg:px-8">
					<header class="mx-auto max-w-3xl text-center">
						<p class="text-sm font-semibold tracking-wide text-teal-700 uppercase sm:px-5 sm:py-2 sm:text-base">
							${msg('Zertifizierte 1:1-Begleitung · Online')}
						</p>
						<h1 class="mt-2 text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-6xl">
							${msg('Ausbildungen')}
						</h1>
						<p class="mt-4 text-base/7 text-pretty text-gray-600 sm:mt-6 sm:text-lg/8">
							${msg('Fundierte mediale Ausbildungen im persönlichen Einzelunterricht – ehrlich, geerdet und ganz auf dein Tempo sowie deine Hellsinne abgestimmt.')}
						</p>

						${trainings.length > 1 ? html`
							<nav aria-label=${msg('Ausbildungsprogramme')} class="mt-8 flex flex-wrap justify-center gap-3">
								${trainings.map((item) => html`
									<button
										type="button"
										@click=${() => {
											this.renderRoot
												.querySelector(`article[id="${CSS.escape(item.id)}"]`)
												?.scrollIntoView({ behavior: 'smooth', block: 'start' })
										}}
										class="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-900/10 transition hover:bg-teal-50 hover:text-teal-800">
										${item.title}
									</button>
								`)}
							</nav>
						` : nothing}
					</header>

					<div class="mt-10 space-y-20 sm:mt-16 sm:space-y-24">
						${trainings.map((training) => this.renderProgram(training))}
					</div>
				</div>
			</div>
		`
	}

	private renderProgram(training: TrainingProgram) {
		const contactHref = `/contact?service=${training.introId}`

		return html`
			<article id=${training.id} class="scroll-mt-32 space-y-14 sm:space-y-20">
				<div class="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-900/10">
					<div class=${training.image ? 'grid grid-cols-1 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10 xl:gap-12 xl:p-12' : 'mx-auto max-w-4xl px-6 py-10 sm:px-10 sm:py-12'}>
						${training.image ? html`
							<div class="order-first lg:order-last lg:col-span-6">
								<img
									class="aspect-3/2 w-full object-cover object-center lg:aspect-4/3 lg:rounded-2xl lg:shadow-md lg:ring-4 lg:ring-teal-50"
									src=${training.image}
									alt=${training.imageAlt ?? ''}
									decoding="async"
								/>
							</div>
						` : nothing}

						<div class=${training.image ? 'px-6 pt-8 pb-2 sm:px-10 lg:col-span-6 lg:p-0' : ''}>
							<span class="inline-flex items-center rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset">
								${training.badge}
							</span>

							<h2 class="mt-4 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl xl:text-5xl">
								${training.title}
							</h2>
							<p class="mt-3 text-lg font-medium text-teal-800 sm:text-xl">${training.subtitle}</p>

							<div class="mt-6 space-y-4 text-base/7 text-pretty text-gray-600">
								${training.introParagraphs.map((paragraph) => html`<p>${paragraph}</p>`)}
							</div>

							<div class="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
								<a
									href=${currentLocalePath(contactHref)}
									@click=${(event: MouseEvent) => navigateFromLinkClick(event, contactHref)}
									class="inline-flex items-center justify-center rounded-md bg-teal-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
								>
									${training.primaryCtaLabel}
								</a>
								<button
									type="button"
									@click=${() => this.scrollToCurriculum(training.id)}
									class="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-white px-4 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 transition-colors duration-200 ring-inset hover:bg-teal-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
								>
									${msg('Alle 25 Module ansehen')}
									<span aria-hidden="true">↓</span>
								</button>
							</div>
						</div>
					</div>

					<div class="px-6 pt-6 pb-8 sm:px-10 sm:pb-10 lg:px-10 lg:pt-0 xl:px-12 xl:pb-12">
						<div class="border-t border-gray-900/10 pt-8">
							<h3 class="text-xs font-semibold tracking-wider text-teal-800 uppercase">
								${msg('Ablauf, Dauer & Zertifikat auf einen Blick')}
							</h3>
							<dl class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
								${training.highlights.map((item) => html`
									<div class="rounded-2xl bg-teal-50/50 p-5 ring-1 ring-teal-600/15">
										<dt class="text-xs font-semibold tracking-wide text-teal-700 uppercase">${item.label}</dt>
										<dd class="mt-1 text-lg font-semibold text-gray-900">${item.value}</dd>
										<dd class="mt-1.5 text-xs/5 text-gray-600">${item.detail}</dd>
									</div>
								`)}
							</dl>
						</div>
					</div>
				</div>

				<section class="mx-auto max-w-5xl">
					<div class="max-w-3xl">
						<h3 class="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
							${training.audiencesTitle}
						</h3>
						<p class="mt-2 text-base/7 text-gray-600">${training.audiencesIntro}</p>
					</div>

					<div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
						${training.audiences.map((audience) => html`
							<div class="flex flex-col rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/10">
								<div class="flex items-center gap-3">
									<span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-600/20 ring-inset" aria-hidden="true">
										<svg class="size-4" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
											<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
										</svg>
									</span>
									<h4 class="text-base font-semibold text-gray-900">${audience.title}</h4>
								</div>
								<p class="mt-3 text-sm/6 text-gray-600">${audience.description}</p>
							</div>
						`)}
					</div>
				</section>

				<div class="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2">
					<section class="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-md ring-1 ring-gray-900/10 sm:p-8">
						<div>
							<h3 class="text-xl font-semibold text-gray-900">${msg('Zwei Zeitmodelle – du wählst dein Tempo')}</h3>
							<p class="mt-2 text-sm/6 text-gray-600">
								${msg('100 % persönlicher 1:1-Einzelunterricht online via Zoom oder WhatsApp – angepasst an deinen Alltag.')}
							</p>

							<div class="mt-6 space-y-4">
								${training.paceOptions.map((pace) => html`
									<div class="rounded-2xl bg-teal-50/50 p-5 ring-1 ring-teal-600/15">
										<div class="flex flex-wrap items-baseline justify-between gap-2">
											<h4 class="text-base font-semibold text-gray-900">${pace.title}</h4>
											<span class="text-xs font-semibold text-teal-700">${pace.schedule}</span>
										</div>
										<p class="mt-2 text-sm/6 text-gray-600">${pace.description}</p>
									</div>
								`)}
							</div>
						</div>

						<p class="mt-6 rounded-xl bg-teal-50/80 px-4 py-3 text-xs/5 text-teal-950 ring-1 ring-teal-600/20">
							${training.certificateNote}
						</p>
					</section>

					<section class="flex flex-col justify-between rounded-3xl bg-white p-6 shadow-md ring-1 ring-gray-900/10 sm:p-8">
						<div>
							<h3 class="text-xl font-semibold text-gray-900">${msg('So ist jede 60-Minuten-Einheit aufgebaut')}</h3>
							<p class="mt-2 text-sm/6 text-gray-600">
								${msg('Ein klarer, verlässlicher Ablauf sorgt für Ruhe, Sicherheit und viel Raum zum praktischen Üben.')}
							</p>

							<ol class="mt-6 space-y-4">
								${training.sessionSteps.map((step) => html`
									<li class="flex gap-4">
										<span class="inline-flex h-7 w-16 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset">
											${step.duration}
										</span>
										<div>
											<h4 class="text-sm font-semibold text-gray-900">${step.title}</h4>
											<p class="mt-0.5 text-sm/6 text-gray-600">${step.description}</p>
										</div>
									</li>
								`)}
							</ol>
						</div>

						<p class="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-xs/5 text-gray-700 ring-1 ring-amber-500/25">
							${training.sessionNote}
						</p>
					</section>
				</div>

				<!-- 5-Block / 25-Module Accordion Section -->
				<section id=${`curriculum-${training.id}`} class="mx-auto max-w-5xl scroll-mt-28">
					<div class="mb-8">
						<h3 class="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
							${msg('Das erwartet dich in den 5 Ausbildungsblöcken (25 Module)')}
						</h3>
						<p class="mt-2 text-base/7 text-gray-600">
							${msg('Klicke auf einen Ausbildungsblock, um alle 5 enthaltenen Einzelmodule im Detail aufzuklappen.')}
						</p>
					</div>

					<mediumship-training .blocks=${training.blocks}></mediumship-training>
				</section>

				<section class="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-white px-6 py-10 shadow-xl ring-1 ring-gray-900/10 sm:px-10 sm:py-12">
					<span class="aura-beam" aria-hidden="true"></span>
					<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
						<div class="lg:col-span-7">
							<h3 class="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
								${msg('Deine Investition')}
							</h3>
							<p class="mt-3 text-sm/6 text-gray-600 sm:text-base/7">${training.scarcityNote}</p>

							<div class="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<span class="text-sm font-medium text-gray-600">${msg('Regulärer Ausbildungspreis:')}</span>
								<span class="text-2xl font-semibold ${training.introOffer ? 'text-gray-400 line-through decoration-teal-600/60' : 'text-gray-900 sm:text-3xl'}">
									${training.regularPrice}
								</span>
							</div>
							<p class="mt-1 text-xs/5 text-gray-500 sm:text-sm/6">(${training.priceIncludes})</p>

							${training.introOffer ? html`
								<div class="mt-6 rounded-2xl bg-amber-50/90 p-5 ring-1 ring-amber-400/50 sm:p-6">
									<div class="flex flex-wrap items-center gap-2">
										<span class="inline-flex items-center rounded-full bg-amber-200/85 px-3 py-0.5 text-xs font-bold text-amber-950 ring-1 ring-amber-500/30 ring-inset">
											${training.introOffer.badge}
										</span>
										<span class="text-xs font-semibold text-teal-800">
											${training.introOffer.savingsBadge}
										</span>
									</div>
									<p class="mt-3 text-3xl font-bold tracking-tight text-teal-900 sm:text-4xl">
										${training.introOffer.price}
									</p>
									<p class="mt-2 text-sm/6 text-gray-700">${training.introOffer.description}</p>
								</div>
							` : nothing}
						</div>

						<div class="flex flex-col gap-4 rounded-2xl bg-teal-50/65 p-6 ring-1 ring-teal-600/15 sm:p-7 lg:col-span-5">
							<h4 class="text-lg font-semibold text-gray-900">
								${msg('Lass uns unverbindlich sprechen')}
							</h4>
							<p class="text-sm/6 text-gray-600">
								${msg('In einem kostenlosen Kennenlerngespräch schauen wir gemeinsam, wo du gerade stehst, welches Zeitmodell zu dir passt und wann dein Start möglich ist.')}
							</p>

							<a
								href=${currentLocalePath(contactHref)}
								@click=${(event: MouseEvent) => navigateFromLinkClick(event, contactHref)}
								class="mt-2 inline-flex w-full items-center justify-center rounded-md bg-teal-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
							>
								${training.primaryCtaLabel}
							</a>

							<a
								href=${buildWhatsAppUrl(training.introOptionTitle)}
								target="_blank"
								rel="noopener"
								class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1da851] motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
							>
								<svg class="size-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/>
								</svg>
								${msg('Direkt über WhatsApp schreiben')}
							</a>
						</div>
					</div>
				</section>

				<aside class="mx-auto max-w-5xl rounded-2xl border-l-4 border-amber-400 bg-amber-50/80 p-6 text-xs/5 text-gray-600 shadow-sm ring-1 ring-amber-500/25 sm:p-8 sm:text-sm/6">
					<p>
						<strong class="font-semibold text-gray-800">${msg('Hinweis:')}</strong>
						${training.legalDisclaimer}
					</p>
				</aside>
			</article>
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
		'trainings-section': TrainingsSection
	}
}