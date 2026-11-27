import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import tailwindCss from '../../../tailwind/tailwindCss.ts'
import '../../layouts/full-layout.ts'
import '../../../features/services/service-section-main.ts'
import '../../../components/welcome-main/welcome-section.ts'
import '../../../components/testemonials/customer-review.ts'
import '../../../components/image-and-quote/image-and-quote.ts'
import '../../../components/home/faq-teaser.ts'
import '../../../components/home/cta-section.ts'

@customElement('main-page')
export class MainPage extends LitElement {
	override render() {
		return html`
			<image-and-quote></image-and-quote>

			<full-layout>
				<welcome-section></welcome-section>
				<service-section-main></service-section-main>
				<customer-review></customer-review>
				<faq-teaser></faq-teaser>
				<cta-section></cta-section>
			</full-layout>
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
		'main-page': MainPage;
	}
}
