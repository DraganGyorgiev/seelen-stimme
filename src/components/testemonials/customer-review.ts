import { LitElement, html, css } from 'lit'
import { customElement, eventOptions, state } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'

const googleReviewsUrl = 'https://maps.app.goo.gl/DBwXMkc1PNy9HAT96'

type Testimonial = {
	author: string
	initials: string
	highlight: string
	quote: string
	source: 'google' | 'direct'
}

function getTestimonials(): Testimonial[] {
	return [
		{
			author: 'Andrea Schönen',
			initials: 'AS',
			highlight: msg('Mit Leib und Seele bei ihrer Arbeit dabei'),
			quote: msg(
				'Stefana ist so ein Herzensmensch. Ich hab schon fast alles bei ihr gebucht. Das Nächste, was ich noch buchen werde, ist ein Aura-Reading. Sie ist mit Leib und Seele bei ihrer Arbeit dabei. Es tut gut, so einen lieben Menschen an seiner Seite zu haben. Ich kann sie jedem wirklich nur empfehlen.',
			),
			source: 'google',
		},
		{
			author: 'Stef_anie',
			initials: 'S',
			highlight: msg('Ganz viel Feingefühl, Herz und Humor'),
			quote: msg(
				'Stefi ist ein absolut empfehlenswertes Medium. Mittlerweile hat sie mir schon in den unterschiedlichsten Situationen geholfen – ich hab mich zu jeder Zeit bestens aufgehoben gefühlt! Sie hat eine wahnsinnige Gabe! Ihre Arbeit ist Gold wert und mit Geld kaum aufzuwiegen. Für mich ein absoluter Profi, mit ganz viel Feingefühl, aber auch sehr viel Herz und Humor.',
			),
			source: 'google',
		},
		{
			author: 'Martina Klein',
			initials: 'MK',
			highlight: msg('Leichtigkeit und innere Ruhe zurückbekommen'),
			quote: msg(
				'Ich hatte ja schließlich die verschiedensten Sitzungen bei dir … und ich muss sagen, ich bin immer noch völlig begeistert und tief berührt. Durch deine wundervolle Arbeit habe ich so viel Leichtigkeit, innere Ruhe und vor allem Trost in meinem Leben zurückbekommen. Danke von Herzen für deine einfühlsame Begleitung und dafür, dass du mich auf diesem Weg so unterstützt hast!',
			),
			source: 'google',
		},
		{
			author: 'Bianca B.',
			initials: 'BB',
			highlight: msg('Liebevoll ausgearbeitet und individuell fördernd'),
			quote: msg(
				'Stefana ist ein außergewöhnlich tolles Medium mit einer ganz besonderen Gabe. In den liebevoll ausgearbeiteten Übungszirkeln, die mediale Menschen mit tollen Übungen so viel weiterbringen, bin ich unheimlich gerne dabei. Ich bin mir ziemlich sicher, so wie ich Stefi kenne, dass ihre neu herausgebrachte Ausbildung von gleicher Qualität ist und die Menschen ganz individuell sehr stark fördert.',
			),
			source: 'google',
		},
		{
			author: 'Petra',
			initials: 'P',
			highlight: msg('Ansprechende Meditationen, die viel Wissen vermitteln'),
			quote: msg(
				'Liebe Stefana, auch ich möchte mich von Herzen bei dir bedanken für deine liebevolle Begleitung und für deine Arbeit mit dem Zirkel. Diese Zirkel sind toll ausgearbeitet, mit ansprechenden Meditationen und Themen, die viel Wissen vermitteln.',
			),
			source: 'google',
		},
		{
			author: 'Iris Hoffner',
			initials: 'IH',
			highlight: msg('Alles hat zu 100 Prozent gepasst'),
			quote: msg(
				'1000 Dank nochmal … Ich habe sowas noch nie erlebt. Es hat alles gestimmt, so viele Informationen, das hättest du niemals von irgendjemandem wissen können. Alles hat zu 100 Prozent gepasst – es war magisch! Ich danke dir von ganzem Herzen!',
			),
			source: 'direct',
		},
	]
}

