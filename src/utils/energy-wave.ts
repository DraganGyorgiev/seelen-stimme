let cancelActivePortal: (() => void) | null = null

const SKIP_TAGS = new Set(['script', 'noscript', 'template'])
const SVG_NS = 'http://www.w3.org/2000/svg'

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
	const savedScrollX = window.scrollX
	const savedScrollY = window.scrollY

	const cx = Math.round(viewportWidth / 2)
	const cy = Math.round(viewportHeight / 2)
	const cornerDist = Math.ceil(Math.hypot(cx, cy))
	const maxFeather = 44
	// Extend past cornerDist + maxFeather so even the 4 corners fully clear before removal
	const endPortalRadius = cornerDist + maxFeather + 16

	const frozenOldPage = buildFrozenViewport(
		viewportWidth,
		viewportHeight,
		savedScrollX,
		savedScrollY,
	)

	const baseRingRadius = Math.max(180, Math.min(cornerDist, 560))
	const portalRing = buildPortalRing(cx, cy, baseRingRadius)

	document.body.appendChild(frozenOldPage)
	document.body.appendChild(portalRing)

	// Sync programmatic scroll after mounting so sticky headers & scrolled pages match pixel-for-pixel
	frozenOldPage.scrollTop = savedScrollY
	frozenOldPage.scrollLeft = savedScrollX

	let rafId = 0
	let finished = false

	const cleanup = () => {
		if (finished) return
		finished = true
		window.cancelAnimationFrame(rafId)
		frozenOldPage.remove()
		portalRing.remove()
		if (cancelActivePortal === cleanup) {
			cancelActivePortal = null
		}
	}
	cancelActivePortal = cleanup

	const routeSettled = waitForRouterLocationChange(160)
	// Swap the live DOM immediately underneath while frozenOldPage still covers 100% of the screen
	applyNavigation()

	void routeSettled.then(() => {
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
	_scrollX: number,
	_scrollY: number,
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
		width: `${width}px`,
		height: `${height}px`,
		overflow: 'hidden',
		backgroundColor: opaqueBg,
		pointerEvents: 'none',
		userSelect: 'none',
		zIndex: '9998',
		willChange: 'mask-image, -webkit-mask-image',
	})

	for (const child of Array.from(document.body.childNodes)) {
		const cloned = cloneInertNode(child)
		if (cloned) container.appendChild(cloned)
	}

	return container
}

function cloneInertNode(node: Node): Node | null {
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

	for (const attr of Array.from(el.attributes)) {
		if (attr.name === 'id' || attr.name === 'autofocus' || attr.name.startsWith('on')) {
			continue
		}
		clone.setAttribute(attr.name, attr.value)
	}

	if (el instanceof HTMLImageElement && clone instanceof HTMLImageElement) {
		if (el.currentSrc) clone.src = el.currentSrc
		clone.loading = 'eager'
		clone.decoding = 'sync'
	} else if (el instanceof HTMLInputElement && clone instanceof HTMLInputElement) {
		clone.value = el.value
		clone.checked = el.checked
	} else if (el instanceof HTMLTextAreaElement && clone instanceof HTMLTextAreaElement) {
		clone.value = el.value
	} else if (el instanceof HTMLSelectElement && clone instanceof HTMLSelectElement) {
		clone.selectedIndex = el.selectedIndex
	}

	if (el.shadowRoot) {
		try {
			const shadow = clone.attachShadow({ mode: 'open' })
			if (el.shadowRoot.adoptedStyleSheets.length > 0) {
				shadow.adoptedStyleSheets = [...el.shadowRoot.adoptedStyleSheets]
			}
			for (const shadowChild of Array.from(el.shadowRoot.childNodes)) {
				const clonedShadowChild = cloneInertNode(shadowChild)
				if (clonedShadowChild) shadow.appendChild(clonedShadowChild)
			}
		} catch {
			// Ignore elements that disallow shadow attachment
		}
	}

	if (!(el instanceof HTMLTextAreaElement)) {
		for (const child of Array.from(el.childNodes)) {
			const clonedChild = cloneInertNode(child)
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

function waitForRouterLocationChange(timeoutMs: number): Promise<void> {
	return new Promise((resolve) => {
		let settled = false
		const finish = () => {
			if (settled) return
			settled = true
			window.removeEventListener('vaadin-router-location-changed', finish)
			window.clearTimeout(timer)
			window.setTimeout(resolve, 0)
		}

		const timer = window.setTimeout(finish, timeoutMs)
		window.addEventListener('vaadin-router-location-changed', finish, { once: true })
	})
}