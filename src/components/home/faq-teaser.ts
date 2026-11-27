// src/components/home/faq-teaser.ts
import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { navigateFromLinkClick } from '../../router/navigate.ts'

type FaqItem = {
	question: string
	answer: string
}

function getTeaserFaqs(): FaqItem[] {
	return [
		{
			question: msg('Muss ich mich auf die Sitzung vorbereiten?'),
			answer: msg(
				'Nein. Du brauchst nichts vorzubereiten und nichts mitzubringen. Sorge nur dafür, dass du während der Sitzung ungestört bist und eine stabile Internetverbindung hast.\n\nWenn du magst, kannst du dir vorher Fragen notieren – nötig ist das aber nicht.',
			),
		},
		{
			question: msg('Wie und wann bezahle ich?'),
			answer: msg(
				'Die Bezahlung erfolgt vor der Sitzung über die Zahlungsmethode, die wir gemeinsam vereinbaren. Die Details bekommst du von mir, sobald der Termin feststeht.',
			),
		},
		{
			question: msg('In welcher Sprache finden die Sitzungen statt?'),
			answer: msg(
				'Die Sitzungen finden auf Deutsch oder auf Englisch statt. Sag mir bei der Terminanfrage einfach, was dir lieber ist.',
			),
		},
	]
}

@localized()
@customElement('faq-teaser')
export class FaqTeaser extends LitElement {
	override render() {
		return html`
			<section class="bg-gray-50/80 py-20 ring-1 ring-gray-900/5 sm:py-24">
				<div class="mx-auto max-w-3xl px-6 lg:px-8">
					<div class="text-center">
						<h2 class="text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl">
							${msg('Häufig gestellte Fragen')}
						</h2>
						<p class="mt-3 text-base/7 text-gray-600">
							${msg('Kurze Antworten auf die wichtigsten Fragen vor deiner ersten Sitzung.')}
						</p>
					</div>

					<div class="mt-10 divide-y divide-gray-900/10 rounded-2xl bg-white px-6 shadow-sm ring-1 ring-gray-900/5 sm:px-8">
						${getTeaserFaqs().map(
			(faq) => html`
								<details class="group py-5">
									<summary
										class="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base/7 font-semibold text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded-sm"
									>
										<span>${faq.question}</span>
										<svg
											class="size-5 flex-none text-teal-600 transition-transform duration-200 group-open:rotate-180"
											fill="none"
											viewBox="0 0 24 24"
											stroke-width="2"
											stroke="currentColor"
											aria-hidden="true"
										>
											<path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
										</svg>
									</summary>
									<p class="mt-3 pr-8 text-sm/6 whitespace-pre-line text-gray-600">${faq.answer}</p>
								</details>
							`,
		)}
					</div>

					<div class="mt-8 text-center">
						<a
							href="/faq"
							@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/faq')}
							class="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 rounded-sm"
						>
							${msg('Alle Fragen im FAQ ansehen')}
							<span aria-hidden="true">→</span>
						</a>
					</div>
				</div>
			</section>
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
		'faq-teaser': FaqTeaser;
	}
}