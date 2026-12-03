import { LitElement, html, nothing } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import { currentLocalePath, navigateFromLinkClick } from '../../router/navigate.ts'

@customElement('footer-social-link')
export class FooterSocialLink extends LitElement {
	@property({ type: String }) href = ''
	@property({ type: String }) route = ''
	@property({ type: String }) label = ''
	@property({ type: String }) colorClass = 'text-gray-600 hover:bg-gray-900 hover:text-white hover:ring-gray-900'

	override render() {
		const linkClasses = `inline-flex size-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-gray-900/10 transition-all duration-200 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${this.colorClass}`

		if (this.route) {
			return html`
				<a
					href=${currentLocalePath(this.route)}
					@click=${(event: MouseEvent) => navigateFromLinkClick(event, this.route)}
					aria-label=${this.label}
					class=${linkClasses}
				>
					<slot></slot>
				</a>
			`
		}

		const isExternal = this.href.startsWith('http')

		return html`
			<a
				href=${this.href}
				target=${isExternal ? '_blank' : nothing}
				rel=${isExternal ? 'noopener noreferrer' : nothing}
				aria-label=${this.label}
				class=${linkClasses}
			>
				<slot></slot>
			</a>
		`
	}

	static override styles = tailwindCss
}

declare global {
	interface HTMLElementTagNameMap {
		'footer-social-link': FooterSocialLink
	}
}