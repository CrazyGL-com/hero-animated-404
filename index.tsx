import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, type HeroComponentProps } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';

const W: Record<string, string> = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };

function Animated404Hero(props: HeroComponentProps & Record<string, any>) {
	const { rootRef,
		errorCode = '404', heading = 'Page not found', subheading = '', ctaLabel = 'Take me home', ctaHref = '/',
		irisColor = '#5b8def', pupilColor = '#0a0c14', scleraColor = '#ffffff', eyeSensitivity = 0.35,
		codeColor = '#ffffff', textColor = '#dadce0',
		headingFontFamily = 'Inter', headingFontWeight = '800',
		transparentBackground = false, bgColor = '#0a0c14', accentColor = '#5b8def',
	} = props;
	const weight = W[String(headingFontWeight)] ?? '800';
	useHeroReady(props);
	const { pointer, size: dims } = props;

	React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit') return; try { loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] }); } catch { /* */ } }, [headingFontFamily]);

	const irisRef = React.useRef<HTMLDivElement | null>(null);
	const pupilRef = React.useRef<HTMLDivElement | null>(null);

	const code = String(errorCode || '404');
	let charsLeft = code, charsRight = '';
	const firstZero = code.indexOf('0');
	if (firstZero >= 0) {
		charsLeft = code.slice(0, firstZero);
		charsRight = code.slice(firstZero + 1);
	} else {
		const half = Math.floor(code.length / 2);
		charsLeft = code.slice(0, half);
		charsRight = code.slice(half + 1);
	}

	// Pointer is the only driver. Previously a rAF tick orbited the
	// eyeball on its own once the cursor sat still for >0.4s — the
	// eye kept looking around even when nothing was happening.
	React.useEffect(() => {
		const nx = ((pointer?.x ?? 0.5) - 0.5) * 2;
		const ny = ((pointer?.y ?? 0.5) - 0.5) * 2;
		const max = 0.45;
		const dx = nx * max * eyeSensitivity;
		const dy = ny * max * eyeSensitivity;
		if (irisRef.current) irisRef.current.style.transform = `translate(${dx * 100}%, ${dy * 100}%)`;
		if (pupilRef.current) pupilRef.current.style.transform = `translate(${dx * 130}%, ${dy * 130}%)`;
	}, [pointer?.x, pointer?.y, eyeSensitivity]);

	const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
	const h = dims.height || 720;
	const codeSize = Math.max(120, Math.min(420, Math.floor(h * 0.55)));

	return (
		<>
			<crazygl-stage style={{ background: transparentBackground ? 'transparent' : bgColor }}>
				<div className="crazygl-404-bg" style={{ background: `radial-gradient(circle at 50% 40%, ${accentColor}33 0%, transparent 60%)` }} />
			</crazygl-stage>
			<crazygl-content>
				<div className="crazygl-404-wrap" style={{ fontFamily: ff }}>
					<div className="crazygl-404-code" style={{ fontFamily: ff, fontWeight: weight, color: codeColor, fontSize: `${codeSize}px` }}>
						<span>{charsLeft}</span>
						<span className="crazygl-404-zero" style={{ width: `${codeSize * 0.62}px`, height: `${codeSize * 0.62}px` }}>
							<div className="crazygl-404-sclera" style={{ background: scleraColor }} />
							<div ref={irisRef} className="crazygl-404-iris-wrap">
								<div className="crazygl-404-iris" style={{ background: `radial-gradient(circle at 35% 35%, ${irisColor}, color-mix(in srgb, ${irisColor} 40%, #000 60%))` }} />
							</div>
							<div ref={pupilRef} className="crazygl-404-pupil-wrap">
								<div className="crazygl-404-pupil" style={{ background: pupilColor }} />
								<div className="crazygl-404-shine" />
							</div>
						</span>
						<span>{charsRight}</span>
					</div>
					<crazygl-heading class="crazygl-404-h" role="heading" aria-level={1} style={{ fontFamily: ff, fontWeight: weight, color: codeColor }}>{heading}</crazygl-heading>
					{String(subheading).trim() ? <crazygl-subheading class="crazygl-404-sub" style={{ color: textColor }}>{subheading}</crazygl-subheading> : null}
					{String(ctaLabel).trim() ? (
						<a className="crazygl-404-cta" href={ctaHref || '#'} style={{ background: accentColor }}>
							{ctaLabel}
						</a>
					) : null}
				</div>
			</crazygl-content>
		</>
	);
}

export default function Animated404(props: any) { return <CrazyGLWrapper hero={Animated404Hero} metadata={metadata as any} {...props} />; }
export { metadata };
