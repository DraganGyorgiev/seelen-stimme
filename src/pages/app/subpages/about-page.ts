import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../../tailwind/tailwindCss.ts'
import image from '../../../assets/about_me_photo.webp'
import "../../../components/home/cta-buttons.ts"

@localized()
@customElement('about-page')
export class AboutPage extends LitElement {
	override render() {
		return html`
			<div class="relative isolate overflow-hidden bg-linear-to-b from-teal-50/40 via-white to-white">
				<div class="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
					<div class="mx-auto max-w-2xl lg:mx-0 lg:grid lg:max-w-none lg:grid-cols-2 lg:items-start lg:gap-x-16">
						<div>
							<h1 class="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-6xl">
								${msg('Das bin ich')}
							</h1>

							<div class="mt-8 flex flex-col gap-6 text-base/7 text-pretty text-gray-600 sm:text-lg/8">
								<p class="text-lg/8 font-medium text-gray-700 sm:text-xl/8">
									${msg('Mein Name ist Stefana Gyorgiev. Ich wurde 1989 in Serbien geboren und lebe seit meinem zweiten Lebensjahr mit meiner Familie in Österreich. Ich habe einen Sohn und lebe in einem Haus auf dem Land.',)}
								</p>
								<p>
									${msg('Schon seit meiner Kindheit habe ich vieles hinterfragt und wollte die Dinge tiefer verstehen – besonders die Frage nach dem Leben nach dem Tod. Für mich war früh spürbar, dass mit dem Tod nicht einfach alles endet und wir auf einer anderen Ebene weiterbestehen.')}
								</p>
								<p>
									${msg('Da ich von klein auf offen für die Geistige Welt war, zeigten sich bei mir im Laufe der Zeit Wahrträume, Vorahnungen und innere Bilder, die immer deutlicher wurden. Ich erhielt viele klare Zeichen und Impulse, die ich nicht mehr als Zufall abtun konnte. Diese Erfahrungen haben mich schließlich dazu geführt, meine mediale Wahrnehmung bewusst zu entwickeln.')}
								</p>
								<p>
									${msg('Ich ließ mich medial ausbilden, besuchte zahlreiche Kurse und vertiefte meine Fähigkeiten in enger Verbindung mit der Geistigen Welt. Dieser Weg war für mich nicht nur eine Ausbildung, sondern ein innerer Entwicklungsprozess, der mich bis heute begleitet.',)}
								</p>
								<p>
									${msg('Über viele Jahre durfte ich zahlreiche berührende Jenseitskontakte begleiten, die mein Vertrauen und meine Verbindung zur Geistigen Welt tief geprägt haben. Heute fließt all diese Erfahrung in ein neues Kapitel ein: Ich begleite Menschen mitten im Leben dabei, Klarheit bei persönlichen Fragen zu gewinnen, energetische Blockaden zu lösen und die eigene Intuition sowie innere Kraft zu stärken.')}
								</p>
								<p>
									${msg('Ob im Aura-Reading, in der Energieheilung, in der medialen Beratung oder gemeinsam im Übungszirkel – mir ist es eine Herzensangelegenheit, dir bodenständig, ehrlich und auf Augenhöhe zu begegnen, damit du deinen eigenen Weg gestärkt und mit Vertrauen weitergehen kannst.')}
								</p>
							</div>
						</div>

						<img
							src=${image}
							alt=${msg('Stefana Gyorgiev – Spirituelle Begleiterin')}
							fetchpriority="high"
							decoding="async"
							class="mx-auto mt-10 w-full max-w-xs rounded-3xl object-cover shadow-xl ring-1 ring-gray-900/10 sm:mt-12 sm:max-w-sm lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mx-0 lg:mt-0 lg:max-w-none"
						/>

						<cta-buttons class="mt-8 lg:col-start-1 lg:mt-10"></cta-buttons>
					</div>
				</div>
			</div>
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
		'about-page': AboutPage;
	}
}