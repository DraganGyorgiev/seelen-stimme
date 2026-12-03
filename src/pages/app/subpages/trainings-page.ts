import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import '../../../features/trainings/trainings-section.ts'

@customElement('trainings-page')
export class TrainingsPage extends LitElement {
	override render() {
		return html`<trainings-section></trainings-section>`
	}

	static override styles = css`
		:host {
			display: block;
		}
	`
}

declare global {
	interface HTMLElementTagNameMap {
		'trainings-page': TrainingsPage
	}
}