export const ROUTE_READY_EVENT = 'ss:route-ready'

let cancelActivePortal: (() => void) | null = null
let cachedFreezeSheet: CSSStyleSheet | null | undefined

const SKIP_TAGS = new Set(['script', 'noscript', 'template'])
const IMAGE_HANDLED_ATTRS = new Set(['src', 'srcset', 'sizes', 'loading', 'decoding', 'fetchpriority'])
const SVG_NS = 'http://www.w3.org/2000/svg'
const FREEZE_CSS = '*, *::before, *::after { animation: none !important; transition: none !important; }'

type ScrolledPair = {
	clone: HTMLElement
	left: number
	top: number
}

function getFreezeSheet(): CSSStyleSheet | null {
	if (cachedFreezeSheet !== undefined) return cachedFreezeSheet
	try {
		const sheet = new CSSStyleSheet()
		sheet.replaceSync(FREEZE_CSS)
		cachedFreezeSheet = sheet
	} catch {
		cachedFreezeSheet = null
	}
	return cachedFreezeSheet
}

export function runWithEnergyWave(applyNavigation: () => void, durationMs = 1500) {
	if (import.meta.env.MODE === 'test') {
		applyNavigation()
		return
	}

	const prefersReducedMotion =
		typeof window.matchMedia === 'function' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches

	if (prefersReducedMotion || typeof document === 'undefined' || !document.body) {
		applyNavigation()
		return
	}

	// Clean up any in-flight portal before capturing the current viewport
	cancelActivePortal?.()
	cancelActivePortal = null

	const viewportWidth = document.documentElement.clientWidth || window.innerWidth
	const viewportHeight = window.innerHeight
	const scrollbarWidth = Math.max(0, window.innerWidth - viewportWidth)
	const savedScrollX = window.scrollX
	const savedScrollY = window.scrollY

	const cx = Math.round(viewportWidth / 2)
	const cy = Math.round(viewportHeight / 2)
	const cornerDist = Math.ceil(Math.hypot(cx, cy))
	const maxFeather = 44
	const endPortalRadius = cornerDist + maxFeather + 16

	const scrolledPairs: ScrolledPair[] = []
	const frozenOldPage = buildFrozenViewport(
		viewportWidth,
		viewportHeight,
		scrollbarWidth,
		scrolledPairs,
	)

	const baseRingRadius = Math.max(180, Math.min(cornerDist, 560))
	const portalRing = buildPortalRing(cx, cy, baseRingRadius)

	document.body.appendChild(frozenOldPage)
	document.body.appendChild(portalRing)

	// Sync window and nested carousel scroll positions after mounting
	frozenOldPage.scrollTop = savedScrollY
	frozenOldPage.scrollLeft = savedScrollX
	for (const pair of scrolledPairs) {
		pair.clone.scrollLeft = pair.left
		pair.clone.scrollTop = pair.top
	}

	let rafId = 0
	let finished = false
	let cancelWait: (() => void) | null = null

	const cleanup = () => {
		if (finished) return
		finished = true
		cancelWait?.()
		cancelWait = null
		window.cancelAnimationFrame(rafId)
		frozenOldPage.remove()
		portalRing.remove()
		if (cancelActivePortal === cleanup) {
			cancelActivePortal = null
		}
	}
	cancelActivePortal = cleanup

	let routerGoFired = false
	const onRouterGo = () => {
		routerGoFired = true
	}
	window.addEventListener('vaadin-router-go', onRouterGo, { once: true })

	const waitHandle = waitForRouteReady(() => (routerGoFired ? 2500 : 80))
	cancelWait = waitHandle.cancel

	// Swap the live DOM underneath while frozenOldPage still covers 100% of the screen
	applyNavigation()
	window.removeEventListener('vaadin-router-go', onRouterGo)
	waitHandle.armTimeout()

	void waitHandle.promise.then(() => {
		if (finished) return

		let startTime: number | null = null

		const tick = (now: number) => {
			if (finished) return
			if (startTime === null) startTime = now

			const elapsed = Math.max(0, now - startTime)
			const t = Math.min(1, elapsed / durationMs)

			// Balanced portal curve: opens steadily in the center instead of rushing the first 500ms
			const progress = 0.4 * t + 0.6 * Math.sin((t * Math.PI) / 2)
			const r = progress * endPortalRadius

			if (r > 0.5) {
				const feather = Math.min(maxFeather, r * 0.65)
				const innerHole = Math.max(0, r - feather).toFixed(1)
				const outerSolid = (r + feather).toFixed(1)
				const mask = `radial-gradient(circle at ${cx}px ${cy}px, transparent 0px, transparent ${innerHole}px, #000 ${outerSolid}px)`
				frozenOldPage.style.webkitMaskImage = mask
				frozenOldPage.style.maskImage = mask
			}

			// 0.83 aligns the Teal-Amber crest of buildPortalRing directly over radius r
			const ringScale = Math.max(0.02, r / (0.83 * baseRingRadius))
			const ringOpacity =
				t < 0.06
					? 0.35 + (t / 0.06) * 0.65
					: t > 0.82
						? Math.max(0, 1 - (t - 0.82) / 0.18)
						: 1

			portalRing.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(4)})`
			portalRing.style.opacity = ringOpacity.toFixed(3)

			if (t >= 1) {
				cleanup()
				return
			}

			rafId = window.requestAnimationFrame(tick)
		}

		rafId = window.requestAnimationFrame(tick)
	})
}

function buildFrozenViewport(
	width: number,
	height: number,
	scrollbarWidth: number,
	scrolledPairs: ScrolledPair[],
): HTMLDivElement {
	const container = document.createElement('div')
	container.setAttribute('data-aura-portal', 'old-page')
	container.setAttribute('aria-hidden', 'true')

	const bodyBg = window.getComputedStyle(document.body).backgroundColor
	const rootBg = window.getComputedStyle(document.documentElement).backgroundColor
	const opaqueBg =
		bodyBg && bodyBg !== 'rgba(0, 0, 0, 0)' && bodyBg !== 'transparent'
			? bodyBg
			: rootBg && rootBg !== 'rgba(0, 0, 0, 0)' && rootBg !== 'transparent'
				? rootBg
				: '#ffffff'

	Object.assign(container.style, {
		position: 'fixed',
		top: '0',
		left: '0',
		boxSizing: 'content-box',
		width: `${width}px`,
		height: `${height}px`,
		borderRight: scrollbarWidth > 0 ? `${scrollbarWidth}px solid ${opaqueBg}` : '0',
		overflow: 'hidden',
		contain: 'paint',
		backgroundColor: opaqueBg,
		pointerEvents: 'none',
		userSelect: 'none',
		zIndex: '9998',
		willChange: 'mask-image, -webkit-mask-image',
	})

	const freezeStyle = document.createElement('style')
	freezeStyle.textContent = FREEZE_CSS
	container.appendChild(freezeStyle)

	for (const child of Array.from(document.body.childNodes)) {
		const cloned = cloneInertNode(child, scrolledPairs)
		if (cloned) container.appendChild(cloned)
	}

	// Guarantees scrollHeight >= savedScrollY + height so scrollTop never clamps near the footer
	const scrollRunway = document.createElement('div')
	Object.assign(scrollRunway.style, {
		height: `${height}px`,
		pointerEvents: 'none',
	})
	container.appendChild(scrollRunway)

	return container
}

function cloneInertNode(node: Node, scrolledPairs: ScrolledPair[]): Node | null {
	if (node.nodeType === Node.TEXT_NODE) {
		return document.createTextNode(node.textContent ?? '')
	}

	if (node.nodeType !== Node.ELEMENT_NODE) {
		return null
	}

	const el = node as Element
	const tag = el.localName

	if (SKIP_TAGS.has(tag) || el.hasAttribute('data-aura-portal')) {
		return null
	}

	if (el.namespaceURI === SVG_NS) {
		return el.cloneNode(true)
	}

	// Prefix custom elements so the browser never upgrades them as live reactive Lit components
	const targetTag = tag.includes('-')
		? tag.startsWith('ss-frozen-')
			? tag
			: `ss-frozen-${tag}`
		: tag

	const clone = document.createElement(targetTag)
	const isImg = el instanceof HTMLImageElement && clone instanceof HTMLImageElement

	for (const attr of Array.from(el.attributes)) {
		if (attr.name === 'id' || attr.name === 'autofocus' || attr.name.startsWith('on')) {
			continue
		}
		if (isImg && IMAGE_HANDLED_ATTRS.has(attr.name)) {
			continue
		}
		clone.setAttribute(attr.name, attr.value)
	}

	if (isImg) {
		if (el.complete && el.naturalWidth > 0) {
			if (!clone.hasAttribute('width')) clone.setAttribute('width', String(el.naturalWidth))
			if (!clone.hasAttribute('height')) clone.setAttribute('height', String(el.naturalHeight))
			clone.decoding = 'sync'
			clone.loading = 'eager'
			const resolvedSrc = el.currentSrc || el.getAttribute('src') || ''
			if (resolvedSrc) clone.src = resolvedSrc
		} else if (el.offsetHeight > 0) {
			clone.style.minHeight = `${el.offsetHeight}px`
		}
	} else if (el instanceof HTMLInputElement && clone instanceof HTMLInputElement) {
		clone.value = el.value
		clone.checked = el.checked
	} else if (el instanceof HTMLTextAreaElement && clone instanceof HTMLTextAreaElement) {
		clone.value = el.value
	} else if (el instanceof HTMLSelectElement && clone instanceof HTMLSelectElement) {
		clone.selectedIndex = el.selectedIndex
	}

	if (el instanceof HTMLElement && clone instanceof HTMLElement && (el.scrollLeft > 0 || el.scrollTop > 0)) {
		scrolledPairs.push({ clone, left: el.scrollLeft, top: el.scrollTop })
	}

	if (el.shadowRoot) {
		try {
			const shadow = clone.attachShadow({ mode: 'open' })
			const freezeSheet = getFreezeSheet()
			const sheets = el.shadowRoot.adoptedStyleSheets
			if (sheets.length > 0 || freezeSheet) {
				shadow.adoptedStyleSheets = freezeSheet ? [...sheets, freezeSheet] : [...sheets]
			}
			for (const shadowChild of Array.from(el.shadowRoot.childNodes)) {
				const clonedShadowChild = cloneInertNode(shadowChild, scrolledPairs)
				if (clonedShadowChild) shadow.appendChild(clonedShadowChild)
			}
		} catch {
			// Ignore elements that disallow shadow attachment
		}
	}

	if (!(el instanceof HTMLTextAreaElement)) {
		for (const child of Array.from(el.childNodes)) {
			const clonedChild = cloneInertNode(child, scrolledPairs)
			if (clonedChild) clone.appendChild(clonedChild)
		}
	}

	return clone
}

function buildPortalRing(cx: number, cy: number, baseRadius: number): HTMLDivElement {
	const diameter = baseRadius * 2
	const ring = document.createElement('div')
	ring.setAttribute('data-aura-portal', 'ring')
	ring.setAttribute('aria-hidden', 'true')

	Object.assign(ring.style, {
		position: 'fixed',
		left: `${cx}px`,
		top: `${cy}px`,
		width: `${diameter}px`,
		height: `${diameter}px`,
		borderRadius: '9999px',
		pointerEvents: 'none',
		zIndex: '9999',
		opacity: '0',
		transform: 'translate(-50%, -50%) scale(0.02)',
		willChange: 'transform, opacity',
		background:
			'radial-gradient(circle closest-side, transparent 62%, rgba(245, 158, 11, 0.16) 73%, rgba(245, 158, 11, 0.28) 80%, rgba(20, 184, 166, 0.34) 85%, rgba(20, 184, 166, 0.12) 93%, transparent 100%)',
	})

	return ring
}

function waitForRouteReady(getTimeoutMs: () => number) {
	let settled = false
	let timer = 0
	let resolvePromise!: () => void

	const cleanupListeners = () => {
		window.removeEventListener(ROUTE_READY_EVENT, finish)
		window.clearTimeout(timer)
	}

	const finish = () => {
		if (settled) return
		settled = true
		cleanupListeners()
		resolvePromise()
	}

	const promise = new Promise<void>((resolve) => {
		resolvePromise = resolve
		window.addEventListener(ROUTE_READY_EVENT, finish, { once: true })
	})

	return {
		promise,
		armTimeout: () => {
			if (settled) return
			timer = window.setTimeout(finish, getTimeoutMs())
		},
		cancel: () => {
			settled = true
			cleanupListeners()
		},
	}
}
