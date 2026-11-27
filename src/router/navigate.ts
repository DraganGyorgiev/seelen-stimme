import { Router } from '@vaadin/router'
import { opensInNewBrowsingContext } from './link-click.ts'
import { getLocale, localizedPath, type Locale } from '../i18n/locale.ts'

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
	Router.go(currentLocalePath(path))
}

export function navigateFromLinkClick(event: MouseEvent, to: string) {
	if(opensInNewBrowsingContext(event)) return

	event.preventDefault()
	navigateTo(to)
}
