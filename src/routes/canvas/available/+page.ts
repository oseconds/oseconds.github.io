import { availableVideos } from '$lib/canvas/data/availableVideos';

export function load() {
	return {
		defaultVideoId: availableVideos[0]?.id,
		tabVideoIds: availableVideos.map((video) => video.id)
	};
}
