import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { getTeaserFaqs } from '../../data/faqs.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'
import '../../components/ui/faq-accordion.ts'

@localized()
@customElement('faq-teaser')
export class FaqTeaser extends LitElement {
	override render() {
		return html`
			<section class="relative z-10 bg-gray-50/80 py-20 ring-1 ring-gray-900/5 sm:py-24">
				<div class="mx-auto max-w-3xl px-6 lg:px-8">
					<div class="text-center">
						<h2 class="text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl">
							${msg('Häufig gestellte Fragen')}
						</h2>
						<p class="mt-3 text-base/7 text-gray-600">
							${msg('Kurze Antworten auf die wichtigsten Fragen vor deiner ersten Sitzung.')}
						</p>
					</div>

					<div class="mt-10 rounded-2xl bg-white px-6 shadow-sm ring-1 ring-gray-900/5 sm:px-8">
						<faq-accordion .entries=${getTeaserFaqs()} groupKey="home-teaser" headingLevel="h3"></faq-accordion>
					</div>

					<div class="mt-8 text-center">
						<a
							href=${currentLocalePath('/faq')}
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
			:host {
				display: block;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'faq-teaser': FaqTeaser
	}
}