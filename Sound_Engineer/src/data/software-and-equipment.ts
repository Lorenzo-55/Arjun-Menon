interface ToolGroup {
  category: string
  tools: readonly string[]
}

export const softwareAndEquipment: readonly ToolGroup[] = [
  {
    category: 'Digital audio workstations',
    tools: ['Avid Pro Tools', 'Steinberg Nuendo', 'Logic Pro'],
  },
  {
    category: 'Audio processing',
    tools: ['iZotope RX', 'Waves Audio', 'Dolby Atmos production tools'],
  },
  {
    category: 'Studio hardware',
    tools: [
      'Solid State Logic mixing consoles',
      'Neumann microphones',
      'Genelec studio monitors',
    ],
  },
]
