import { error } from '@sveltejs/kit';
import { soldAlbums } from '$lib/canvas/data/soldAlbums';

export function entries() {
	const slugs = new Set<string>();

	for (const album of soldAlbums) {
		slugs.add(album.slug);
		for (const track of album.tracks) {
			slugs.add(track.slug);
		}
	}

	return [...slugs].map((slug) => ({ slug }));
}

export function load({ params }) {
	for (const album of soldAlbums) {
		const track = album.tracks.find((item) => item.slug === params.slug);
		if (track) {
			return {
				album,
				video: track,
				exactVideoId: track.id
			};
		}
	}

	const album = soldAlbums.find((item) => item.slug === params.slug);
	if (album && album.tracks[0]) {
		return {
			album,
			video: album.tracks[0],
			exactVideoId: album.tracks[0].id
		};
	}

	throw error(404, 'Sold canvas not found');
}
