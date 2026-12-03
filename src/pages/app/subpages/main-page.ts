import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import tailwindCss from '../../../tailwind/tailwindCss.ts'
import '../../../features/services/service-section-main.ts'
import '../../../features/trainings/training-section-main.ts'
import '../../../components/welcome-main/welcome-section.ts'
import type { HomeSectionTarget } from '../../../components/welcome-main/welcome-section.ts'
import '../../../components/testemonials/customer-review.ts'
import '../../../components/image-and-quote/image-and-quote.ts'
import '../../../components/home/faq-teaser.ts'
import '../../../components/home/cta-section.ts'

@customElement('main-page')
export class MainPage extends LitElement {
	private revealObserver?: IntersectionObserver

	override firstUpdated() {
		if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		const sections = this.renderRoot.querySelectorAll<HTMLElement>('[data-reveal]')
		this.revealObserver = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.setAttribute('data-visible', '')
					this.revealObserver?.unobserve(entry.target)
				}
			}
		},
			{ threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
		)

		for (const section of sections) {
			section.setAttribute('data-reveal-init', '')
			this.revealObserver.observe(section)
		}
	}

	override disconnectedCallback() {
		this.revealObserver?.disconnect()
		super.disconnectedCallback()
	}

	private handleScrollToSection(event: CustomEvent<HomeSectionTarget>) {
		const target = this.renderRoot.querySelector<HTMLElement>(`#home-${event.detail}`)
		target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	override render() {
		return html`
			<welcome-section @scroll-to-section=${this.handleScrollToSection}></welcome-section>
			<service-section-main id="home-services" data-reveal></service-section-main>
			<training-section-main id="home-trainings" data-reveal></training-section-main>
			<image-and-quote data-reveal></image-and-quote>
			<customer-review id="home-reviews" data-reveal></customer-review>
			<faq-teaser data-reveal></faq-teaser>
			<cta-section data-reveal></cta-section>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
			}
			
			[id^='home-'] {
				scroll-margin-top: 6rem;
			}
			
			[data-reveal-init] {
				opacity: 0;
				transform: translateY(22px);
				transition:
					opacity 550ms cubic-bezier(0.22, 1, 0.36, 1),
					transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
			}
			
			[data-reveal-init][data-visible] {
				opacity: 1;
				transform: translateY(0);
			}
			
			@media (prefers-reduced-motion: reduce) {
				[data-reveal-init] {
					opacity: 1;
					transform: none;
					transition: none;
				}
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'main-page': MainPage
	}
}