@localized()
@customElement('customer-review')
export class CustomerReview extends LitElement {
	@state() private activeIndex = 0

	@eventOptions({ passive: true })
	private handleTrackScroll(event: Event) {
		const track = event.currentTarget as HTMLElement
		const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-review-card]'))
		if (cards.length === 0) return

		const referenceLeft = track.scrollLeft + track.clientWidth * 0.35
		let closestIdx = 0
		let minDistance = Number.POSITIVE_INFINITY

		cards.forEach((card, index) => {
			const distance = Math.abs(card.offsetLeft - referenceLeft)
			if (distance < minDistance) {
				minDistance = distance
				closestIdx = index
			}
		})

		if (this.activeIndex !== closestIdx) {
			this.activeIndex = closestIdx
		}
	}

	private scrollToCard(index: number) {
		const track = this.renderRoot.querySelector<HTMLElement>('[data-review-track]')
		const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('[data-review-card]')) : []
		const target = cards[index]
		if (!track || !target) return

		const prefersReducedMotion =
			typeof window.matchMedia === 'function' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches

		const padLeft = Number.parseFloat(window.getComputedStyle(track).paddingLeft) || 0
		this.activeIndex = index
		track.scrollTo({
			left: Math.max(0, target.offsetLeft - padLeft),
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
		})
	}

	private renderStars() {
		return html`
			<div class="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
				${[0, 1, 2, 3, 4].map(
					() => html`
						<svg class="size-4 fill-current" viewBox="0 0 20 20">
							<path
								d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z"
							/>
						</svg>
					`,
				)}
			</div>
		`
	}

	private renderQuoteMark() {
		return html`
			<svg class="size-6 shrink-0 text-teal-600/20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849H0V3h9.983Zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849H14V3h10Z"
				/>
			</svg>
		`
	}

	private renderGoogleMark() {
		return html`
			<svg class="size-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
				<path
					fill="#4285F4"
					d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
				/>
				<path
					fill="#34A853"
					d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
				/>
				<path
					fill="#FBBC05"
					d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29a11.99 11.99 0 0 0 0 10.76l3.98-3.09Z"
				/>
				<path
					fill="#EA4335"
					d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
				/>
			</svg>
		`
	}

	override render() {
		const testimonials = getTestimonials()

		return html`
			<section class="relative isolate overflow-hidden bg-linear-to-b from-white via-teal-50/40 to-amber-50/25 py-20 sm:py-28">
				<div
					class="pointer-events-none absolute -top-20 right-1/4 -z-10 size-80 rounded-full bg-teal-200/30 blur-3xl"
					aria-hidden="true"
				></div>
				<div
					class="pointer-events-none absolute bottom-12 left-1/4 -z-10 size-80 rounded-full bg-amber-100/55 blur-3xl"
					aria-hidden="true"
				></div>

				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="mx-auto max-w-2xl text-center">
						<span
							class="inline-flex items-center rounded-full bg-teal-600/10 px-3.5 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset sm:text-sm"
						>
							${msg('Echte Erfahrungen')}
						</span>
						<h2 class="mt-4 text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
							${msg('Was Klientinnen & Klienten berichten')}
						</h2>
						<p class="mt-4 text-base/7 text-pretty text-gray-600">
							${msg(
								'Persönliche Rückmeldungen aus Einzelsitzungen und Übungszirkeln – transparent nachlesbar auf Google.',
							)}
						</p>

						<div class="mt-6 flex justify-center">
							<a
								href=${googleReviewsUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-800 shadow-sm ring-1 ring-teal-950/10 transition-all duration-200 hover:ring-teal-600/40 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 sm:text-sm"
							>
								${this.renderGoogleMark()}
								<span class="font-bold text-gray-900">5,0</span>
								${this.renderStars()}
								<span class="text-teal-700">${msg('Auf Google verifizieren')}</span>
								<svg
									class="size-3.5 text-teal-700"
									fill="none"
									viewBox="0 0 24 24"
									stroke-width="2"
									stroke="currentColor"
									aria-hidden="true"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
									/>
								</svg>
							</a>
						</div>
					</div>

					<div
						data-review-track
						@scroll=${this.handleTrackScroll}
						class="review-track -mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 pt-2 pb-6 md:mx-0 md:mt-16 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pt-0 md:pb-0 lg:grid-cols-3 lg:gap-8"
					>
						${testimonials.map(
							(item) => html`
								<figure
									data-review-card
									class="flex w-[84vw] max-w-[22rem] shrink-0 snap-start flex-col justify-between rounded-3xl bg-white p-6 shadow-lg ring-1 ring-teal-950/10 transition-shadow duration-200 hover:shadow-xl sm:p-8 md:w-auto md:max-w-none"
								>
									<div>
										<div class="flex items-center justify-between gap-3">
											<div role="img" aria-label=${msg('5 von 5 Sternen')}>
												${this.renderStars()}
											</div>
											${this.renderQuoteMark()}
										</div>

										<p class="mt-4 text-base/6 font-semibold tracking-tight text-pretty text-gray-900 sm:text-lg/7">
											${item.highlight}
										</p>

										<blockquote class="mt-3 text-sm/6 text-pretty text-gray-600 sm:text-base/7">
											<p>${item.quote}</p>
										</blockquote>
									</div>

									<figcaption class="mt-6 flex items-center justify-between gap-3 border-t border-teal-950/10 pt-4">
										<div class="flex min-w-0 items-center gap-3">
											<div
												class="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-xs font-bold text-amber-900 ring-1 ring-amber-500/25 ring-inset"
												aria-hidden="true"
											>
												${item.initials}
											</div>
											<div class="min-w-0">
												<div class="truncate text-sm font-semibold text-gray-900">${item.author}</div>
												<div class="flex items-center gap-1.5 text-xs text-gray-500">
													${item.source === 'google'
														? html`${this.renderGoogleMark()}<span>${msg('Google-Bewertung')}</span>`
														: html`<span>${msg('Klientenstimme')}</span>`}
												</div>
											</div>
										</div>
									</figcaption>
								</figure>
							`,
						)}
						<div class="w-1 shrink-0 md:hidden" aria-hidden="true"></div>
					</div>

					<div class="mt-2 flex items-center justify-between px-1 md:hidden">
						<div class="flex items-center gap-2" role="tablist" aria-label=${msg('Erfahrungsberichte durchblättern')}>
							${testimonials.map(
								(item, index) => html`
									<button
										type="button"
										aria-label=${item.author}
										aria-current=${this.activeIndex === index ? 'true' : 'false'}
										class="h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${this.activeIndex === index
											? 'w-6 bg-teal-600'
											: 'w-2 bg-teal-950/20 hover:bg-teal-950/35'}"
										@click=${() => this.scrollToCard(index)}
									></button>
								`,
							)}
						</div>

						<div class="flex items-center gap-2">
							<button
								type="button"
								?disabled=${this.activeIndex === 0}
								aria-label=${msg('Vorherige Bewertung')}
								class="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 shadow-xs ring-1 ring-teal-950/10 transition-all motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-35"
								@click=${() => this.scrollToCard(Math.max(0, this.activeIndex - 1))}
							>
								<svg class="size-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
								</svg>
							</button>
							<button
								type="button"
								?disabled=${this.activeIndex >= testimonials.length - 1}
								aria-label=${msg('Nächste Bewertung')}
								class="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-gray-700 shadow-xs ring-1 ring-teal-950/10 transition-all motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:pointer-events-none disabled:opacity-35"
								@click=${() => this.scrollToCard(Math.min(testimonials.length - 1, this.activeIndex + 1))}
							>
								<svg class="size-4" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
								</svg>
							</button>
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

			.review-track {
				scrollbar-width: none;
				-ms-overflow-style: none;
			}

			.review-track::-webkit-scrollbar {
				display: none;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'customer-review': CustomerReview
	}
}
