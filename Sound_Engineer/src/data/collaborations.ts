interface Collaboration {
  id: string
  name: string
  descriptor: string
}

export const collaborations: readonly Collaboration[] = [
  { id: 'resonance', name: 'Resonance', descriptor: 'Audio Studios' },
  { id: 'meridian', name: 'Meridian', descriptor: 'Post Production' },
  { id: 'soundscape', name: 'Soundscape', descriptor: 'Studios' },
  { id: 'frequency', name: 'Frequency', descriptor: 'Audio' },
  { id: 'northlight', name: 'Northlight', descriptor: 'Pictures' },
  { id: 'monsoon', name: 'Monsoon', descriptor: 'Records' },
  { id: 'framehouse', name: 'Framehouse', descriptor: 'Media' },
  { id: 'eastern', name: 'Eastern Ensemble', descriptor: 'Productions' },
]
