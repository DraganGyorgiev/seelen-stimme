import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { repeat } from 'lit/directives/repeat.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getFaqTopics } from '../../data/faqs.ts'
import {currentLocalePath, navigateFromLinkClick} from '../../router/navigate.ts'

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
			<div class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
				<div class="mx-auto max-w-4xl">
					<div class="mx-auto max-w-2xl text-center">
						<h1 class="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
							${msg('Häufig gestellte Fragen')}
						</h1>
						<p class="mt-4 text-lg/8 text-gray-600">
							${msg('Hier findest du Antworten rund um Ablauf, Leistungen und Rahmenbedingungen.')}
						</p>
					</div>

					<div class="mt-12 mb-10 sm:hidden">
						<label for="faq-topic" class="sr-only">${msg('Thema auswählen')}</label>
						<select
							id="faq-topic"
							class="w-full rounded-md bg-white px-3.5 py-2.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-600"
							@change=${(event: Event) => (this.activeTopicId = (event.target as HTMLSelectElement).value)}
						>
							${topics.map(
			(option) => html`<option value=${option.id} .selected=${option.id === this.activeTopicId}>
									${option.label}
								</option>`,
		)}
						</select>
					</div>

					<div class="mt-14 mb-12 hidden sm:block">
						<div
							role="tablist"
							aria-label=${msg('FAQ-Themen')}
							class="-mb-px flex justify-center gap-x-2 border-b border-gray-200"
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
				class="cursor-pointer border-b-2 px-5 py-4 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded-t-sm ${isSelected
					? 'border-teal-600 text-teal-700'
					: 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800'}"
				@click=${() => (this.activeTopicId = option.id)}
			>
				${option.label}
			</button>
		`
		})}
				</div>
			</div>

			<div id="faq-panel" role="tabpanel" aria-labelledby=${`faq-tab-${topic.id}`} class="divide-y divide-gray-200">
				${repeat(topic.entries, (entry) => `${topic.id}-${entry.question}`, (entry) => html`
					<details class="group">
						<summary
							class="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base/7 font-semibold text-gray-900 marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded-sm"
						>
							<span>${entry.question}</span>
							<svg
								class="size-5 shrink-0 text-teal-600 transition-transform duration-200 group-open:rotate-180"
								viewBox="0 0 20 20"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									fill-rule="evenodd"
									d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
									clip-rule="evenodd"
								/>
							</svg>
						</summary>
						<p class="pb-6 pr-8 text-base/7 whitespace-pre-line text-gray-600">${entry.answer}</p>
					</details>
				`,
		)}
				</div>
	
				<div class="mt-16 rounded-2xl bg-gray-50 px-6 py-8 text-center ring-1 ring-gray-900/5 sm:px-10">
					<h2 class="text-lg font-semibold text-gray-900">${msg('Deine Frage war nicht dabei?')}</h2>
					<p class="mx-auto mt-2 max-w-lg text-sm/6 text-gray-600">
						${msg('Schreib mir gerne direkt – ich beantworte dein Anliegen persönlich und unverbindlich.')}
					</p>
					<div class="mt-6">
						<a
							href=${currentLocalePath('/contact')}
							@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/contact')}
							class="inline-flex items-center justify-center rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
						>
							${msg('Kontakt aufnehmen')}
						</a>
					</div>
				</div>
				</div>
			</div>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			summary::-webkit-details-marker {
				display: none;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'faqs-component': FaqsComponent;
	}
}