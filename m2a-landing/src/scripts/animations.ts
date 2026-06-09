import { gsap } from 'gsap';

const DEFAULT_TEXT = 'M2A Group';
const DEFAULT_COLOR = '#FFFFFF';

let currentText: string = DEFAULT_TEXT;
const activeLogos = new Set<HTMLElement>();

/**
 * Format company name with proper line breaks
 */
function formatCompanyName(name: string): string {
	const formattedName = name
		.trim()
		.replace('M2A Facility Management', 'M2A Facility\nManagement')
		.replace('ADP Facilities Ltd', 'ADP Facilities\nLtd');
	return formattedName;
}

/**
 * Split text into character spans
 */
function splitTextIntoSpans(container: HTMLElement, text: string): void {
	const chars = text.split('');
	container.innerHTML = chars
		.map(
			(char, i) => {
				if (char === '\n') {
					return '<br class="line-break" />';
				}
				if (char === ' ') {
					return `<span class="split-char space" data-char-index="${i}">&nbsp;</span>`;
				}
				return `<span class="split-char" data-char-index="${i}">${char}</span>`;
			}
		)
		.join('');
}

/**
 * Glitch Cyberpunk animation - text glitches into existence
 */
function animateTextTransition(
	container: HTMLElement,
	newText: string,
	newColor: string,
	onComplete?: () => void
): void {
	const currentSpans = container.querySelectorAll('.split-char');

	if (newText === currentText) {
		return;
	}

	currentText = newText;

	// Kill existing animations
	currentSpans.forEach((span) => {
		gsap.killTweensOf(span);
	});

	// Animate out - glitch away
	gsap.to(currentSpans, {
		opacity: 0,
		x: () => gsap.utils.random(-20, 20),
		skewX: () => gsap.utils.random(-30, 30),
		scaleY: 0.1,
		duration: 0.2,
		stagger: 0.01,
		ease: 'power1.in',
		onComplete: () => {
		// Update text
		splitTextIntoSpans(container, newText);
		const newSpans = Array.from(container.querySelectorAll('.split-char'));

		// Set initial glitched state
		gsap.set(newSpans, {
			opacity: 0,
			y: 50,
			x: () => gsap.utils.random(-50, 50),
			skewX: () => gsap.utils.random(-40, 40),
			scaleX: () => gsap.utils.random(0.5, 1.5),
			scaleY: () => gsap.utils.random(0.1, 0.5),
			color: newColor,
		});

		// Glitch cascade
		newSpans.forEach((span, index) => {
			const tl = gsap.timeline({
				delay: index * 0.03, // Rapid glitch cascade
			});

			// Random glitch parameters for this character
			const glitchCount = Math.floor(gsap.utils.random(3, 6));

			for (let i = 0; i < glitchCount; i++) {
				// RGB split glitch
				tl.to(
					span,
					{
						opacity: gsap.utils.random(0.3, 0.8),
						textShadow: `
							${gsap.utils.random(-5, 5)}px ${gsap.utils.random(-2, 2)}px rgba(255, 0, 0, 0.8),
							${gsap.utils.random(-5, 5)}px ${gsap.utils.random(-2, 2)}px rgba(0, 255, 0, 0.8),
							${gsap.utils.random(-5, 5)}px ${gsap.utils.random(-2, 2)}px rgba(0, 0, 255, 0.8)
						`,
						x: gsap.utils.random(-10, 10),
						skewX: gsap.utils.random(-20, 20),
						duration: 0.05,
					},
					i * 0.05
				);

				// Brief clear moments
				if (i % 2 === 0) {
					tl.to(
						span,
						{
							opacity: gsap.utils.random(0.1, 0.4),
							textShadow: 'none',
							duration: 0.02,
						},
						'+=0.01'
					);
				}
			}

			// Final snap to focus
			tl.to(span, {
				opacity: 0,
				duration: 0.03,
			});

			// Clean reveal
			tl.to(span, {
				opacity: 1,
				y: 0,
				x: 0,
				skewX: 0,
				scaleX: 1,
				scaleY: 1,
				textShadow: 'none',
				duration: 0.15,
				ease: 'power4.out',
			});

			// Post-glitch micro adjustments
			tl.to(span, {
				textShadow: `0 0 10px ${newColor}`,
				duration: 0.1,
			});

			tl.to(span, {
				textShadow: 'none',
				duration: 0.15,
				ease: 'power1.out',
			});
		});

		// Complete callback
		if (onComplete) {
			gsap.delayedCall(newSpans.length * 0.03 + 1.0, onComplete);
		}
		},
	});
}

/**
 * Logo scale animation on hover with text change
 */
export function animateLogoHover(
	element: HTMLElement,
	companyName: string,
	companyColor: string,
	mainTextElement: HTMLElement
): void {
	const handleMouseEnter = () => {
		gsap.killTweensOf(element);
		gsap.to(element, {
			scale: 1.5,
			duration: 0.5,
			ease: 'elastic.out(1, 0.5)',
		});

		const formattedName = formatCompanyName(companyName);
		animateTextTransition(mainTextElement, formattedName, companyColor);
	};

	const handleMouseLeave = () => {
		gsap.killTweensOf(element);
		gsap.to(element, {
			scale: 1,
			duration: 0.3,
			ease: 'power2.in',
		});

		animateTextTransition(mainTextElement, DEFAULT_TEXT, DEFAULT_COLOR);
	};

	element.removeEventListener('mouseenter', handleMouseEnter);
	element.removeEventListener('mouseleave', handleMouseLeave);

	element.addEventListener('mouseenter', handleMouseEnter);
	element.addEventListener('mouseleave', handleMouseLeave);

	activeLogos.add(element);
}

/**
 * Initialize all logo animations
 */
export function initLogoAnimations(): void {
	const logoItems = document.querySelectorAll('[data-logo-item]');
	const mainTextElement = document.querySelector('[data-split-text]');

	if (!mainTextElement) {
		console.warn('Main text element not found');
		return;
	}

	splitTextIntoSpans(mainTextElement as HTMLElement, DEFAULT_TEXT);

	logoItems.forEach((item) => {
		const companyName = item.getAttribute('data-company-name');
		const companyColor = item.getAttribute('data-company-color') || DEFAULT_COLOR;

		if (companyName) {
			animateLogoHover(
				item as HTMLElement,
				companyName,
				companyColor,
				mainTextElement as HTMLElement
			);
		}
	});
}

/**
 * Initialize all animations
 */
export function initAnimations(): void {
	initLogoAnimations();
}
