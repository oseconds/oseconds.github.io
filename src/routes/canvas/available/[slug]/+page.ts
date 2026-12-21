import { error } from '@sveltejs/kit';
import { availableVideos } from '$lib/canvas/data/availableVideos';

export function entries() {
	return availableVideos.map((video) => ({
		slug: video.slug
	}));
}

export function load({ params }) {
	const video = availableVideos.find(
		(item) => item.slug === params.slug
	);

	if (!video) {
		throw error(404, 'Canvas not found');
	}

	const summaryParts = [
		video.bpm ? `${video.bpm} BPM` : null,
		video.tags[0] ?? null
	].filter(Boolean);

	return {
		video,
		exactVideoId: video.id,
		meta: {
			title: `${video.title} — Canvas Preview`,
			description: summaryParts.length
				? `${summaryParts.join(' · ')} — Available Spotify Canvas by 0seconds.`
				: 'Available Spotify Canvas by 0seconds.',
			image: video.poster ?? '/media/posters/mono-vortex.jpg'
		}
	};
}
