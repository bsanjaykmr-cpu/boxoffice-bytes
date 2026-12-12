import React from 'react';
import {
	AbsoluteFill,
	Audio,
	Img,
	Sequence,
	continueRender,
	delayRender,
	interpolate,
	random,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
	Easing,
} from 'remotion';
import {Beat, POSTERS, SCENES, Scene, Shot} from './config';

const YELLOW = '#FFC414';
const DARK = '#2B1500';

// ---------- fonts ----------
const fontHandle = delayRender('fonts');
const faces = [
	new FontFace('Baloo', `url(${staticFile('Baloo2.ttf')})`, {weight: '800'}),
	new FontFace('NunitoBlack', `url(${staticFile('Nunito.ttf')})`, {weight: '900'}),
];
Promise.all(faces.map((f) => f.load()))
	.then((loaded) => {
		loaded.forEach((f) => document.fonts.add(f));
		continueRender(fontHandle);
	})
	.catch((e) => {
		console.error(e);
		continueRender(fontHandle);
	});

// ---------- outlined SVG type ----------
const OutlinedText: React.FC<{text: string; size: number; outer?: number; inner?: number}> = ({text, size, outer, inner}) => {
	const o = outer ?? Math.round(size * 0.2);
	const i = inner ?? Math.round(size * 0.09);
	const h = Math.round(size * 1.35);
	const common = {
		x: 540,
		y: Math.round(h * 0.72),
		textAnchor: 'middle' as const,
		fontFamily: 'Baloo',
		fontWeight: 800,
		fontSize: size,
		strokeLinejoin: 'round' as const,
		strokeLinecap: 'round' as const,
		letterSpacing: size > 160 ? -2 : 1,
	};
	return (
		<svg width={1080} height={h} viewBox={`0 0 1080 ${h}`} style={{overflow: 'visible', display: 'block'}}>
			<defs>
				<filter id="amberGlow" x="-20%" y="-40%" width="140%" height="180%">
					<feGaussianBlur stdDeviation={size * 0.09} result="b" />
					<feColorMatrix in="b" type="matrix" values="1 0 0 0 0.25  0 0.7 0 0 0.12  0 0 0.1 0 0  0 0 0 0.85 0" />
				</filter>
				<filter id="drop" x="-20%" y="-40%" width="140%" height="180%">
					<feDropShadow dx="0" dy={size * 0.05} stdDeviation={size * 0.04} floodColor="#000" floodOpacity="0.75" />
				</filter>
			</defs>
			{/* restrained amber glow */}
			<text {...common} fill={YELLOW} stroke={YELLOW} strokeWidth={o} filter="url(#amberGlow)">
				{text}
			</text>
			{/* thick warm-yellow outer edge */}
			<text {...common} fill={YELLOW} stroke={YELLOW} strokeWidth={o} filter="url(#drop)">
				{text}
			</text>
			{/* dark inner stroke */}
			<text {...common} fill={DARK} stroke={DARK} strokeWidth={i}>
				{text}
			</text>
			{/* white face */}
			<text {...common} fill="#FFFFFF">
				{text}
			</text>
		</svg>
	);
};

const pop = (frame: number, fps: number) => {
	if (frame < 0) return {scale: 0, opacity: 0};
	const s = spring({frame, fps, config: {damping: 9, stiffness: 210, mass: 0.55}});
	return {
		scale: interpolate(s, [0, 1], [0.35, 1]),
		opacity: interpolate(frame, [0, 3], [0, 1], {extrapolateRight: 'clamp'}),
	};
};

const NUMBER_OFFSET = 6; // frames after the title (brief: 4–8)

