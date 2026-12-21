import type { VideoSource } from './types';

export const availableVideos: VideoSource[] = [
	{
		id: 'night-alley',
		slug: 'night-alley',
		title: 'Night Alley',
		poster: '/media/posters/night-alley.webp',
		video: '/media/available/night-alley.mp4',
		bpm: 139,
		recommendedBars: 4,
		tags: ['melodic', 'energetic', 'dub', 'atmosphere'],
		analysis: {
			beatConfidence: 3.4761,
			beats: [0.4644, 0.9172, 1.3584, 1.7879, 2.2175, 2.6471, 3.0883, 3.5178, 3.9358, 4.3654, 4.7949, 5.2245, 5.6541, 6.0836],
			beatIntervals: [0.4528, 0.4412, 0.4296, 0.4296, 0.4296, 0.4412, 0.4296, 0.418, 0.4296, 0.4296, 0.4296, 0.4296, 0.4296]
		}
	},
	{
		id: 'sideways-alley',
		slug: 'sideways-alley',
		title: 'Sideways Alley',
		poster: '/media/posters/sideways-alley.webp',
		video: '/media/available/sideways-alley.mp4',
		bpm: 99,
		recommendedBars: 3,
		tags: ['film', 'dark', 'halftime', 'dub'],
		analysis: {
			beatConfidence: 4.4,
			beats: [0.6153, 1.2539, 1.8576, 2.4613, 3.065, 3.6688, 4.2725, 4.8762, 5.4799, 6.1068],
			beatIntervals: [0.6385, 0.6037, 0.6037, 0.6037, 0.6037, 0.6037, 0.6037, 0.6037, 0.6269]
		}
	},
	{
		id: 'concrete-shaft',
		slug: 'concrete-shaft',
		title: 'Concrete Shaft',
		poster: '/media/posters/concrete-shaft.webp',
		video: '/media/available/concrete-shaft.mp4',
		bpm: 148,
		recommendedBars: 4,
		tags: ['dark', 'space', 'industrial', 'architecture'],
		analysis: {
			beatConfidence: 3.35,
			beats: [0.4063, 0.8127, 1.219, 1.6486, 2.0666, 2.4845, 2.8793, 3.274, 3.6804, 4.0867, 4.4815, 4.8762, 5.2825, 5.6889, 6.1185, 6.5248],
			beatIntervals: [0.4063, 0.4063, 0.4296, 0.418, 0.418, 0.3947, 0.3947, 0.4063, 0.4063, 0.3947, 0.3947, 0.4063, 0.4063, 0.4296, 0.4063]
		}
	},
	{
		id: 'twisted-monolith',
		slug: 'twisted-monolith',
		title: 'Twisted Monolith',
		poster: '/media/posters/twisted-monolith.webp',
		video: '/media/available/twisted-monolith.mp4',
		bpm: 162,
		recommendedBars: 5,
		tags: ['deep', 'relaxing', 'ambient', 'techno', '3d'],
		analysis: {
			beatConfidence: 2.5377,
			beats: [0.4063, 0.8127, 1.1958, 1.579, 1.9621, 2.3336, 2.7051, 3.0766, 3.4482, 3.8313, 4.2028, 4.5859, 4.9575, 5.329, 5.7005, 6.0836, 6.4551, 6.8383, 7.2098, 7.5813],
			beatIntervals: [0.4063, 0.3831, 0.3831, 0.3831, 0.3715, 0.3715, 0.3715, 0.3715, 0.3831, 0.3715, 0.3831, 0.3715, 0.3715, 0.3715, 0.3831, 0.3715, 0.3831, 0.3715, 0.3715]
		}
	},
	{
		id: 'mono-construct',
		slug: 'mono-construct',
		title: 'Mono Construct',
		poster: '/media/posters/mono-construct.webp',
		video: '/media/available/mono-construct.mp4',
		bpm: 110,
		recommendedBars: 4,
		tags: ['dark', 'film', 'ambient', 'experimental', '3d'],
		analysis: {
			beatConfidence: 2.4594,
			beats: [0.5573, 1.1146, 1.6718, 2.2175, 2.8096, 3.3437, 3.8545, 4.3886, 4.8646, 5.3638, 5.805, 6.2926, 6.8267, 7.3375],
			beatIntervals: [0.5573, 0.5573, 0.5457, 0.5921, 0.5341, 0.5108, 0.5341, 0.476, 0.4992, 0.4412, 0.4876, 0.5341, 0.5108]
		}
	},
	{
		id: 'mono-spheres',
		slug: 'mono-spheres',
		title: 'Mono Spheres',
		poster: '/media/posters/mono-spheres.webp',
		video: '/media/available/mono-spheres.mp4',
		bpm: 172,
		recommendedBars: 6,
		tags: ['dark', 'film', 'experimental', '3d'],
		analysis: {
			beatConfidence: 3.6815,
			beats: [0.3483, 0.7082, 1.0565, 1.4164, 1.7763, 2.1246, 2.4845, 2.8328, 3.1811, 3.541, 3.8893, 4.2493, 4.5976, 4.9575, 5.3058, 5.6541, 6.0024, 6.3623, 6.7106, 7.0705, 7.4188, 7.7787],
			beatIntervals: [0.3599, 0.3483, 0.3599, 0.3599, 0.3483, 0.3599, 0.3483, 0.3483, 0.3599, 0.3483, 0.3599, 0.3483, 0.3599, 0.3483, 0.3483, 0.3483, 0.3599, 0.3483, 0.3599, 0.3483, 0.3599]
		}
	},
	{
		id: 'quad-objects',
		slug: 'quad-objects',
		title: 'Quad Objects',
		poster: '/media/posters/quad-objects.webp',
		video: '/media/available/quad-objects.mp4',
		bpm: 120,
		recommendedBars: 4,
		tags: ['space', 'dark', 'house', 'trance', '3d'],
		analysis: {
			beatConfidence: 3.0066,
			beats: [0.5108, 1.0449, 1.5441, 2.0434, 2.5542, 3.0418, 3.541, 4.0403, 4.5511, 5.0387, 5.538, 6.0372, 6.548, 7.0356, 7.5465],
			beatIntervals: [0.5341, 0.4992, 0.4992, 0.5108, 0.4876, 0.4992, 0.4992, 0.5108, 0.4876, 0.4992, 0.4992, 0.5108, 0.4876, 0.5108]
		}
	},
	{
		id: 'modular-grid',
		slug: 'modular-grid',
		title: 'Modular Grid',
		poster: '/media/posters/modular-grid.webp',
		video: '/media/available/modular-grid.mp4',
		bpm: 120,
		recommendedBars: 4,
		tags: ['space', 'dream', 'synthwave', 'chillwave', '3d'],
		analysis: {
			beatConfidence: 3.9251,
			beats: [0.5224, 1.0333, 1.5209, 2.0201, 2.5194, 3.0302, 3.5178, 4.0287, 4.5279, 5.0271, 5.5263, 6.0256, 6.5248, 7.024, 7.5233],
			beatIntervals: [0.5108, 0.4876, 0.4992, 0.4992, 0.5108, 0.4876, 0.5108, 0.4992, 0.4992, 0.4992, 0.4992, 0.4992, 0.4992, 0.4992]
		}
	},
	{
		id: 'radar-mirror',
		slug: 'radar-mirror',
		title: 'Radar Mirror',
		poster: '/media/posters/radar-mirror.webp',
		video: '/media/available/radar-mirror.mp4',
		bpm: 104,
		recommendedBars: 3,
		tags: ['dark', 'soundscape', 'experimental', 'abstract'],
		analysis: {
			beatConfidence: 3.0619,
			beats: [0.5921, 1.1842, 1.7647, 2.3452, 2.9373, 3.4946, 4.0751, 4.6556, 5.2361, 5.805, 6.3623, 6.9312, 7.5],
			beatIntervals: [0.5921, 0.5805, 0.5805, 0.5921, 0.5573, 0.5805, 0.5805, 0.5805, 0.5689, 0.5573, 0.5689, 0.5689]
		}
	},
	{
		id: 'dark-polyhedra',
		slug: 'dark-polyhedra',
		title: 'Dark Polyhedra',
		poster: '/media/posters/dark-polyhedra.webp',
		video: '/media/available/dark-polyhedra.mp4',
		bpm: 117,
		recommendedBars: 4,
		tags: ['meditative', 'relaxing', 'ambient', '3d'],
		analysis: {
			beatConfidence: 2.6668,
			beats: [0.4876, 0.9985, 1.5209, 2.0317, 2.5194, 2.9954, 3.483, 3.9938, 4.4698, 4.9575, 5.4683, 5.9791, 6.4784, 6.9544, 7.4304],
			beatIntervals: [0.5108, 0.5224, 0.5108, 0.4876, 0.476, 0.4876, 0.5108, 0.476, 0.4876, 0.5108, 0.5108, 0.4992, 0.476, 0.476]
		}
	},
	{
		id: 'mono-vortex',
		slug: 'mono-vortex',
		title: 'Mono Vortex',
		poster: '/media/posters/mono-vortex.webp',
		video: '/media/available/mono-vortex.mp4',
		bpm: 149,
		recommendedBars: 4,
		tags: ['space', 'energetic', 'dark', 'dubstep', 'minimal'],
		analysis: {
			beatConfidence: 2.9254,
			beats: [0.418, 0.8591, 1.3119, 1.7763, 2.1827, 2.5774, 2.9722, 3.3669, 3.7849, 4.168, 4.5743, 4.9807, 5.3754, 5.7818, 6.1649, 6.5712, 6.9776],
			beatIntervals: [0.4412, 0.4528, 0.4644, 0.4063, 0.3947, 0.3947, 0.3947, 0.418, 0.3831, 0.4063, 0.4063, 0.3947, 0.4063, 0.3831, 0.4063, 0.4063]
		}
	},
	{
		id: 'white-torus',
		slug: 'white-torus',
		title: 'White Torus',
		poster: '/media/posters/white-torus.webp',
		video: '/media/available/white-torus.mp4',
		bpm: 133,
		recommendedBars: 4,
		tags: ['energetic', 'space', 'breakbeat', 'house', '3d'],
		analysis: {
			beatConfidence: 3.4985,
			beats: [0.4412, 0.894, 1.4048, 1.8692, 2.322, 2.7864, 3.2856, 3.75, 4.2028, 4.6556, 5.0968, 5.538, 5.9907, 6.4319, 6.8731],
			beatIntervals: [0.4528, 0.5108, 0.4644, 0.4528, 0.4644, 0.4992, 0.4644, 0.4528, 0.4528, 0.4412, 0.4412, 0.4528, 0.4412, 0.4412]
		}
	},
	{
		id: 'anatomy-collage-01',
		slug: 'anatomy-collage-01',
		title: 'Anatomy Collage 01',
		poster: '/media/posters/anatomy-collage-01.webp',
		video: '/media/available/anatomy-collage-01.mp4',
		bpm: 121,
		recommendedBars: 4,
		tags: ['energetic', 'happy', 'italo-disco', 'nu-disco', 'collage'],
		analysis: {
			beatConfidence: 3.7446,
			beats: [0.5573, 1.0681, 1.5673, 2.055, 2.5658, 3.0534, 3.541, 4.0403, 4.5395, 5.0387, 5.538, 6.0256, 6.5248, 7.0124, 7.5117],
			beatIntervals: [0.5108, 0.4992, 0.4876, 0.5108, 0.4876, 0.4876, 0.4992, 0.4992, 0.4992, 0.4992, 0.4876, 0.4992, 0.4876, 0.4992]
		}
	},
	{
		id: 'anatomy-collage-02',
		slug: 'anatomy-collage-02',
		title: 'Anatomy Collage 02',
		poster: '/media/posters/anatomy-collage-02.webp',
		video: '/media/available/anatomy-collage-02.mp4',
		bpm: 126,
		recommendedBars: 4,
		tags: ['deep', 'summer', 'house', 'tech-house', 'collage'],
		analysis: {
			beatConfidence: 3.912,
			beats: [0.3831, 0.7779, 1.219, 1.6834, 2.1595, 2.6471, 3.1231, 3.5991, 4.0751, 4.5511, 5.0271, 5.5031, 5.9791, 6.4551, 6.9312, 7.4072, 7.8832],
			beatIntervals: [0.3947, 0.4412, 0.4644, 0.476, 0.4876, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476, 0.476]
		}
	},
	{
		id: 'solar-chrome',
		slug: 'solar-chrome',
		title: 'Solar Chrome',
		poster: '/media/posters/solar-chrome.webp',
		video: '/media/available/solar-chrome.mp4',
		bpm: 85,
		recommendedBars: 3,
		tags: ['dark', 'space', 'downtempo', 'trip-hop', 'ambient'],
		analysis: {
			beatConfidence: 3.8,
			beats: [0.743, 1.4396, 2.1478, 2.8561, 3.5527, 4.2609, 4.9575, 5.6657, 6.3855],
			beatIntervals: [0.6966, 0.7082, 0.7082, 0.6966, 0.7082, 0.6966, 0.7082, 0.7198]
		}
	},
	{
		id: 'chroma-capsule',
		slug: 'chroma-capsule',
		title: 'Chroma Capsule',
		poster: '/media/posters/chroma-capsule.webp',
		video: '/media/available/chroma-capsule.mp4',
		bpm: 87,
		recommendedBars: 3,
		tags: ['dark', 'space', 'halftime', 'dnb', 'experimental'],
		analysis: {
			beatConfidence: 2.7556,
			beats: [0.6618, 1.3584, 2.0434, 2.7167, 3.4249, 4.1215, 4.8181, 5.5147, 6.1997, 6.8847, 7.5697],
			beatIntervals: [0.6966, 0.685, 0.6734, 0.7082, 0.6966, 0.6966, 0.6966, 0.685, 0.685, 0.685]
		}
	},
	{
		id: 'hand-ring',
		slug: 'hand-ring',
		title: 'Hand Ring',
		poster: '/media/posters/hand-ring.webp',
		video: '/media/available/hand-ring.mp4',
		bpm: 129,
		recommendedBars: 4,
		tags: ['deep', 'summer', 'techno', 'tech-house', 'monochrome'],
		analysis: {
			beatConfidence: 4.2745,
			beats: [0.5341, 0.9985, 1.4629, 1.9273, 2.3917, 2.8561, 3.3205, 3.7849, 4.2493, 4.7137, 5.178, 5.6424, 6.1068, 6.5712, 7.0356],
			beatIntervals: [0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644, 0.4644]
		}
	},
	{
		id: 'leftfield-bass_1',
		slug: 'leftfield-bass_1',
		title: 'Leftfield Bass',
		poster: '/media/posters/leftfield-bass_1.webp',
		video: '/media/Leftfield-Bass.mp4',
		bpm: 100,
		recommendedBars: 3,
		tags: ['space', 'deep', 'leftfield', 'loop'],
		analysis: {
			beatConfidence: 3.9915,
			beats: [0, 2, 4, 6]
		}
	},
	{
		id: 'house_1',
		slug: 'house_1',
		title: 'House Loop',
		poster: '/media/posters/house_1.webp',
		video: '/media/house_1.mp4',
		bpm: 128,
		recommendedBars: 4,
		tags: ['deep', 'summer', 'house', 'loop'],
		analysis: {
			beatConfidence: 4.1234,
			beats: [0, 2, 4, 6]
		}
	}
];
