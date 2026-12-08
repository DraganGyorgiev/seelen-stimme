import { Router, type Route } from '@vaadin/router'
import { applyPageMeta } from './page-meta.ts'
import { applyStructuredData } from '../seo/structured-data.ts'
import { restoreScrollPosition, startScrollRestoration } from './scroll-restoration.ts'
import { activateLocale, getLocale, localeFromPath, localizedPath } from '../i18n/locale.ts'
import { ROUTE_READY_EVENT } from '../utils/energy-wave.ts'

import '../pages/app/app-page.ts'

type Page = {
	path: string
	component: string
	load: () => Promise<unknown>
}

const pages: Page[] = [
	{ path: '/', component: 'main-page', load: () => import('../pages/app/subpages/main-page.ts') },
	{ path: '/about', component: 'about-page', load: () => import('../pages/app/subpages/about-page.ts') },
	{ path: '/services', component: 'services-page', load: () => import('../pages/app/subpages/services-page.ts') },
	{ path: '/trainings', component: 'trainings-page', load: () => import('../pages/app/subpages/trainings-page.ts') },
	{ path: '/faq', component: 'faq-page', load: () => import('../pages/app/subpages/faq-page.ts') },
	{ path: '/contact', component: 'contact-page', load: () => import('../features/contact/contact-page.ts') },
	{
		path: '/impressum',
		component: 'impressum-page',
		load: () => import('../pages/app/subpages/legally-required/impressum-page.ts'),
	},
	{
		path: '/datenschutz',
		component: 'datenschutz-page',
		load: () => import('../pages/app/subpages/legally-required/datenschutz-page.ts'),
	},
	{
		path: '/agb',
		component: 'agb-page',
		load: () => import('../pages/app/subpages/legally-required/agb-page.ts'),
	},
	{
		path: '/cookies',
		component: 'cookies-page',
		load: () => import('../pages/app/subpages/legally-required/cookies-page.ts'),
	},
]

export const routablePaths = pages.map((page) => page.path)

async function settleOutletRender(outlet: HTMLElement) {
	const candidates = [
		outlet.firstElementChild,
		...Array.from(outlet.firstElementChild?.children ?? []),
	]

	const updates: Promise<unknown>[] = []
	for (const el of candidates) {
		if (el instanceof HTMLElement && 'updateComplete' in el) {
			const pending = (el as HTMLElement & { updateComplete?: Promise<unknown> }).updateComplete
			if (pending) updates.push(pending)
		}
	}

	if (updates.length > 0) {
		await Promise.all(updates)
	}

	if (typeof window.requestAnimationFrame === 'function') {
		await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()))
	}
}

export default class AppRouter extends Router {
	constructor(outlet: HTMLElement) {
		super(outlet)

		const toRoute = (page: Page, path: string): Route => ({
			path,
			component: page.component,
			action: async () => void (await page.load()),
		})

		this.setRoutes([
			{
				path: '/',
				component: 'app-page',
				children: [
					...pages.map((page) => toRoute(page, page.path)),
					...pages.map((page) => toRoute(page, localizedPath(page.path, 'en'))),
					{
						path: '(.*)',
						component: 'page-not-found',
						action: async () => void (await import('../pages/error/page-not-found.ts')),
					},
				],
			},
		])

		startScrollRestoration()

		window.addEventListener('vaadin-router-location-changed', async () => {
			const nextLocale = localeFromPath(window.location.pathname)
			const localeChanged = getLocale() !== nextLocale

			if (!localeChanged) {
				restoreScrollPosition()
			}

			await activateLocale(nextLocale)
			applyPageMeta(window.location.pathname)
			applyStructuredData()

			if (localeChanged) {
				restoreScrollPosition()
			}

			await settleOutletRender(outlet)
			window.dispatchEvent(new CustomEvent(ROUTE_READY_EVENT))
		})
	}
}
