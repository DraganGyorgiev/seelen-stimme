import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'

@localized()
@customElement('cta-buttons')
export class CtaButtons extends LitElement {
	override render() {
		return html`
			<div class="flex flex-wrap items-center gap-4">
				<a
					href=${currentLocalePath('/contact')}
					@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/contact')}
					class="inline-flex items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
				>
					${msg('Termin anfragen')}
				</a>
				<a
					href=${currentLocalePath('/services')}
					@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/services')}
					class="inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 transition-colors duration-200 ring-inset hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
				>
					${msg('Leistungen ansehen')}
					<span aria-hidden="true">→</span>
				</a>
			</div>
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
		'cta-buttons': CtaButtons
	}
}