const BeatText: React.FC<{beat: Beat; local: number; nextFrom: number | null}> = ({beat, local, nextFrom}) => {
	const {fps} = useVideoConfig();
	if (local < beat.from || (nextFrom !== null && local >= nextFrom)) return null;
	const t = local - beat.from;
	const a = pop(t, fps);
	const b = pop(t - NUMBER_OFFSET, fps);
	const m = interpolate(t, [NUMBER_OFFSET + 6, NUMBER_OFFSET + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	// gentle float of the type block
	const drift = Math.sin(t / 22) * 4;
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', top: 880 + drift, left: 0, width: 1080, transform: `skewX(-6deg) scale(${a.scale})`, transformOrigin: '540px 80px', opacity: a.opacity}}>
				<OutlinedText text={beat.label} size={beat.labelSize} />
			</div>
			<div
				style={{
					position: 'absolute',
					top: 880 + beat.labelSize * 1.12 + drift,
					left: 0,
					width: 1080,
					transform: `skewX(-6deg) scale(${b.scale})`,
					transformOrigin: `540px ${beat.headlineSize * 0.6}px`,
					opacity: b.opacity,
				}}
			>
				<OutlinedText text={beat.headline} size={beat.headlineSize} />
			</div>
			<div
				style={{
					position: 'absolute',
					top: 880 + beat.labelSize * 1.12 + beat.headlineSize * 1.3 + 18,
					left: 0,
					width: 1080,
					display: 'flex',
					justifyContent: 'center',
					opacity: m,
					transform: `translateY(${(1 - m) * 18}px)`,
				}}
			>
				<div
					style={{
						fontFamily: 'NunitoBlack',
						fontWeight: 900,
						fontSize: beat.metric.length > 40 ? 36 : 42,
						color: '#fff',
						background: 'rgba(10,6,0,0.72)',
						border: `3px solid ${YELLOW}`,
						borderRadius: 999,
						padding: '12px 34px',
						maxWidth: 940,
						textAlign: 'center',
						letterSpacing: 0.5,
						boxShadow: '0 6px 24px rgba(0,0,0,0.45)',
					}}
				>
					{beat.metric}
				</div>
			</div>
		</AbsoluteFill>
	);
};

const PosterLayer: React.FC<{shot: Shot; local: number; length: number}> = ({shot, local, length}) => {
	const p = POSTERS[shot.poster];
	// short punch on the cut, then gentle push-in 104% -> 109%
	const punch = interpolate(local, [0, 7], [1.11, 1.04], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const push = interpolate(local, [7, length], [0, 0.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const scale = (punch + push) * p.zoom;
	const wipe = shot.wipe ? interpolate(local, [0, 8], [0, 100], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)}) : 100;
	return (
		<AbsoluteFill style={{clipPath: `inset(0 ${100 - wipe}% 0 0)`}}>
			<Img
				src={staticFile(p.file)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					objectPosition: `${p.x}% ${p.y}%`,
					transform: `scale(${scale})`,
					transformOrigin: `${p.x}% ${Math.max(18, p.y)}%`,
				}}
			/>
			{shot.wipe && wipe < 100 ? (
				<div style={{position: 'absolute', top: 0, bottom: 0, left: `${wipe}%`, width: 14, marginLeft: -7, background: YELLOW, boxShadow: `0 0 40px 12px ${YELLOW}`}} />
			) : null}
		</AbsoluteFill>
	);
};

const Light: React.FC<{kind: Scene['light']; local: number; length: number}> = ({kind, local, length}) => {
	const sweep = interpolate(local, [0, length], [0, 1]);
	const flicker = 0.85 + Math.sin(local / 9) * 0.08;
	const pos = kind === 'left' ? `${-10 + sweep * 20}% 30%` : kind === 'right' ? `${110 - sweep * 20}% 30%` : kind === 'top' ? `50% ${-10 + sweep * 10}%` : `50% 35%`;
	const color = kind === 'gold' ? 'rgba(255,190,60,0.38)' : 'rgba(255,170,50,0.30)';
	return (
		<AbsoluteFill style={{mixBlendMode: 'screen', opacity: flicker, background: `radial-gradient(ellipse 70% 45% at ${pos}, ${color}, rgba(0,0,0,0) 70%)`}} />
	);
};

const Particles: React.FC<{local: number; seed: string; gold?: boolean}> = ({local, seed, gold}) => {
	const n = gold ? 60 : 34;
	return (
		<AbsoluteFill style={{mixBlendMode: 'screen'}}>
			{new Array(n).fill(0).map((_, i) => {
				const x = random(`${seed}x${i}`) * 1080;
				const y0 = random(`${seed}y${i}`) * 1920;
				const sp = 0.6 + random(`${seed}s${i}`) * 1.8;
				const r = 2 + random(`${seed}r${i}`) * (gold ? 6 : 4);
				const y = ((y0 - local * sp) % 1920 + 1920) % 1920;
				const tw = 0.35 + 0.35 * Math.sin(local / (6 + (i % 7)) + i);
				return <div key={i} style={{position: 'absolute', left: x + Math.sin(local / 30 + i) * 12, top: y, width: r, height: r, borderRadius: '50%', background: '#FFD873', opacity: tw, boxShadow: `0 0 ${r * 3}px ${r}px rgba(255,190,70,0.6)`}} />;
			})}
		</AbsoluteFill>
	);
};

const Flash: React.FC<{local: number}> = ({local}) => {
	const o = interpolate(local, [0, 2, 7], [0.55, 0.3, 0], {extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #fff3c4, #ffb21a)', opacity: o, mixBlendMode: 'screen'}} />;
};

const SceneView: React.FC<{scene: Scene; index: number}> = ({scene, index}) => {
	const frame = useCurrentFrame(); // local to Sequence
	const length = scene.end - scene.start;
	const shotIdx = scene.shots.reduce((acc, s, i) => (frame >= s.from ? i : acc), 0);
	const shot = scene.shots[shotIdx];
	const prev = shotIdx > 0 ? scene.shots[shotIdx - 1] : null;
	const shotEnd = scene.shots[shotIdx + 1]?.from ?? length;
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			{prev && shot.wipe ? <PosterLayer shot={prev} local={frame - prev.from} length={shot.from - prev.from + 8} /> : null}
			<PosterLayer shot={shot} local={frame - shot.from} length={shotEnd - shot.from} />
			<Light kind={scene.light} local={frame} length={length} />
			<Particles local={frame} seed={`p${index}`} gold={scene.light === 'gold'} />
			{/* legibility: darken the lower half under the type, keep the face clean */}
			<AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.78) 80%, rgba(0,0,0,0.85) 100%)'}} />
			{scene.beats.map((b, i) => (
				<BeatText key={i} beat={b} local={frame} nextFrom={scene.beats[i + 1]?.from ?? null} />
			))}
			<Flash local={frame} />
			{scene.beats.slice(1).map((b, i) => (frame >= b.from ? <Flash key={i} local={frame - b.from} /> : null))}
		</AbsoluteFill>
	);
};

