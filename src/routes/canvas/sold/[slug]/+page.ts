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
			const artist = track.artist ?? album.artist;
			return {
				album,
				video: track,
				exactVideoId: track.id,
				meta: {
					title: `${track.title} — ${artist}`,
					description: `Released Spotify Canvas for ${track.title} by ${artist}.`,
					image: track.poster ?? '/media/posters/shake-it-hot.jpg'
				}
			};
		}
	}

	const album = soldAlbums.find((item) => item.slug === params.slug);
	if (album && album.tracks[0]) {
		const track = album.tracks[0];
		const artist = track.artist ?? album.artist;
		return {
			album,
			video: track,
			exactVideoId: track.id,
			meta: {
				title: `${track.title} — ${artist}`,
				description: `Released Spotify Canvas for ${track.title} by ${artist}.`,
				image: track.poster ?? '/media/posters/shake-it-hot.jpg'
			}
		};
	}

	throw error(404, 'Sold canvas not found');
}
