import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import Logo from '../../assets/Logo-cropped.webp'
import { stripLocale } from '../../i18n/locale.ts'
import { opensInNewBrowsingContext } from '../../router/link-click.ts'
import '../links/app-link.ts'
import './language-switcher.ts'

@localized()
@customElement('site-header')
export class SiteHeader extends LitElement {
	@state() private isMenuOpen = false
	@state() private instantClose = false
	@state() private currentPath = stripLocale(window.location.pathname)

	private lastPathname = window.location.pathname

	private setMenuOpen(open: boolean, instant = false) {
		this.instantClose = open ? false : instant
		this.isMenuOpen = open
		document.body.style.overflow = open ? 'hidden' : ''
	}

	private readonly onLocationChanged = () => {
		const nextPathname = window.location.pathname
		const pathnameChanged = nextPathname !== this.lastPathname
		this.lastPathname = nextPathname
		this.currentPath = stripLocale(nextPathname)

		if (this.isMenuOpen) {
			this.setMenuOpen(false, pathnameChanged)
		}
	}

	private readonly onKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Escape' && this.isMenuOpen) {
			this.setMenuOpen(false)
		}
	}

	private readonly onResize = () => {
		if (this.isMenuOpen && window.innerWidth >= 1024) {
			this.setMenuOpen(false, true)
		}
	}

		private handleMobilePanelClick(event: MouseEvent) {
		if (opensInNewBrowsingContext(event)) return

		const appLink = event
			.composedPath()
			.find(
				(node): node is HTMLElement & { to: string } =>
					node instanceof HTMLElement && node.localName === 'app-link',
			)

		if (!appLink) return

		this.setMenuOpen(false, appLink.to !== this.currentPath)
	}

	override connectedCallback() {
		super.connectedCallback()
		window.addEventListener('vaadin-router-location-changed', this.onLocationChanged)
		window.addEventListener('keydown', this.onKeyDown)
		window.addEventListener('resize', this.onResize)
	}

	override disconnectedCallback() {
		super.disconnectedCallback()
		window.removeEventListener('vaadin-router-location-changed', this.onLocationChanged)
		window.removeEventListener('keydown', this.onKeyDown)
		window.removeEventListener('resize', this.onResize)
		document.body.style.overflow = ''
	}

	override render() {
		const pages = [
			{ label: msg('Home'), route: '/' },
			{ label: msg('Über mich'), route: '/about' },
			{ label: msg('Leistungen'), route: '/services' },
			{ label: msg('Ausbildungen'), route: '/trainings' },
			{ label: msg('FAQ'), route: '/faq' },
			{ label: msg('Kontakt'), route: '/contact' },
		]

		return html`
			<header class="sticky inset-x-0 top-0 z-50 bg-white shadow-sm">
				<nav class="flex items-center justify-between p-5 lg:px-5 lg:py-5" aria-label=${msg('Hauptnavigation')}>
					<div class="flex flex-1">
						<app-link to="/" variant="logo">
							<span class="sr-only">${msg('Seelen-Stimme – zur Startseite')}</span>
							<img
								class="h-18 w-auto pr-3 xl:h-25"
								src=${Logo}
								alt="Seelen-Stimme"
								width="240"
								height="100"
							/>
						</app-link>
					</div>

					<div class="flex lg:hidden">
						<button
							type="button"
							aria-expanded=${this.isMenuOpen}
							aria-controls="mobile-menu"
							class="-m-2.5 inline-flex cursor-pointer items-center justify-center rounded-md p-2.5 text-gray-700 transition-transform motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
							@click=${() => this.setMenuOpen(true)}
						>
							<span class="sr-only">${msg('Menü öffnen')}</span>
							<svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
							</svg>
						</button>
					</div>

					<div class="hidden items-center lg:flex lg:gap-x-5 xl:gap-x-6">
						${pages.map((page) => html`
							<app-link
								to=${page.route}
								class="box-border px-1 pt-1 pb-2 text-lg font-medium whitespace-nowrap xl:text-xl"
								.active=${this.currentPath === page.route}
							>
								${page.label}
							</app-link>
						`)}

						<language-switcher></language-switcher>
					</div>
				</nav>

				<div
					id="mobile-menu"
					class="mobile-drawer-root fixed inset-0 z-50 overflow-hidden lg:hidden ${this.isMenuOpen ? 'is-open' : ''} ${this.instantClose ? 'is-instant' : ''}"
					role="dialog"
					aria-modal="true"
					aria-hidden=${this.isMenuOpen ? 'false' : 'true'}
					?inert=${!this.isMenuOpen}
					aria-label=${msg('Menü')}
				>
					<div
						class="mobile-backdrop fixed inset-0 z-10 bg-teal-950/25"
						@click=${() => this.setMenuOpen(false)}
					></div>

					<div
						class="mobile-panel fixed inset-y-0 right-0 z-20 w-full max-w-sm overflow-y-auto bg-white px-6 py-6"
						@click=${this.handleMobilePanelClick}
					>
						<div class="flex items-center justify-between">
							<app-link to="/" variant="logo">
								<span class="sr-only">${msg('Seelen-Stimme – zur Startseite')}</span>
								<img class="h-20 w-auto pr-2.5" src=${Logo} alt="Seelen-Stimme" width="240" height="100" />
							</app-link>

							<button
								type="button"
								class="-m-2.5 cursor-pointer rounded-md p-2.5 text-gray-700 transition-transform motion-safe:active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
								@click=${() => this.setMenuOpen(false)}
							>
								<span class="sr-only">${msg('Menü schließen')}</span>
								<svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
								</svg>
							</button>
						</div>

						<div class="mt-6 space-y-4">
							${pages.map((page) => html`
								<app-link
									to=${page.route}
									.active=${this.currentPath === page.route}
									class="block py-2 text-lg font-medium"
								>
									${page.label}
								</app-link>
							`)}
						</div>

						<div class="mt-6 border-t border-gray-900/10 pt-6">
							<language-switcher></language-switcher>
						</div>
					</div>
				</div>
			</header>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
				position: sticky;
				top: 0;
				z-index: 50;
			}
			
			.mobile-drawer-root {
				pointer-events: none;
			}
			
			.mobile-drawer-root.is-open {
				pointer-events: auto;
			}
			
			.mobile-backdrop {
				opacity: 0;
				pointer-events: none;
				will-change: opacity;
			}
			
			.mobile-drawer-root.is-open .mobile-backdrop {
				opacity: 1;
				pointer-events: auto;
			}
			
			.mobile-panel {
				transform: translate3d(100%, 0, 0);
				box-shadow: none;
				pointer-events: none;
				will-change: transform;
			}
			
			.mobile-drawer-root.is-open .mobile-panel {
				transform: translate3d(0, 0, 0);
				box-shadow:
					0 25px 50px -12px rgb(15 23 42 / 0.22),
					0 0 0 1px rgb(17 24 39 / 0.08);
				pointer-events: auto;
			}
			
			@media (prefers-reduced-motion: no-preference) {
				.mobile-drawer-root:not(.is-instant) .mobile-backdrop {
					transition: opacity 1000ms cubic-bezier(0.22, 1, 0.36, 1);
				}
				
				.mobile-drawer-root:not(.is-instant) .mobile-panel {
					transition:
						transform 1000ms cubic-bezier(0.22, 1, 0.36, 1),
						box-shadow 1000ms cubic-bezier(0.22, 1, 0.36, 1);
				}
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'site-header': SiteHeader
	}
}
