import { LitElement, html, css, nothing } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../../tailwind/tailwindCss.ts'
import image from '../../../assets/about_me_photo.webp'
import { currentLocalePath, navigateFromLinkClick } from '../../../router/navigate.ts'
import '../../../components/home/cta-buttons.ts'

@localized()
@customElement('about-page')
export class AboutPage extends LitElement {
	override render() {
		const chapters = [
			{
				step: '01',
				overline: msg('Kindheit & Ursprung'),
				text: msg(
					'Schon seit meiner Kindheit habe ich vieles hinterfragt und wollte die Dinge tiefer verstehen – besonders die Frage nach dem Leben nach dem Tod. Für mich war früh spürbar, dass mit dem Tod nicht einfach alles endet und wir auf einer anderen Ebene weiterbestehen.',
				),
			},
			{
				step: '02',
				overline: msg('Zeichen & Entfaltung'),
				text: msg(
					'Da ich von klein auf offen für die Geistige Welt war, zeigten sich bei mir im Laufe der Zeit Wahrträume, Vorahnungen und innere Bilder, die immer deutlicher wurden. Ich erhielt viele klare Zeichen und Impulse, die ich nicht mehr als Zufall abtun konnte. Diese Erfahrungen haben mich schließlich dazu geführt, meine mediale Wahrnehmung bewusst zu entwickeln.',
				),
			},
			{
				step: '03',
				overline: msg('Ausbildung & innerer Weg'),
				text: msg(
					'Ich ließ mich medial ausbilden, besuchte zahlreiche Kurse und vertiefte meine Fähigkeiten in enger Verbindung mit der Geistigen Welt. Dieser Weg war für mich nicht nur eine Ausbildung, sondern ein innerer Entwicklungsprozess, der mich bis heute begleitet.',
				),
			},
		]

		const values = [
			{
				title: msg('Auf Augenhöhe'),
				subtitle: msg('Ehrlich, geerdet & herzlich'),
			},
			{
				title: msg('Geschützter Raum'),
				subtitle: msg('100 % vertraulich & wertfrei'),
			},
			{
				title: msg('Wissen weitergeben'),
				subtitle: msg('Sitzungen & 1:1-Ausbildung'),
			},
		]

		return html`
			<section class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/65 via-amber-50/15 to-teal-50/35 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:py-20">
				<div class="pointer-events-none absolute -top-24 left-1/4 -z-10 size-80 rounded-full bg-teal-200/30 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute top-52 -right-20 -z-10 size-72 rounded-full bg-amber-100/50 blur-3xl" aria-hidden="true"></div>
				<div class="pointer-events-none absolute bottom-16 left-1/3 -z-10 size-80 rounded-full bg-teal-100/55 blur-3xl" aria-hidden="true"></div>

				<div class="mx-auto max-w-7xl px-6 lg:px-8">
					<div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
						<div class="lg:sticky lg:top-32 lg:col-span-5">
							<div class="relative mx-auto w-56 sm:w-72 lg:w-full lg:max-w-md">
								<div class="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-linear-to-tr from-teal-200/60 via-teal-50/50 to-amber-100/70 blur-md lg:-inset-3 lg:-rotate-2 lg:blur-none" aria-hidden="true"></div>

								<img
									src=${image}
									alt=${msg('Stefana Gyorgiev – Spirituelle Begleiterin')}
									fetchpriority="high"
									decoding="async"
									class="aspect-4/5 w-full rounded-3xl object-cover object-top shadow-xl ring-4 ring-white lg:aspect-auto lg:h-auto"
								/>
							</div>

							<blockquote class="mx-auto mt-8 hidden max-w-md rounded-2xl bg-amber-50/75 px-5 py-4 text-sm/6 text-gray-700 italic ring-1 ring-amber-500/20 lg:block">
									„${msg('Jede Begegnung ist so individuell wie du selbst – ein Raum, in dem du dich sicher, verstanden und angenommen fühlst.')}“
							</blockquote>
						</div>

						<div class="mx-auto max-w-2xl lg:col-span-7 lg:mx-0 lg:max-w-none">
							<div class="text-center lg:text-left">
								<span class="inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-4 py-1.5 text-sm font-semibold text-teal-800 shadow-2xs ring-1 ring-teal-600/20 ring-inset sm:px-5 sm:py-2 sm:text-base">
									<span class="size-2 rounded-full bg-teal-600" aria-hidden="true"></span>
									${msg('Stefana Gyorgiev · Mein Weg')}
								</span>

								<h1 class="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-5xl">
									${msg('Das bin ich')}
								</h1>

								<p class="mt-5 text-lg/8 font-medium text-pretty text-gray-700 sm:text-xl/8">
									${msg('Mein Name ist Stefana Gyorgiev. Ich wurde 1989 in Serbien geboren und lebe seit meinem zweiten Lebensjahr mit meiner Familie in Österreich. Ich habe einen Sohn und lebe in einem Haus auf dem Land.')}
								</p>
							</div>

							<ol class="mt-10 space-y-8">
								${chapters.map((chapter, index) => html`
									<li class="relative flex gap-4 sm:gap-5">
										${index < chapters.length - 1 ? html`<span class="pointer-events-none absolute top-9 -bottom-8 left-4 w-0.5 bg-linear-to-b from-teal-200 to-teal-100/40" aria-hidden="true"></span>` : nothing}

										<span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-700 shadow-xs ring-1 ring-teal-600/20 ring-inset" aria-hidden="true">
											${chapter.step}
										</span>

										<div class="pt-0.5">
											<h2 class="text-xs font-semibold tracking-wider text-teal-700 uppercase">
												${chapter.overline}
											</h2>
											<p class="mt-1.5 text-base/7 text-pretty text-gray-600 sm:text-lg/8">${chapter.text}</p>
										</div>
									</li>
								`)}
							</ol>

							<div class="mt-10 rounded-3xl bg-linear-to-br from-teal-50/85 via-white to-amber-50/55 p-6 shadow-sm ring-1 ring-teal-900/10 sm:p-8">
								<span class="inline-flex items-center rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-teal-800 ring-1 ring-teal-600/20 ring-inset sm:text-sm">
									${msg('Heute · Ein neues Kapitel')}
								</span>

								<div class="mt-4 space-y-4 text-base/7 text-pretty text-gray-700 sm:text-lg/8">
									<p>
										${msg('Über viele Jahre durfte ich zahlreiche berührende Jenseitskontakte begleiten, die mein Vertrauen und meine Verbindung zur Geistigen Welt tief geprägt haben. Heute fließt all diese Erfahrung in ein neues Kapitel ein: Ich begleite Menschen mitten im Leben dabei, Klarheit bei persönlichen Fragen zu gewinnen, energetische Blockaden zu lösen und die eigene Intuition sowie innere Kraft zu stärken.')}
									</p>
									<p>
										${msg('Ob im Aura-Reading, in der Energieheilung, in der medialen Begleitung oder gemeinsam im Übungszirkel – mir ist es eine Herzensangelegenheit, dir bodenständig, ehrlich und auf Augenhöhe zu begegnen, damit du deinen eigenen Weg gestärkt und mit Vertrauen weitergehen kannst.')}
									</p>
								</div>
							</div>

							<div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
								${values.map((item) => html`
									<div class="rounded-2xl bg-white px-4 py-3.5 shadow-xs ring-1 ring-teal-900/10">
										<p class="text-sm font-semibold text-gray-900">${item.title}</p>
										<p class="mt-0.5 text-xs text-gray-500">${item.subtitle}</p>
									</div>
								`)}
							</div>

							<div class="mt-10 flex flex-col items-center gap-5 border-t border-teal-900/10 pt-8 lg:items-start">
								<cta-buttons></cta-buttons>

								<a
									href=${currentLocalePath('/trainings')}
									@click=${(event: MouseEvent) => navigateFromLinkClick(event, '/trainings')}
									class="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-teal-700 transition-colors hover:text-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
								>
									${msg('Oder entdecke meine zertifizierte 1:1-Ausbildung')}
									<span aria-hidden="true">→</span>
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>
		`
	}

	static override styles = [
		tailwindCss,
		css`
			:host {
				display: block;
			}
		`,
	]
}

declare global {
	interface HTMLElementTagNameMap {
		'about-page': AboutPage
	}
}