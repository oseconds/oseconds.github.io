import { availableVideos } from '$lib/canvas/data/availableVideos';

export function load() {
	return {
		defaultVideoId: availableVideos[0]?.id,
		tabVideoIds: availableVideos.map((video) => video.id),
		meta: {
			title: 'Available Canvas — 0seconds',
			description: 'Available Spotify Canvas loops ready for release by 0seconds.',
			image: availableVideos[0]?.poster ?? '/media/posters/mono-vortex.jpg'
		}
	};
}
