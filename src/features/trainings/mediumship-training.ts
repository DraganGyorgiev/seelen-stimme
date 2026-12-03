import { LitElement, html, css, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import { localized, msg, str } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import type { TrainingBlock } from '../../data/trainings.ts'

@localized()
@customElement('mediumship-training')
export class MediumshipTraining extends LitElement {
	@property({ attribute: false }) blocks: TrainingBlock[] = []

	@state() private openBlockIndex: number | null = 0

	private toggleBlock(index: number) {
		this.openBlockIndex = this.openBlockIndex === index ? null : index
	}

	override render() {
		return html`
			<div class="space-y-5">
				${this.blocks.map((block, index) => {
					const isOpen = this.openBlockIndex === index
					const buttonId = `curriculum-btn-${block.id}`
					const panelId = `curriculum-panel-${block.id}`

					return html`
						<div class="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-900/10 transition-shadow hover:shadow-lg">
							<h4>
								<button
									type="button"
									id=${buttonId}
									aria-expanded=${isOpen ? 'true' : 'false'}
									aria-controls=${panelId}
									@click=${() => this.toggleBlock(index)}
									class="flex w-full cursor-pointer flex-col gap-4 px-5 py-6 text-left sm:px-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-inset"
								>
									<span class="flex w-full items-start justify-between gap-4">
										<span class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
											<span class="inline-flex w-fit shrink-0 items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset">
												${msg(str`Block ${block.number}`)} · ${block.rangeLabel}
											</span>
											<span class="text-lg font-semibold text-gray-900 sm:text-xl">${block.title}</span>
										</span>

										<span class="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-teal-700 sm:text-sm">
											<span class="hidden sm:inline">
												${isOpen ? msg('Module ausblenden') : msg('5 Module ansehen')}
											</span>
											<svg
												class="size-5 text-teal-600 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}"
												fill="none"
												viewBox="0 0 24 24"
												stroke-width="2"
												stroke="currentColor"
												aria-hidden="true"
											>
												<path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
											</svg>
										</span>
									</span>

									<span class="block text-sm/6 font-normal text-pretty text-gray-600 sm:text-base/7">
										${block.overview}
									</span>
								</button>
							</h4>

							<div
								id=${panelId}
								role="region"
								aria-labelledby=${buttonId}
								class="panel"
								?data-open=${isOpen}
								?inert=${!isOpen}
							>
								<div class="panel-inner">
									<ol class="divide-y divide-gray-100 border-t border-gray-100 bg-teal-50/20 px-5 py-2 sm:px-7">
										${block.modules.map((mod) => html`
											<li class="flex gap-4 py-4 sm:items-start sm:gap-5">
												<span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-teal-700 shadow-xs ring-1 ring-gray-900/10" aria-hidden="true">
													${String(mod.number).padStart(2, '0')}
												</span>
												<div class="min-w-0 flex-1">
													<div class="flex flex-wrap items-center gap-2">
														<h5 class="text-sm font-semibold text-gray-900 sm:text-base">
															${msg(str`Modul ${mod.number}:`)} ${mod.title}
														</h5>
														${mod.highlight ? html`
															<span class="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-600/20 ring-inset">
																${mod.highlight}
															</span>`
														: nothing}
													</div>
													<p class="mt-1 text-sm/6 text-gray-600">${mod.summary}</p>
												</div>
											</li>
										`)}
									</ol>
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
					grid-template-rows 260ms ease-out,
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
		'mediumship-training': MediumshipTraining
	}
}