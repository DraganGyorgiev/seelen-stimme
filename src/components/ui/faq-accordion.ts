import { LitElement, html, css, type PropertyValues } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import type { FaqEntry } from '../../data/faqs.ts'

@customElement('faq-accordion')
export class FaqAccordion extends LitElement {
	@property({ attribute: false }) entries: FaqEntry[] = []
	@property({ type: String }) groupKey = 'default'
	@property({ type: String }) headingLevel: 'h2' | 'h3' = 'h3'

	@state() private openIndex: number | null = null

	protected override willUpdate(changedProperties: PropertyValues<this>) {
		if (changedProperties.has('groupKey')) {
			this.openIndex = null
		}
	}

	private toggle(index: number) {
		this.openIndex = this.openIndex === index ? null : index
	}

	override render() {
		return html`
			<div class="divide-y divide-gray-900/10">
				${this.entries.map((entry, index) => {
					const isOpen = this.openIndex === index
					const buttonId = `faq-btn-${index}`
					const panelId = `faq-panel-${index}`
		
					const trigger = html`
						<button
							type="button"
							id=${buttonId}
							aria-expanded=${isOpen ? 'true' : 'false'}
							aria-controls=${panelId}
							@click=${() => this.toggle(index)}
							class="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base/7 font-semibold text-gray-900 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
						>
							<span>${entry.question}</span>
							<svg
								class="size-5 shrink-0 text-teal-600 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}"
								fill="none"
								viewBox="0 0 24 24"
								stroke-width="2"
								stroke="currentColor"
								aria-hidden="true"
							>
								<path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
							</svg>
						</button>
					`
							
					return html`
						<div>
							${this.headingLevel === 'h2' ? html`<h2>${trigger}</h2>` : html`<h3>${trigger}</h3>`}
							<div
								id=${panelId}
								role="region"
								aria-labelledby=${buttonId}
								class="panel"
								?data-open=${isOpen}
								?inert=${!isOpen}
							>
								<div class="panel-inner">
									<p class="pb-5 pr-8 text-sm/6 whitespace-pre-line text-gray-600 sm:text-base/7">${entry.answer}</p>
								</div>
							</div>
						</div>
					`
				})}
			</div>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
			}

			.panel {
				display: grid;
				grid-template-rows: 0fr;
				opacity: 0;
				transition:
					grid-template-rows 250ms ease-out,
					opacity 200ms ease-out;
			}

			.panel[data-open] {
				grid-template-rows: 1fr;
				opacity: 1;
			}

			.panel-inner {
				min-height: 0;
				overflow: hidden;
			}

			@media (prefers-reduced-motion: reduce) {
				.panel {
					transition: none;
				}
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'faq-accordion': FaqAccordion
	}
}