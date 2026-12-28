import type { VideoSource } from '$lib/canvas/data/types';

export type PreviewMode = 'expanded' | 'compact' | 'hidden';

export interface CanvasState {
	selectedVideo: string | null;

	title: string;
	artist: string;
	titleCustomized: boolean;
	artistCustomized: boolean;
	spotifyUrl: string;

	audio: File | null;
	audioUrl: string | null;
	audioName: string;

	bpm: number;
	playbackRate: number;

	currentTime: number;
	duration: number;

	previewMode: PreviewMode;

	safeZone: boolean;
	isPlaying: boolean;
	videoMuted: boolean;
	audioBlocked: boolean;
	volume: number;

	selectedMood: string;
	targetBpm: string;
}

export const canvas = $state<CanvasState>({
	selectedVideo: 'Shake-It-Hot_2',

	title: 'Shake It Hot',
	artist: 'Loxxey',
	titleCustomized: false,
	artistCustomized: false,
	spotifyUrl: 'https://open.spotify.com/track/0FegU3srBP2gi8SAsN9f6z',

	audio: null,
	audioUrl: null,
	audioName: '',

	bpm: 140,
	playbackRate: 1,

	currentTime: 0,
	duration: 0,

	previewMode: 'compact',

	safeZone: false,
	isPlaying: false,
	videoMuted: false,
	audioBlocked: false,
	volume: 1,

	selectedMood: 'all',
	targetBpm: '',
});

export function selectCanvasVideo(video: VideoSource) {
	canvas.selectedVideo = video.id;

	if (!canvas.titleCustomized) {
		canvas.title = video.title;
	}

	if (!canvas.artistCustomized) {
		canvas.artist = video.artist ?? '';
	}

	canvas.spotifyUrl = video.spotifyUrl ?? '';
	canvas.bpm = video.bpm ?? 0;
}

export function toggleCanvasMute() {
	if (canvas.videoMuted) {
		if (canvas.volume === 0) canvas.volume = 0.8;
		canvas.videoMuted = false;
		canvas.audioBlocked = false;
	} else {
		canvas.videoMuted = true;
		canvas.audioBlocked = false;
	}
}