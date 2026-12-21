import { demoVideos } from '$lib/canvas/data/demoVideos';

export function load() {
	return {
		defaultVideoId: demoVideos[0]?.id,
		tabVideoIds: demoVideos.map((video) => video.id),
		meta: {
			title: 'Demo Canvas — 0seconds',
			description: 'Work-in-progress Spotify Canvas previews by 0seconds.',
			image: demoVideos[0]?.poster ?? '/media/posters/crumble_01.jpg'
		}
	};
}
