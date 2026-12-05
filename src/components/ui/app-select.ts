import { LitElement, html, css, nothing } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import tailwindCss from '../../tailwind/tailwindCss.ts'

export type AppSelectOption = {
	value: string
	label: string
	sublabel?: string
	badge?: string
}

export type AppSelectGroup = {
	label: string
	options: AppSelectOption[]
}

@customElement('app-select')
export class AppSelect extends LitElement {
	static override shadowRootOptions = {
		...LitElement.shadowRootOptions,
		delegatesFocus: true,
	}

	@property({ type: String }) value = ''
	@property({ type: String }) label = ''
	@property({ type: String }) placeholder = ''
	@property({ type: String }) variant: 'form' | 'card' = 'form'
	@property({ attribute: false }) options: AppSelectOption[] = []
	@property({ attribute: false }) groups: AppSelectGroup[] = []

	@state() private open = false
	@state() private openUpward = false
	@state() private activeIndex = -1

	private get allOptions(): AppSelectOption[] {
		return this.groups.length > 0
			? this.groups.flatMap((group) => group.options)
			: this.options
	}

	private readonly handleOutsidePointerDown = (event: PointerEvent) => {
		if (!this.open) return
		if (!event.composedPath().includes(this)) {
			this.setOpen(false)
		}
	}

	override connectedCallback() {
		super.connectedCallback()
		document.addEventListener('pointerdown', this.handleOutsidePointerDown)
	}

	override disconnectedCallback() {
		document.removeEventListener('pointerdown', this.handleOutsidePointerDown)
		this.toggleAttribute('data-open', false)
		super.disconnectedCallback()
	}

	public focusTrigger(openMenu = false) {
		this.renderRoot.querySelector<HTMLButtonElement>('button[role="combobox"]')?.focus()
		if (openMenu && !this.open) {
			this.setOpen(true)
		}
	}

	private setOpen(nextOpen: boolean) {
		if (this.open === nextOpen) return

		if (nextOpen) {
			const rect = this.getBoundingClientRect()
			const spaceBelow = window.innerHeight - rect.bottom
			this.openUpward = spaceBelow < 260 && rect.top > spaceBelow

			const selectedIdx = this.allOptions.findIndex((opt) => opt.value === this.value)
			this.activeIndex = selectedIdx >= 0 ? selectedIdx : 0
		}

		this.open = nextOpen
		this.toggleAttribute('data-open', nextOpen)

		if (nextOpen) {
			void this.updateComplete.then(() => this.scrollActiveIntoView())
		}
	}

	private scrollActiveIntoView() {
		const listbox = this.renderRoot.querySelector<HTMLElement>('[role="listbox"]')
		const activeEl = this.renderRoot.querySelector<HTMLElement>(`#opt-${this.activeIndex}`)
		if (!listbox || !activeEl) return

		const top = activeEl.offsetTop
		const bottom = top + activeEl.offsetHeight
		if (top < listbox.scrollTop) {
			listbox.scrollTop = Math.max(0, top - 8)
		} else if (bottom > listbox.scrollTop + listbox.clientHeight) {
			listbox.scrollTop = bottom - listbox.clientHeight + 8
		}
	}

	private chooseOption(nextValue: string) {
		const changed = this.value !== nextValue
		this.value = nextValue
		this.setOpen(false)
		this.renderRoot.querySelector<HTMLButtonElement>('button[role="combobox"]')?.focus()

		if (changed) {
			this.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
			this.dispatchEvent(new Event('change', { bubbles: true, composed: true }))
		}
	}

