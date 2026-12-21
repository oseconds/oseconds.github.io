import { soldAlbums } from '$lib/canvas/data/soldAlbums';

export function load() {
	const soldVideos = soldAlbums.flatMap((album) => album.tracks);

	return {
		defaultVideoId: soldVideos[1]?.id ?? soldVideos[0]?.id,
		tabVideoIds: soldVideos.map((video) => video.id)
	};
}
