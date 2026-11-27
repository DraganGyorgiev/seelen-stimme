import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { localized, msg } from '@lit/localize'
import tailwindCss from '../../tailwind/tailwindCss.ts'
import imgMain from '../../assets/about_me_main.webp'

@localized()
@customElement('welcome-section')
export class WelcomeSection extends LitElement {
	override render() {
		return html`
			<section class="overflow-hidden rounded-3xl bg-white pt-10 pb-16 sm:pt-16 sm:pb-24 md:pt-8 2xl:pt-16">
				<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div class="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
						<div>
							<h1 class="text-3xl leading-tight font-bold text-pretty text-gray-900 sm:text-4xl lg:text-5xl">
								${msg(html`Herzlich willkommen,<br />schön, dass du hier bist.`)}
							</h1>
							<p class="mt-6 max-w-xl text-lg/8 text-gray-700 sm:text-xl/8">
								${msg(html`Mein Name ist <strong>Stefana Gyorgiev</strong> und ich begleite Menschen auf ihrem
								spirituellen Weg – mit medialer Wahrnehmung, Einfühlungsvermögen und viel Respekt für deine
								persönliche Situation.`)}
							</p>
							<p class="mt-4 max-w-xl text-base/7 text-gray-600 sm:text-lg/8">
								${msg(
									'Durch die vielen intensiven Jenseitskontakte, die ich bisher herstellen durfte, habe ich tiefe Einblicke in die Geistige Welt gewonnen. Heute schlage ich ein neues Kapitel auf: Ich möchte dieses wertvolle Wissen von Herzen weitergeben und dir in herausfordernden Lebensphasen eine helfende Hand reichen, damit du wieder in deine eigene Kraft findest.',
								)}
							</p>
							<p class="mt-4 max-w-xl text-base/7 text-gray-600 sm:text-lg/8">
								${msg(
									'Darüber hinaus biete ich verschiedene spirituelle Begleitungen an, die dich dabei unterstützen können, dich selbst besser zu verstehen, neue Perspektiven zu gewinnen und deinen eigenen Weg mit mehr Vertrauen zu gehen.',
								)}
							</p>
							<p class="mt-4 max-w-xl text-base/7 text-gray-600 sm:text-lg/8">
								${msg(
									'Jede Begegnung ist so individuell wie du selbst. Mir ist es eine Herzensangelegenheit, dir auf Augenhöhe zu begegnen und einen Raum zu schaffen, in dem du dich sicher, verstanden und vollkommen angenommen fühlst.',
								)}
							</p>
						</div>

						<img
							class="h-auto w-full rounded-3xl object-cover shadow-xl ring-1 ring-gray-900/10 xl:mx-auto xl:max-w-lg"
							src=${imgMain}
							alt=${msg('Stefana Gyorgiev – Spirituelle Begleiterin')}
							fetchpriority="high"
							decoding="async"
						/>

						<cta-buttons class="mt-8"></cta-buttons>
					</div>
				</div>
			</section>
		`
	}

	static override styles = tailwindCss
}

declare global {
	interface HTMLElementTagNameMap {
		'welcome-section': WelcomeSection;
	}
}