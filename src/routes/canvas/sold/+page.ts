import { soldAlbums } from '$lib/canvas/data/soldAlbums';

export function load() {
	const soldVideos = soldAlbums.flatMap((album) => album.tracks);
	const defaultVideo = soldVideos[1] ?? soldVideos[0];

	return {
		defaultVideoId: defaultVideo?.id,
		tabVideoIds: soldVideos.map((video) => video.id),
		meta: {
			title: 'Sold Canvas — 0seconds',
			description: 'Released Spotify Canvas works by 0seconds.',
			image: defaultVideo?.poster ?? '/media/posters/shake-it-hot.jpg'
		}
	};
}