const Brand: React.FC = () => (
	<div style={{position: 'absolute', top: 128, left: 0, width: 1080, display: 'flex', justifyContent: 'center'}}>
		<div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(0,0,0,0.55)', padding: '10px 26px', borderRadius: 999, border: `2px solid ${YELLOW}`}}>
			<span style={{fontFamily: 'Baloo', fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: 1}}>BOX OFFICE <span style={{color: YELLOW}}>BYTES</span></span>
			<span style={{fontFamily: 'NunitoBlack', fontWeight: 900, fontSize: 28, color: '#111', background: YELLOW, borderRadius: 999, padding: '4px 14px'}}>13 DEC 2026</span>
		</div>
	</div>
);


// ---------- audio: narration on top, original beat bed ducked underneath ----------
// start (s) of each narration clip; durations are read from the files by Remotion.
export const NARRATION = [
	{file: 'narration/seg1.mp3', start: 0.16, speech: 8.75},
	{file: 'narration/seg2.mp3', start: 9.16, speech: 8.0},
	{file: 'narration/seg3.mp3', start: 18.16, speech: 12.1},
	{file: 'narration/seg4.mp3', start: 31.16, speech: 6.6},
	{file: 'narration/seg5.mp3', start: 40.16, speech: 9.4},
];
const bedVolume = (f: number) => {
	const t = f / 30;
	const talking = NARRATION.some((n) => t >= n.start - 0.25 && t <= n.start + n.speech + 0.2);
	return talking ? 0.13 : 0.32;
};
const Soundtrack: React.FC = () => (
	<>
		<Audio src={staticFile('bed.m4a')} volume={bedVolume} />
		{NARRATION.map((n) => (
			<Sequence key={n.file} from={Math.round(n.start * 30)}>
				<Audio src={staticFile(n.file)} volume={1} />
			</Sequence>
		))}
	</>
);

export const Recap: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: '#000'}}>
		{SCENES.map((s, i) => (
			<Sequence key={i} from={s.start} durationInFrames={s.end - s.start}>
				<SceneView scene={s} index={i} />
			</Sequence>
		))}
		<Brand />
		<Soundtrack />
	</AbsoluteFill>
);

// 9:16 cover from the real Ramayana poster
export const Cover: React.FC = () => (
	<AbsoluteFill style={{backgroundColor: '#000'}}>
		<PosterLayer shot={{from: 0, poster: 'ramayana'}} local={7} length={100} />
		<Light kind="gold" local={40} length={100} />
		<Particles local={40} seed="cover" gold />
		<AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.8) 80%, rgba(0,0,0,0.88) 100%)'}} />
		<BeatText beat={{from: 0, label: 'RAMAYANA', labelSize: 118, headline: '₹1,930 Cr', headlineSize: 236, metric: 'Worldwide gross estimate · 12 Dec'}} local={60} nextFrom={null} />
		<div style={{position: 'absolute', top: 1500, left: 0, width: 1080, display: 'flex', justifyContent: 'center', transform: 'skewX(-6deg)'}}>
			<OutlinedText text="Can it catch Dangal?" size={84} />
		</div>
		<Brand />
	</AbsoluteFill>
);
