import { Router } from '@vaadin/router'
import { opensInNewBrowsingContext } from './link-click.ts'
import { getLocale, localizedPath, type Locale } from '../i18n/locale.ts'
import { runWithEnergyWave } from '../utils/energy-wave.ts'

/**
 * Call sites use the German path as the canonical name of a page; the locale prefix is applied here so
 * no component has to know about the URL layout.
 */
export function currentLocalePath(path: string) {
	const url = new URL(path, 'http://n')
	const localized = localizedPath(url.pathname, getLocale() as Locale)
	return `${localized}${url.search}${url.hash}`
}

export function navigateTo(path: string) {
	runWithEnergyWave(() => Router.go(currentLocalePath(path)))
}

export function navigateFromLinkClick(event: MouseEvent, to: string) {
	if (opensInNewBrowsingContext(event)) return

	event.preventDefault()
	const target = currentLocalePath(to)
	const targetUrl = new URL(target, window.location.origin)

	if (targetUrl.pathname === window.location.pathname) {
		Router.go(target)
		return
	}

	runWithEnergyWave(() => {
		Router.go(target)
	})
}