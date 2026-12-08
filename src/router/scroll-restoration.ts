const scrollPositions = new Map<number, number>()

let currentEntryKey = 0
let nextEntryKey = 1
let isHistoryNavigation = false
let isNavigating = false
let restoreGeneration = 0
let carriedPosition: number | undefined

// Vaadin Router renders the new page before this fires, but lazily-loaded chunks and images can still
// settle a frame later, so the restore is retried until the page is tall enough to hold the position.
const restoreAttempts = 10
const topVerifyFrames = 4

export type ScrollTarget = { type: 'none' } | { type: 'top' } | { type: 'position'; y: number }

export type ScrollContext = {
	hasHash: boolean
	carriedPosition?: number
	savedPosition?: number
	isHistoryNavigation: boolean
}

const cancelActiveRestore = () => {
	restoreGeneration++
	isNavigating = false
}

const onRouterGo = () => {
	scrollPositions.set(currentEntryKey, window.scrollY)
	isNavigating = true
}

const onPopState = () => {
	isHistoryNavigation = true
	isNavigating = true
}

const onWindowScroll = () => {
	if (isNavigating) return
	scrollPositions.set(currentEntryKey, window.scrollY)
}

export function decideScrollTarget(context: ScrollContext): ScrollTarget {
	if (context.hasHash) return { type: 'none' }
	if (context.carriedPosition !== undefined) return { type: 'position', y: context.carriedPosition }
	if (context.isHistoryNavigation && context.savedPosition !== undefined) {
		return { type: 'position', y: context.savedPosition }
	}
	return { type: 'top' }
}

export function startScrollRestoration() {
	history.scrollRestoration = 'manual'
	isHistoryNavigation = false
	isNavigating = false
	carriedPosition = undefined
	currentEntryKey = readEntryKey() ?? stampEntryKey()
	scrollPositions.set(currentEntryKey, window.scrollY)

	window.addEventListener('vaadin-router-go', onRouterGo)
	window.addEventListener('popstate', onPopState)
	window.addEventListener('touchstart', cancelActiveRestore, { passive: true })
	window.addEventListener('pointerdown', cancelActiveRestore, { passive: true })
	window.addEventListener('keydown', cancelActiveRestore, { passive: true })

	// Recording on every scroll keeps the position current for both directions: a forward click and a
	// browser Back both leave the page without any event that reliably precedes the DOM swap.
	window.addEventListener('scroll', onWindowScroll, { passive: true })
}

/**
 * Switching language navigates to a different URL for the page the visitor is already reading, so the
 * position is carried across instead of being treated as a fresh navigation.
 */
export function keepScrollOnNextNavigation() {
	carriedPosition = window.scrollY
}

export function restoreScrollPosition() {
	const generation = ++restoreGeneration
	isNavigating = true

	const context: ScrollContext = {
		hasHash: Boolean(location.hash),
		carriedPosition,
		savedPosition: undefined,
		isHistoryNavigation,
	}

	isHistoryNavigation = false
	carriedPosition = undefined
	currentEntryKey = readEntryKey() ?? stampEntryKey()
	context.savedPosition = scrollPositions.get(currentEntryKey)

	if (typeof document !== 'undefined' && document.body) {
		document.body.style.overflow = ''
	}

	const target = decideScrollTarget(context)
	if (target.type === 'none') {
		isNavigating = false
		return
	}

	if (target.type === 'top') {
		blurPersistentFooterFocus()
		scrollPositions.set(currentEntryKey, 0)
		scrollToInstant(0)
		settleScrollTowards(0, topVerifyFrames, generation, true)
		return
	}

	scrollPositions.set(currentEntryKey, target.y)
	scrollToInstant(target.y)
	settleScrollTowards(target.y, restoreAttempts, generation, false)
}

function scrollToInstant(target: number) {
	const root = typeof document !== 'undefined' ? document.documentElement : null
	const prevBehavior = root?.style.scrollBehavior ?? ''
	if (root) root.style.scrollBehavior = 'auto'
	window.scrollTo({ top: target, left: 0, behavior: 'auto' })
	if (root) {
		if (prevBehavior) {
			root.style.scrollBehavior = prevBehavior
		} else {
			root.style.removeProperty('scroll-behavior')
		}
	}
}

function settleScrollTowards(
	target: number,
	attemptsLeft: number,
	generation: number,
	verifyPostLayout: boolean,
) {
	requestAnimationFrame(() => {
		if (generation !== restoreGeneration) return

		const reachedTarget = Math.abs(window.scrollY - target) < 2
		if (!reachedTarget) {
			scrollToInstant(target)
		}

		const settledNow = Math.abs(window.scrollY - target) < 2
		if ((settledNow && !verifyPostLayout) || attemptsLeft <= 0) {
			isNavigating = false
			scrollPositions.set(currentEntryKey, window.scrollY)
			return
		}

		settleScrollTowards(target, attemptsLeft - 1, generation, false)
	})
}

function readEntryKey(): number | undefined {
	const state = history.state as { scrollKey?: number } | null
	return typeof state?.scrollKey === 'number' ? state.scrollKey : undefined
}

function stampEntryKey() {
	const key = nextEntryKey++
	history.replaceState({ ...(history.state as object), scrollKey: key }, '')
	return key
}

function blurPersistentFooterFocus() {
	if (typeof document === 'undefined') return
	let active: Element | null = document.activeElement
	let insideFooter = false
	while (active) {
		if (active.localName === 'site-footer') insideFooter = true
		const next: Element | null = active.shadowRoot?.activeElement ?? null
		if (!next) break
		active = next
	}
	if (insideFooter && active instanceof HTMLElement) {
		active.blur()
	}
}
