import { error } from '@sveltejs/kit';
import { demoVideos } from '$lib/canvas/data/demoVideos';

export function entries() {
	return [...new Set(demoVideos.map((video) => video.demoTrackSlug))]
		.map((trackSlug) => ({
			trackSlug
		}));
}

export function load({ params }) {
	const videos = demoVideos.filter(
		(video) => video.demoTrackSlug === params.trackSlug
	);

	if (videos.length === 0) {
		throw error(404, 'Demo not found');
	}

	const first = videos[0];
	const trackTitle = first?.demoTrackTitle ?? 'Demo';

	return {
		videos,
		exactVideoId: first?.id,
		meta: {
			title: `${trackTitle} — Canvas Preview`,
			description: first?.artist
				? `Spotify Canvas demo candidates for ${trackTitle} by ${first.artist}.`
				: `Spotify Canvas demo candidates for ${trackTitle}.`,
			image: first?.poster ?? '/media/posters/crumble_01.jpg'
		}
	};
}
