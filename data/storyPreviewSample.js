const storyThemes = {
  thriller: { key: 'thriller', name: 'Thriller Gold', accent: '#d4a244', rgb: '212, 162, 68' },
  romance: { key: 'romance', name: 'Romance Rose', accent: '#d97c5e', rgb: '217, 124, 94' },
  horror: { key: 'horror', name: 'Horror Crimson', accent: '#d94848', rgb: '217, 72, 72' },
  scifi: { key: 'scifi', name: 'Sci-Fi Cyan', accent: '#4eb8d4', rgb: '78, 184, 212' },
  crime: { key: 'crime', name: 'Crime Amber', accent: '#e08b3e', rgb: '224, 139, 62' }
};

const previewSampleData = {
  hook:
    'When a string of flawless disappearances leaves an indifferent police department behind, a true-crime podcaster uncovers a pattern pointing to a shuttered facility — and an obsession designed to freeze time forever.',
  synopsisHeading: 'The Blueprint of Silence',
  pullQuote:
    'They didn’t disappear. They were taken. Smooth. Silent. Like they had never been there.',
  synopsis: [
    'Dev, host of the true-crime podcast Unfinished Stories, refuses to dismiss the unexplained disappearances of three young women as simple coincidences. Charting their last known locations across the city grid, he watches them converge onto the abandoned campus of Voss Pharmaceuticals.',
    'Drawn into an investigation that escalates far beyond journalism, Dev forms an alliance of analysts and deep-web investigators. Together, they infiltrate the facility and uncover Elara — a compound that slows metabolic activity to near zero while keeping minds fully awake inside unaging bodies.'
  ],
  themes: ['The Peril of Control', 'Time As Destruction', 'Grief Subverted', 'The Horror of Awareness'],
  stats: [
    { value: '16', label: 'Chapters' },
    { value: '05', label: 'Investigators' },
    { value: '03', label: 'Original Subjects' },
    { value: '00', label: 'Signs of Escape' }
  ],
  charactersIntro:
    'Five investigators pulled into the architecture of a mind convinced stillness is mercy.',
  characters: [
    {
      initials: 'D',
      name: 'Dev',
      role: 'The Obsessive Narrator',
      description:
        'A true-crime podcaster hosting Unfinished Stories, driven by patterns and refusing to let silent disappearances be buried by apathy.',
      traits: ['Observant', 'Persistent', 'Reactive']
    },
    {
      initials: 'RS',
      name: 'Riya Sharma',
      role: 'The Analytical Catalyst',
      description:
        'A sharp journalism student who traces why the victims felt no immediate fear — mirroring the curator’s psychological depth.',
      traits: ['Unafraid', 'Depth-Driven', 'Sharp']
    },
    {
      initials: 'AV',
      name: 'Dr. Aryan Voss',
      role: 'The Curator',
      description:
        'A brilliant medical designer convinced that time is the true killer, operating under icy logic to preserve beauty from decay.',
      traits: ['Unflinching', 'Controlled', 'Obsessive']
    },
    {
      initials: 'NI',
      name: 'Neha Iyer',
      role: 'The Technical Eye',
      description:
        'A precise researcher tasked with isolating Elara — proving that stasis traps active consciousness between life and death.',
      traits: ['Structured', 'Precise', 'Vigilant']
    },
    {
      initials: 'KM',
      name: 'Kabir Mehta',
      role: 'The System Intruder',
      description:
        'A restless analyst who tears through traffic grids and encrypted partitions to expose buried corporate records.',
      traits: ['Technical', 'Curious', 'Bold']
    },
    {
      initials: 'ZK',
      name: 'Zara Khan',
      role: 'The Human Warning',
      description:
        'The first to spot the unmarked white vehicle trailing the team, clinging to instinct when clinical metrics take over.',
      traits: ['Protective', 'Instinctive', 'Alert']
    }
  ],
  chapters: [
    { title: 'The Missing Pattern', teaser: 'Dev breaks past lazy police explanations to trace three coordinates toward an abandoned industrial edge.' },
    { title: 'Voices That Shouldn’t Exist', teaser: 'An unpolished podcast episode draws a single anonymous message: They’re not gone.' },
    { title: 'The Voss Campus', teaser: 'Five investigators cross rusted gates onto clean asphalt where hidden ventilation systems hum.' },
    { title: 'Elara', teaser: 'Under the microscope, a glowing solution holds living cells frozen in absolute stasis.' },
    { title: 'The Curator', teaser: 'Beneath official blueprints, Dr. Aryan Voss calibrates an underground gallery of glass chambers.' },
    { title: 'Cracks in the Group', teaser: 'Fractured motives surface the night an unmarked white vehicle stops silently outside their window.' },
    { title: 'The Fourth Presence', teaser: 'Inside the hidden gallery, an eye shifts beneath golden liquid to track their movement.' },
    { title: 'The Interruption', teaser: 'Lights cut out as Voss corners the team with one chilling thesis: Choice accelerates decay.' },
    { title: 'The First Loss', teaser: 'During their retreat, sweet vapor floods the corridor and traps a vital mind in stillness.' },
    { title: 'The Journal', teaser: 'Encrypted archives reveal the grief of a son who watched his mother fade long before Elara.' },
    { title: 'The Real Choice', teaser: 'Voss tracks the missing vial straight to the team, forcing a confrontation over mercy and control.' },
    { title: 'Breaking Reality', teaser: 'With Neha suspended, the survivors gamble on returning to destabilize the entire facility.' },
    { title: 'The Gallery Shatters', teaser: 'Glass chambers fracture across the floor as raw time floods back into the silent room.' },
    { title: 'Fracture', teaser: 'Alarms cascade through collapsing corridors. Dev evacuates the others while Riya stays at the threshold.' },
    { title: 'The Truth Room', teaser: 'An abandoned workstation surfaces Voss’s earliest doubts before authorities claim a silent architect.' },
    { title: 'The Unsettling Aftermath', teaser: 'Official records seal the facility, leaving the survivors haunted by the temptation of stillness.' }
  ],
  featuredQuote: {
    text: 'The world destroys what it admires. Decay is not an event. It is a process. And processes can be interrupted.',
    author: 'Dr. Aryan Voss'
  },
  quotes: [
    {
      text: 'Imagine your body stops moving. Your heart slows. Your breathing almost disappears. But your brain is still active.',
      context: 'Neha Iyer — Chapter 4'
    },
    {
      text: 'You measure harm in endings. I measure it in loss. Choice accelerates decay. It is consistent.',
      context: 'Dr. Aryan Voss — Chapter 8'
    },
    {
      text: 'Stopping is the only way to protect. She hated the part of her that paused at that line — even for a second.',
      context: 'Riya Sharma — Chapter 16'
    },
    {
      text: 'In her mind, stillness had been peace. No pain. No change. No loss. And that was the most dangerous idea of all.',
      context: 'The Survivor — Chapter 16'
    }
  ],
  journeyIntro: 'Five escalating acts tracing the collapse of an obsession built to defeat time.',
  journey: [
    { stage: 'Act I · Convergence', title: 'Isolation of the Urban Pattern', description: 'Three disappearances align across city zones toward a shuttered pharmaceutical campus outside the grid.' },
    { stage: 'Act II · Infiltration', title: 'Trespassing & Compound Theft', description: 'The team breaches Voss Pharmaceuticals and recovers a sealed vial of glowing, unclassified liquid.' },
    { stage: 'Act III · Discovery', title: 'Consciousness Behind the Glass', description: 'Hidden chambers reveal subjects frozen in unaging bodies — fully awake and silently watching.' },
    { stage: 'Act IV · Retaliation', title: 'The Suppression of Neha', description: 'An industrial release of Elara traps one of their own inside total physical stillness during escape.' },
    { stage: 'Act V · Demolition', title: 'Collapse of Imperfect Stasis', description: 'Chemical destabilizers shatter the glass gallery, flooding time, change, and consequence back into the room.' }
  ],
  ending: {
    quote: 'Is it better to live and lose… or to never lose at all?',
    message:
      'The underground chambers are sealed and rewritten as an illegal occupancy of an abandoned unit. The rooms are dark, yet the idea endures inside a white cell where a silent curator never stops writing.',
    seal: 'The System Never Truly Cleans'
  }
};

module.exports = {
  storyThemes,
  previewSampleData
};
