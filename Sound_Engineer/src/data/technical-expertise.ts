interface Discipline {
  title: string
  capabilities: readonly string[]
}

export const technicalExpertise: readonly Discipline[] = [
  {
    title: 'Studio recording',
    capabilities: [
      'Multitrack recording.',
      'Microphone selection and placement.',
      'Signal routing.',
      'Gain staging.',
      'Acoustic considerations.',
      'Recording session management.',
    ],
  },
  {
    title: 'Mixing',
    capabilities: [
      'Stereo mixing.',
      '5.1 surround mixing.',
      'Immersive audio workflows.',
      'Equalisation.',
      'Dynamic processing.',
      'Spatial positioning.',
    ],
  },
  {
    title: 'Mastering',
    capabilities: [
      'Tonal balance.',
      'Dynamic range management.',
      'Loudness optimisation.',
      'Final quality control.',
      'Audio delivery preparation.',
    ],
  },
  {
    title: 'Film audio',
    capabilities: [
      'Dialogue editing.',
      'Foley integration.',
      'ADR.',
      'Re-recording mixing.',
      'Sound effects editing.',
      'Audio post-production.',
    ],
  },
  {
    title: 'Live sound',
    capabilities: [
      'Front-of-house mixing.',
      'Monitor engineering.',
      'Sound system calibration.',
      'Soundchecks.',
      'Live audio troubleshooting.',
    ],
  },
  {
    title: 'Sound design',
    capabilities: [
      'Environmental ambience.',
      'Sound effects creation.',
      'Audio restoration.',
      'Field recording.',
      'Creative sound manipulation.',
    ],
  },
]