	private handleKeyDown(event: KeyboardEvent) {
		const list = this.allOptions
		if (list.length === 0) return

		if (event.key === 'Escape') {
			if (!this.open) return
			event.preventDefault()
			event.stopPropagation()
			this.setOpen(false)
			return
		}

		if (event.key === 'Tab') {
			if (this.open) this.setOpen(false)
			return
		}

		if (event.key === 'ArrowDown') {
			event.preventDefault()
			if (!this.open) {
				this.setOpen(true)
				return
			}
			this.activeIndex = (this.activeIndex + 1) % list.length
			void this.updateComplete.then(() => this.scrollActiveIntoView())
			return
		}

		if (event.key === 'ArrowUp') {
			event.preventDefault()
			if (!this.open) {
				this.setOpen(true)
				return
			}
			this.activeIndex = (this.activeIndex - 1 + list.length) % list.length
			void this.updateComplete.then(() => this.scrollActiveIntoView())
			return
		}

		if (event.key === 'Home' && this.open) {
			event.preventDefault()
			this.activeIndex = 0
			void this.updateComplete.then(() => this.scrollActiveIntoView())
			return
		}

		if (event.key === 'End' && this.open) {
			event.preventDefault()
			this.activeIndex = list.length - 1
			void this.updateComplete.then(() => this.scrollActiveIntoView())
			return
		}

		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			if (!this.open) {
				this.setOpen(true)
			} else if (this.activeIndex >= 0 && this.activeIndex < list.length) {
				this.chooseOption(list[this.activeIndex].value)
			}
		}
	}

	override render() {
		const selected = this.allOptions.find((opt) => opt.value === this.value)
		const triggerClasses =
			this.variant === 'card'
				? 'flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-left text-sm sm:text-base font-medium text-gray-900 shadow-xs outline-1 -outline-offset-1 outline-teal-900/15 transition-all duration-150 hover:outline-teal-600/40 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-600'
				: 'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md bg-white px-3.5 py-2 text-left text-sm sm:text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 transition-all duration-150 hover:outline-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-600'

		return html`
			<div class="relative" @keydown=${this.handleKeyDown}>
				<button
					type="button"
					role="combobox"
					aria-label=${this.label || nothing}
					aria-haspopup="listbox"
					aria-expanded=${this.open ? 'true' : 'false'}
					aria-controls="select-listbox"
					aria-activedescendant=${this.open && this.activeIndex >= 0 ? `opt-${this.activeIndex}` : nothing}
					class=${triggerClasses}
					@click=${() => this.setOpen(!this.open)}
				>
					<span class="min-w-0 flex-1">
						${selected
							? html`
								<span class="flex items-center justify-between gap-2.5">
										<span class="line-clamp-2 leading-snug text-pretty text-gray-900">${selected.label}</span>
										${selected.badge
											? html`<span class="shrink-0 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/15 ring-inset">
													${selected.badge}
												</span>`
											: nothing}
									</span>
								${selected.sublabel
									? html`<span class="mt-0.5 block text-xs font-normal text-gray-500">${selected.sublabel}</span>`
									: nothing}
							`
							: html`<span class="text-gray-400">${this.placeholder}</span>`}
					</span>

					<svg
						class="size-4 shrink-0 text-gray-500 motion-safe:transition-transform motion-safe:duration-200 ${this.open ? 'rotate-180 text-teal-600' : ''}"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="2"
						stroke="currentColor"
						aria-hidden="true"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
					</svg>
				</button>

				<div
					id="select-listbox"
					role="listbox"
					tabindex="-1"
					aria-label=${this.label || nothing}
					class="select-popover ${this.open ? 'is-open' : ''} ${this.openUpward ? 'is-upward' : ''} absolute inset-x-0 z-30 max-h-72 overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-xl shadow-teal-950/10 ring-1 ring-teal-950/10"
				>
					${this.renderMenuItems()}
				</div>
			</div>
		`
	}

	private renderMenuItems() {
		if (this.groups.length > 0) {
			let flatIndex = 0
			return this.groups.map((group, groupIdx) => {
				const groupId = `group-${groupIdx}`
				return html`
					<div
						role="group"
						aria-labelledby=${groupId}
						class=${groupIdx > 0 ? 'mt-1 border-t border-gray-100 pt-1.5' : ''}
					>
						<div
							id=${groupId}
							class="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-wider text-teal-800/75 uppercase select-none"
						>
							${group.label}
						</div>
						${group.options.map((option) => this.renderOption(option, flatIndex++))}
					</div>
				`
			})
		}

		return this.options.map((option, idx) => this.renderOption(option, idx))
	}

	private renderOption(option: AppSelectOption, index: number) {
		const isSelected = option.value === this.value
		const isActive = index === this.activeIndex

		return html`
			<div
				id=${`opt-${index}`}
				role="option"
				aria-selected=${isSelected ? 'true' : 'false'}
				class="flex cursor-pointer items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm/5 transition-colors select-none ${isSelected
					? 'bg-teal-50/85 font-medium text-teal-950'
					: isActive
						? 'bg-teal-50/50 text-gray-900'
						: 'text-gray-700 hover:bg-teal-50/50 hover:text-gray-900'}"
				@mouseenter=${() => (this.activeIndex = index)}
				@click=${() => this.chooseOption(option.value)}
			>
				<span class="min-w-0 flex-1">
					<span class="block text-pretty">${option.label}</span>${option.sublabel
					? html`<span class="mt-0.5 block text-xs font-normal ${isSelected ? 'text-teal-800/80' : 'text-gray-500'}">
								${option.sublabel}
							</span>`
					: nothing}
				</span>

				<span class="flex shrink-0 items-center gap-2 pt-0.5">
					${option.badge
						? html`<span class="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/15 ring-inset">
								${option.badge}
							</span>`
						: nothing}
					${isSelected
						? html`<svg class="size-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke-width="2.25" stroke="currentColor" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
						</svg>`
						: html`<span class="size-4" aria-hidden="true"></span>`}
				</span>
			</div>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
				position: relative;
			}
			
			:host([data-open]) {
				z-index: 30;
			}
			
			.select-popover {
				top: calc(100% + 0.375rem);
				transform-origin: top center;
				opacity: 0;
				visibility: hidden;
				pointer-events: none;
				transform: translateY(-4px) scale(0.985);
			}
			
			.select-popover.is-upward {
				top: auto;
				bottom: calc(100% + 0.375rem);
				transform-origin: bottom center;
				transform: translateY(4px) scale(0.985);
			}
			
			.select-popover.is-open {
				opacity: 1;
				visibility: visible;
				pointer-events: auto;
				transform: translateY(0) scale(1);
			}
			
			@media (prefers-reduced-motion: no-preference) {
				.select-popover {
					transition:
						opacity 170ms cubic-bezier(0.22, 1, 0.36, 1),
						transform 170ms cubic-bezier(0.22, 1, 0.36, 1),
						visibility 0s linear 170ms;
				}
				
				.select-popover.is-open {
					transition:
						opacity 170ms cubic-bezier(0.22, 1, 0.36, 1),
						transform 170ms cubic-bezier(0.22, 1, 0.36, 1),
						visibility 0s linear 0s;
				}
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'app-select': AppSelect
	}
}