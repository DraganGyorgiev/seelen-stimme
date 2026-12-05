import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { keyed } from 'lit/directives/keyed.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getFaqTopics } from '../../data/faqs.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import { buildWhatsAppUrl } from '../../utils/whatsapp.ts'
import '../ui/faq-accordion.ts'
import '../ui/app-select.ts'
import type { AppSelect } from '../ui/app-select.ts'

@localized()
@customElement('faqs-component')
export class FaqsComponent extends LitElement {
	@state() private activeTopicId = getFaqTopics()[0].id

	private get activeTopic() {
		const topics = getFaqTopics()
		return topics.find((topic) => topic.id === this.activeTopicId) ?? topics[0]
	}

	private handleTabKeydown(event: KeyboardEvent) {
		const topics = getFaqTopics()
		const currentIndex = topics.findIndex((t) => t.id === this.activeTopicId)
		if (currentIndex === -1) return

		let nextIndex = currentIndex
		if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % topics.length
		else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + topics.length) % topics.length
		else if (event.key === 'Home') nextIndex = 0
		else if (event.key === 'End') nextIndex = topics.length - 1
		else return

		event.preventDefault()
		const nextTopic = topics[nextIndex]
		this.activeTopicId = nextTopic.id
		this.updateComplete.then(() => {
			this.renderRoot.querySelector<HTMLButtonElement>(`#faq-tab-${nextTopic.id}`)?.focus()
		})
	}

	override render() {
		const topic = this.activeTopic
		const topics = getFaqTopics()

		return html`
			<section class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/65 via-amber-50/15 to-teal-50/35 pt-14 pb-24 sm:pt-24 sm:pb-32">
				<div class="pointer-events-none absolute -top-24 right-1/4 -z-10 size-80 rounded-full bg-teal-200/30 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute top-40 -left-20 -z-10 size-72 rounded-full bg-amber-100/50 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute right-1/4 bottom-16 -z-10 size-80 rounded-full bg-teal-100/55 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="mx-auto max-w-4xl">
						<header class="mx-auto max-w-2xl text-center">
							<span class="inline-flex items-center rounded-full bg-teal-600/10 px-3.5 py-1 text-sm font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset sm:px-5 sm:py-2 sm:text-base">
								${msg('Gut zu wissen')}
							</span>
							<h1 class="mt-4 text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
								${msg('Häufig gestellte Fragen')}
							</h1>
							<p class="mt-4 text-base/7 text-gray-600 sm:text-lg/8">
								${msg('Hier findest du Antworten rund um Ablauf, Leistungen und Rahmenbedingungen.')}
							</p>
						</header>

						<div class="mt-10 mb-8 sm:hidden">
							<app-select
								id="faq-topic"
								variant="card"
								.label=${msg('Thema auswählen')}
								.value=${this.activeTopicId}
								.options=${topics.map((option) => ({ value: option.id, label: option.label }))}
								@change=${(event: Event) => (this.activeTopicId = (event.currentTarget as AppSelect).value)}
							></app-select>
						</div>

						<div class="mt-12 mb-10 hidden justify-center sm:flex">
							<div
								role="tablist"
								aria-label=${msg('FAQ-Themen')}
								class="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl bg-teal-50/70 p-1.5 ring-1 ring-teal-900/10"
								@keydown=${this.handleTabKeydown}
							>
								${topics.map((option) => {
									const isSelected = option.id === this.activeTopicId
									return html`
										<button
											type="button"
											role="tab"
											id=${`faq-tab-${option.id}`}
											tabindex=${isSelected ? 0 : -1}
											aria-selected=${isSelected ? 'true' : 'false'}
											aria-controls="faq-panel"
											class="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-all motion-safe:active:scale-[0.98] md:px-5 md:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${isSelected ? 'bg-white text-teal-800 shadow-xs ring-1 ring-teal-900/10' : 'text-gray-600 hover:text-teal-800'}"
											@click=${() => (this.activeTopicId = option.id)}
										>
											${option.label}
										</button>
									`})}
							</div>
						</div>

						<div
							id="faq-panel"
							role="tabpanel"
							aria-labelledby=${`faq-tab-${topic.id}`}
							class="rounded-3xl bg-white px-6 py-2 shadow-md ring-1 ring-teal-900/10 sm:px-10 sm:py-4"
						>
							${keyed(topic.id, html`
								<div class="faq-topic-stage">
									<faq-accordion .entries=${topic.entries} .groupKey=${topic.id} headingLevel="h2"></faq-accordion>
								</div>`)}
						</div>

						<div class="mt-14 rounded-3xl bg-white shadow-xl ring-1 ring-gray-900/10 px-6 py-10 text-center sm:mt-16 sm:px-10">
							<h2 class="text-xl font-semibold text-gray-900 sm:text-2xl">${msg('Deine Frage war nicht dabei?')}</h2>
							<p class="mx-auto mt-2 max-w-lg text-sm/6 text-gray-600 sm:text-base/7">
								${msg('Schreib mir gerne direkt – ich beantworte dein Anliegen persönlich und unverbindlich.')}
							</p>
							<div class="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
								<a
									href=${currentLocalePath('/contact')}
									@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/contact')}
									class="inline-flex items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
								>
									${msg('Kontakt aufnehmen')}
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

			summary::-webkit-details-marker {
				display: none;
			}

			@media (prefers-reduced-motion: no-preference) {
				.faq-topic-stage {
					animation: faq-stage-in 240ms cubic-bezier(0.22, 1, 0.36, 1);
				}
			}

			@keyframes faq-stage-in {
				from {
					opacity: 0;
					transform: translateY(6px);
				}
				to {
					opacity: 1;
					transform: translateY(0);
				}
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'faqs-component': FaqsComponent
	}
}