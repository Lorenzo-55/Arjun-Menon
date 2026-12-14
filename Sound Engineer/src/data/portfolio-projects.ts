import silentValleyCover from '../assets/projects/the-silent-valley.webp'
import rootsAndResonanceCover from '../assets/projects/roots-and-resonance.webp'
import mumbaiSoundCollectiveCover from '../assets/projects/mumbai-sound-collective.webp'
import beyondTheBackwatersCover from '../assets/projects/beyond-the-backwaters.webp'
import cityOfEchoesCover from '../assets/projects/city-of-echoes.webp'
import indianSymphonyCover from '../assets/projects/the-indian-symphony.webp'
import type { PortfolioProject } from '../types/portfolio-project.ts'

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: 'the-silent-valley',
    title: 'The Silent Valley',
    year: 2025,
    category: 'Film',
    productionType: 'Feature film',
    role: 'Re-recording Mixer',
    productionCompany: 'Northlight Pictures',
    description: 'An atmospheric feature film set against the landscapes of the Western Ghats. The production required a carefully balanced soundscape combining natural environmental recordings, dialogue and an immersive musical score.',
    responsibilities: [
      'Final dialogue, music and effects mixing.',
      'Surround sound production.',
      'Dialogue clarity and dynamic range management.',
      'Final audio delivery preparation.',
    ],
    equipmentAndSoftware: [
      'Avid Pro Tools.',
      'SSL mixing console.',
      'Genelec studio monitors.',
      'iZotope RX.',
    ],
    photographyDirection: 'Atmospheric mountains, forests and mist-covered valleys.',
    image: {
      src: silentValleyCover,
      alt: 'Sound recordist overlooking the misty Western Ghats at dawn',
    },
  },
  {
    id: 'roots-and-resonance',
    title: 'Roots & Resonance',
    year: 2024,
    category: 'Music',
    productionType: 'Studio album',
    role: 'Recording & Mixing Engineer',
    productionCompany: 'Monsoon Records',
    description: 'A contemporary music album combining traditional Indian instrumentation with modern production techniques. The recording focused on preserving the natural character and expressive qualities of acoustic instruments.',
    responsibilities: [
      'Multitrack studio recording.',
      'Microphone selection and placement.',
      'Instrument and vocal mixing.',
      'Final stereo mastering.',
    ],
    equipmentAndSoftware: [
      'Neumann microphones.',
      'Avid Pro Tools.',
      'Logic Pro.',
      'Waves audio plugins.',
    ],
    photographyDirection: 'Traditional Indian instruments, studio musicians and warm recording studio lighting.',
    image: {
      src: rootsAndResonanceCover,
      alt: 'Musicians playing sitar and tabla in a warmly lit recording studio',
    },
  },
  {
    id: 'mumbai-sound-collective',
    title: 'Mumbai Sound Collective',
    year: 2023,
    category: 'Live Sound',
    productionType: 'Live music performance',
    role: 'Lead Front-of-House Sound Engineer',
    productionCompany: 'Mumbai Sound Collective',
    description: 'A large-scale live music production featuring multiple artists and musical styles. The project involved coordinating complex audio requirements while maintaining consistent sound quality throughout the performances.',
    responsibilities: [
      'Front-of-house mixing.',
      'Sound system calibration.',
      'Soundchecks and rehearsal coordination.',
      'Live audio troubleshooting.',
    ],
    equipmentAndSoftware: [
      'Professional digital mixing consoles.',
      'Wireless microphone systems.',
      'Audio measurement tools.',
      'Live sound processing equipment.',
    ],
    photographyDirection: 'Large concert stages, professional mixing desks and dramatic performance lighting.',
    image: {
      src: mumbaiSoundCollectiveCover,
      alt: 'View from a mixing desk toward a concert stage lit in amber',
    },
  },
  {
    id: 'beyond-the-backwaters',
    title: 'Beyond the Backwaters',
    year: 2022,
    category: 'Documentary',
    productionType: 'Documentary film',
    role: 'Location Sound Engineer & Sound Designer',
    productionCompany: 'Framehouse Media',
    description: 'A documentary exploring the landscapes, communities and cultural traditions surrounding the backwaters of Kerala. Natural sound and environmental ambience played a central role in the storytelling.',
    responsibilities: [
      'Location sound recording.',
      'Environmental ambience collection.',
      'Dialogue restoration.',
      'Documentary sound design.',
    ],
    equipmentAndSoftware: [
      'Portable field recorders.',
      'Shotgun microphones.',
      'Avid Pro Tools.',
      'iZotope RX.',
    ],
    photographyDirection: 'Kerala backwaters, traditional boats and natural landscapes.',
    image: {
      src: beyondTheBackwatersCover,
      alt: 'Traditional wooden boat on the palm-lined Kerala backwaters',
    },
  },
  {
    id: 'city-of-echoes',
    title: 'City of Echoes',
    year: 2021,
    category: 'Film',
    productionType: 'Feature film',
    role: 'Dialogue Editor & Post-production Engineer',
    productionCompany: 'Northlight Pictures',
    description: 'An urban drama set within the dense and constantly changing soundscape of Mumbai. The production required detailed dialogue editing and careful integration of environmental sound.',
    responsibilities: [
      'Dialogue editing.',
      'Noise reduction and audio restoration.',
      'ADR integration.',
      'Sound effects editing.',
      'Audio post-production.',
    ],
    equipmentAndSoftware: [
      'Avid Pro Tools.',
      'Steinberg Nuendo.',
      'iZotope RX.',
      'Waves audio plugins.',
    ],
    photographyDirection: 'Mumbai streets, urban architecture and cinematic nighttime scenes.',
    image: {
      src: cityOfEchoesCover,
      alt: 'Sound recordist with a boom microphone on a rain-darkened Mumbai street',
    },
  },
  {
    id: 'the-indian-symphony',
    title: 'The Indian Symphony',
    year: 2019,
    category: 'Music',
    productionType: 'Orchestral recording',
    role: 'Recording & Mixing Engineer',
    productionCompany: 'Eastern Ensemble Productions',
    description: 'An orchestral recording combining Western symphonic arrangements with Indian musical influences. The production emphasised natural acoustic balance, spatial depth and the dynamic range of live instrumentation.',
    responsibilities: [
      'Orchestral microphone configuration.',
      'Multitrack recording.',
      'Spatial and stereo mixing.',
      'Dynamic range preservation.',
      'Final audio delivery.',
    ],
    equipmentAndSoftware: [
      'Neumann microphones.',
      'Professional microphone preamplifiers.',
      'Avid Pro Tools.',
      'Genelec studio monitors.',
    ],
    photographyDirection: 'Orchestral musicians, concert halls and professional recording environments.',
    image: {
      src: indianSymphonyCover,
      alt: 'Orchestral string players and recording microphones in a concert hall',
    },
  },
]
