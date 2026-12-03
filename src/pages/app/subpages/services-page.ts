import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import tailwindCss from '../../../tailwind/tailwindCss.ts'
import '../../../features/services/service-section.ts'

@customElement('services-page')
export class ServicesPage extends LitElement {
	override render() {
		return html`<service-section></service-section>`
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
		'services-page': ServicesPage
	}
}