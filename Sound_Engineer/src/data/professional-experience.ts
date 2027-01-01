interface CareerPosition {
  dates: string
  role: string
  employer: string
  location: string
  description: string
  responsibilities: readonly string[]
}

export const professionalExperience: readonly CareerPosition[] = [
  {
    dates: '2018 – Present',
    role: 'Senior Sound Engineer',
    employer: 'Resonance Audio Studios',
    location: 'Mumbai, India',
    description: 'Leading audio post-production, supervising recording sessions and managing complex film mixing projects.',
    responsibilities: [
      'Supervising audio production workflows.',
      'Leading final mixing and post-production.',
      'Coordinating with directors and producers.',
      'Maintaining technical quality standards.',
      'Mentoring junior audio engineers.',
    ],
  },
  {
    dates: '2010 – 2018',
    role: 'Sound & Mixing Engineer',
    employer: 'Meridian Post Production',
    location: 'Mumbai, India',
    description: 'Worked across feature films, television productions, documentaries and commercial recordings.',
    responsibilities: [
      'Film and television audio mixing.',
      'Dialogue editing.',
      'Audio restoration.',
      'Studio recording.',
      'Production delivery preparation.',
    ],
  },
  {
    dates: '2006 – 2010',
    role: 'Recording Engineer',
    employer: 'Soundscape Studios',
    location: 'Chennai, India',
    description: 'Managed studio recording sessions, microphone configurations and multitrack production.',
    responsibilities: [
      'Recording musicians and vocalists.',
      'Studio equipment configuration.',
      'Microphone placement.',
      'Multitrack session management.',
      'Recording quality control.',
    ],
  },
  {
    dates: '2003 – 2006',
    role: 'Assistant Sound Engineer',
    employer: 'Frequency Audio',
    location: 'Kochi, India',
    description: 'Assisted senior engineers with recording, equipment maintenance and live sound operations.',
    responsibilities: [
      'Studio session preparation.',
      'Equipment maintenance.',
      'Cable management and signal routing.',
      'Recording assistance.',
      'Live sound setup.',
    ],
  },
]
