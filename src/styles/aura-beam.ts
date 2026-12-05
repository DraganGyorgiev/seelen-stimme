import { css } from 'lit'

export const auraBeamCss = css`
	.aura-beam,
	.aura-beam-hover {
		pointer-events: none;
		position: absolute;
		inset: 0;
		z-index: 10;
		overflow: hidden;
		border-radius: inherit;
		padding: 2px;
		container-type: size;
		-webkit-mask:
			linear-gradient(#fff 0 0) content-box,
			linear-gradient(#fff 0 0);
		-webkit-mask-composite: xor;
		mask:
			linear-gradient(#fff 0 0) content-box,
			linear-gradient(#fff 0 0);
		mask-composite: exclude;
	}
	
	.aura-beam-hover {
		opacity: 0;
		transition: opacity 350ms ease;
	}
	
	.group:hover .aura-beam-hover,
	.group:focus-visible .aura-beam-hover {
		opacity: 1;
	}
	
	.aura-beam::before,
	.aura-beam-hover::before {
		--aura-auto-duration: 4.5s;
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 180cqmax;
		height: 180cqmax;
		translate: -50% -50%;
		background: conic-gradient(
			from 0deg,
			transparent 0deg 235deg,
			rgba(245, 158, 11, 0.45) 275deg,
			rgba(20, 184, 166, 0.85) 330deg,
			#0d9488 354deg,
			transparent 360deg
		);
		animation: aura-beam-spin var(--aura-duration, var(--aura-auto-duration)) linear infinite;
	}
	
	@container (min-width: 360px) {
		.aura-beam::before,
		.aura-beam-hover::before {
			--aura-auto-duration: 6.5s;
		}
	}
	
	@container (min-width: 700px) {
		.aura-beam::before,
		.aura-beam-hover::before {
			--aura-auto-duration: 8.5s;
		}
	}
	
	@container (min-width: 1000px) {
		.aura-beam::before,
		.aura-beam-hover::before {
			--aura-auto-duration: 11s;
		}
	}
	
	@keyframes aura-beam-spin {
		to {
			rotate: 1turn;
		}
	}
	
	@media (prefers-reduced-motion: reduce) {
		.aura-beam::before,
		.aura-beam-hover::before {
			animation: none;
		}
	}
`