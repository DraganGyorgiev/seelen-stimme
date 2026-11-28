import { LitElement, html, css } from 'lit'
import {customElement} from "lit/decorators.js";
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'

@localized()
@customElement('cta-buttons')
export class CtaButtons extends LitElement {
	override render() {
		return html`
			<div class="flex w-full flex-wrap items-center justify-center gap-3 sm:gap-4 lg:w-auto lg:justify-start">
				<a
					href=${currentLocalePath('/contact')}
					@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/contact')}
					class="inline-flex items-center justify-center rounded-md bg-teal-600 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:bg-teal-700 sm:px-5 sm:text-sm motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
				>
					${msg('Termin anfragen')}
				</a>
				<a
					href=${currentLocalePath('/services')}
					@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/services')}
					class="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap text-gray-900 ring-1 ring-gray-300 transition-colors duration-200 ring-inset hover:bg-gray-50 sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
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
				width: 100%;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'cta-buttons': CtaButtons
	}
}