// Poster focus points: x/y percentages used for object-position and push-in origin.
// zoom = base scale applied on top of "cover" so faces sit in the upper third.
export type PosterId = 'ramayana' | 'dangal' | 'eetha' | 'maatrubhumi' | 'vrushakarma';

export const POSTERS: Record<PosterId, {file: string; x: number; y: number; zoom: number}> = {
	ramayana: {file: 'posters/ramayana.jpg', x: 50, y: 20, zoom: 1},
	dangal: {file: 'posters/dangal.jpg', x: 50, y: 20, zoom: 1},
	eetha: {file: 'posters/eetha.jpg', x: 50, y: 20, zoom: 1},
	maatrubhumi: {file: 'posters/maatrubhumi.jpg', x: 50, y: 20, zoom: 1},
	vrushakarma: {file: 'posters/vrushakarma.jpg', x: 50, y: 20, zoom: 1},
};

export type Beat = {
	from: number; // frame the text group appears (relative to scene)
	label: string;
	labelSize: number;
	headline: string;
	headlineSize: number;
	metric: string;
};

export type Shot = {from: number; poster: PosterId; wipe?: boolean};

export type Scene = {
	start: number;
	end: number; // exclusive
	shots: Shot[]; // relative frames
	beats: Beat[];
	light: 'left' | 'right' | 'top' | 'gold';
};

export const SCENES: Scene[] = [
	{
		start: 0,
		end: 270,
		shots: [{from: 0, poster: 'ramayana'}],
		beats: [{from: 4, label: 'RAMAYANA', labelSize: 118, headline: '₹1,930 Cr', headlineSize: 236, metric: 'Worldwide gross estimate · 12 Dec'}],
		light: 'left',
	},
	{
		start: 270,
		end: 540,
		shots: [
			{from: 0, poster: 'dangal'},
			{from: 168, poster: 'ramayana', wipe: true},
		],
		beats: [{from: 4, label: 'DANGAL', labelSize: 128, headline: 'The benchmark', headlineSize: 132, metric: 'Lifetime totals vary by tracker'}],
		light: 'right',
	},
	{
		start: 540,
		end: 776,
		shots: [{from: 0, poster: 'eetha'}],
		beats: [{from: 4, label: 'EETHA', labelSize: 128, headline: '₹4.83 Cr', headlineSize: 236, metric: 'India advance gross · 12 Dec, 8 AM IST'}],
		light: 'left',
	},
	{
		start: 776,
		end: 930,
		shots: [{from: 0, poster: 'maatrubhumi'}],
		beats: [{from: 4, label: 'MAATRUBHUMI', labelSize: 112, headline: '₹0.90 Cr', headlineSize: 236, metric: 'India net · 11 Dec, Day 8'}],
		light: 'right',
	},
	{
		start: 930,
		end: 1200,
		shots: [{from: 0, poster: 'vrushakarma'}],
		beats: [{from: 4, label: 'VRUSHAKARMA', labelSize: 112, headline: '₹41.75 Cr', headlineSize: 220, metric: 'Cumulative India net · 8 days'}],
		light: 'top',
	},
	{
		start: 1200,
		end: 1590,
		shots: [{from: 0, poster: 'ramayana'}],
		beats: [
			{from: 4, label: 'RAMAYANA', labelSize: 118, headline: 'Film of the Year', headlineSize: 132, metric: 'Bollywood Hungama India Entertainment Awards · 2 Dec'},
			{from: 192, label: 'CAN IT CATCH', labelSize: 108, headline: 'Dangal?', headlineSize: 220, metric: 'Tell us in the comments'},
		],
		light: 'gold',
	},
];
