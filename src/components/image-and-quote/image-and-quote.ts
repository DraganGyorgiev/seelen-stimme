import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import tree from '../../assets/life_tree.webp'

@localized()
@customElement('image-and-quote')
export class ImageAndQuote extends LitElement {
	override render() {
		return html`
			<section class="bg-white py-8 sm:py-12">
				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="relative h-72 overflow-hidden rounded-3xl shadow-md ring-1 ring-gray-900/10 sm:h-96 lg:h-[440px]">
						<img
							src=${tree}
							alt=${msg('Lebensbaum im Abendlicht')}
							loading="lazy"
							decoding="async"
							class="size-full object-cover object-center"
						/>

						<div
							class="pointer-events-none absolute inset-0 bg-linear-to-t from-gray-950/80 via-gray-950/25 to-transparent"
							aria-hidden="true"
						></div>

						<div class="absolute inset-x-0 bottom-0 flex justify-center px-6 pb-8 text-center sm:px-10 sm:pb-12 [text-shadow:0_2px_12px_rgb(0_0_0/0.7)]">
							<figure class="max-w-3xl">
								<blockquote class="text-lg font-semibold text-balance text-white italic sm:text-2xl lg:text-3xl">
								    <p>${msg(html`„Was hinter uns liegt und was vor uns liegt,<br />sind Winzigkeiten im Vergleich zu dem, was in uns liegt.“`)}</p>
							    </blockquote>

								<figcaption class="mt-2.5 text-xs font-medium tracking-wide text-amber-100/95 sm:mt-4 sm:text-base">Ralph Waldo Emerson</figcaption>
							</figure>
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
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'image-and-quote': ImageAndQuote
	}
}
