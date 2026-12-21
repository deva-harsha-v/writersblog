const author = {
  name: 'Deva Harsha Veerla',
  shortName: 'Deva Harsha',
  role: 'Writer, Storyteller & Director',
  email: 'devaharshaveerla@gmail.com',
  location: 'Tadepalligudem, Andhra Pradesh 534101',
  city: 'Tadepalligudem, AP',
  phone: '+91 83330 43234',
  inkittProfile: 'https://www.inkitt.com/devaharsha',
  instagramProfile: 'https://www.instagram.com/written.by.deva',
  upcoming: {
    label: 'Latest Ongoing',
    title: 'The Last Knights',
    route: '/the-last-knights',
    genre: 'Supernatural Thriller',
    status: 'Ongoing · 21 Chapters',
    tagline: 'Five friends. One fortress. A world that refuses to stay dead.',
    description:
      'When an unexplained infection breaks a city in hours, five friends barricade inside an ancient museum — only to discover something far older waking beneath its halls.'
  },
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/written.by.deva', external: true },
    { label: 'Inkitt', href: 'https://www.inkitt.com/devaharsha', external: true },
    { label: 'Works', href: '/works', external: false }
  ]
};

const storyThemes = {
  thriller: { key: 'thriller', name: 'Thriller', accent: '#d4a244', rgb: '212, 162, 68' },
  romance: { key: 'romance', name: 'Romance', accent: '#d97c5e', rgb: '217, 124, 94' },
  horror: { key: 'horror', name: 'Horror', accent: '#d94848', rgb: '217, 72, 72' },
  scifi: { key: 'scifi', name: 'Sci-Fi', accent: '#4eb8d4', rgb: '78, 184, 212' },
  crime: { key: 'crime', name: 'Crime', accent: '#e08b3e', rgb: '224, 139, 62' }
};

const stories = [
  {
    slug: 'the-last-knights',
    route: '/the-last-knights',
    inkittId: '1952398',
    inkittUrl: 'https://www.inkitt.com/stories/1952398',
    title: 'The Last Knights',
    genre: 'Thriller · Supernatural',
    filterGroup: 'thriller',
    themeKey: 'thriller',
    year: '2026',
    chapters: 21,
    status: 'Ongoing',
    featured: true,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_689f87e617d5e6acdc22d2ce1ea9a19f.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Five friends. One fortress. A world that refuses to stay dead.',
    excerpt:
      'When an unexplained infection turns ordinary people into something terrifying, five friends take refuge inside an old historical museum — and uncover a secret buried beneath it.'
  },
  {
    slug: 'the-way-you-are',
    route: '/the-way-you-are',
    inkittId: '1818338',
    inkittUrl: 'https://www.inkitt.com/stories/1818338',
    title: 'The Way You Are',
    genre: 'Sci-Fi · Romance Drama',
    filterGroup: 'scifi',
    themeKey: 'scifi',
    year: '2026',
    chapters: 17,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_4a5ae45609aaf258a7d5cbf0e09b5af3.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'The greatest miracle isn’t changing someone — it’s loving them as they are.',
    excerpt:
      'Aarav can heal disabilities and erase scars with a touch — until he meets Aira, a deaf woman who never wished to be changed and loves him for the man behind the miracle.'
  },
  {
    slug: 'deva-naidu',
    route: '/deva-naidu',
    inkittId: '1795016',
    inkittUrl: 'https://www.inkitt.com/stories/1795016',
    title: 'Deva Naidu',
    genre: 'Romance · Drama',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2026',
    chapters: 19,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_fea2923fa65d9544b91ac21f4c7f5aae.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Real strength isn’t suppressing pain — it’s surviving it.',
    excerpt:
      'Brilliant, fearless, and emotionally closed off, Deva Naidu spirals after devastating heartbreak until an unexpected bond with Aadhya teaches him how to heal.'
  },
  {
    slug: 'the-deep-end',
    route: '/the-deep-end',
    inkittId: '1786663',
    inkittUrl: 'https://www.inkitt.com/stories/1786663',
    title: 'The Deep End',
    genre: 'Horror · Supernatural',
    filterGroup: 'horror',
    themeKey: 'horror',
    year: '2026',
    chapters: 16,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_aaa35ed2cee0537da955f94535bfc0c6.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Every night at closing time, someone drowns.',
    excerpt:
      'When Arjun Rao breaks the Riverside Aquatic Club’s oldest rule and stays after closing, a drowning swimmer in an empty pool notices him — and follows him home.'
  },
  {
    slug: 'choice',
    route: '/choice',
    inkittId: '1778514',
    inkittUrl: 'https://www.inkitt.com/stories/1778514',
    title: 'Choice',
    genre: 'Romance · Contemporary',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2026',
    chapters: 23,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_46cf35f575a0db7b13ffb1850e6f00d8.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Love is making the right choice every day.',
    excerpt:
      'Set in Hyderabad, an arranged marriage brings together a guarded engineer and an independent architect — turning a practical agreement into a slow-burn partnership.'
  },
  {
    slug: 'the-preservationist',
    route: '/preservationist',
    inkittId: '1763980',
    inkittUrl: 'https://www.inkitt.com/stories/1763980',
    title: 'The Preservationist',
    genre: 'Thriller · Psychological',
    filterGroup: 'thriller',
    themeKey: 'thriller',
    year: '2025',
    chapters: 16,
    status: 'Complete',
    featured: true,
    cover: '/images/thepreservationist.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_bd12c3cf11c98ddbb9fd1e564590a5eb.jpg?width=1920&quality=75',
    tagline: 'He does not kill them. He keeps them.',
    excerpt:
      'Three young women vanish without a trace. When true-crime podcaster Dev traces their paths to a shuttered facility, he uncovers an obsession built to freeze time forever.'
  },
  {
    slug: 'the-blade-code',
    route: '/the-blade-code',
    inkittId: '1623851',
    inkittUrl: 'https://www.inkitt.com/stories/1623851',
    title: 'The Blade Code',
    genre: 'Action · Crime Thriller',
    filterGroup: 'crime',
    themeKey: 'crime',
    year: '2025',
    chapters: 16,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_506ff4d27d41ac89999fdb7bcf735847.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'When the law fails, the code stands.',
    excerpt:
      'In the unforgiving heat of Seema, three childhood friends — Ravi, Suri, and Imtiyaz — rise from street survivors to feared legends enforcing their own code of justice.'
  },
  {
    slug: 'tested-hearts-2',
    route: '/tested-hearts-2',
    inkittId: '1614882',
    inkittUrl: 'https://www.inkitt.com/stories/1614882',
    title: 'Tested Hearts 2',
    genre: 'Romance · Drama',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2025',
    chapters: 21,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_9bf5de4c3635c9c135a51c274cf230c2.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Patience, sacrifice, and a bond that refuses to fade.',
    excerpt:
      'Hopeless romantic Rohit and his sister’s best friend Saanvi share a quiet love tested by family opposition and social barriers across years of unspoken devotion.'
  },
  {
    slug: 'the-phantom-twin',
    route: '/the-phantom-twin',
    inkittId: '1604228',
    inkittUrl: 'https://www.inkitt.com/stories/1604228',
    title: 'The Phantom Twin',
    genre: 'Mystery · Psychological',
    filterGroup: 'thriller',
    themeKey: 'thriller',
    year: '2025',
    chapters: 12,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_9601465eab806ae27d95c1b28211eb49.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'When the lie starts answering back.',
    excerpt:
      'Aarav is a brilliant, admired professional living a life of perfection — until he invents a twin named Arjun, and the illusion becomes more real than he is.'
  },
  {
    slug: 'double-trouble-in-love',
    route: '/double-trouble-in-love',
    inkittId: '1558746',
    inkittUrl: 'https://www.inkitt.com/stories/1558746',
    title: 'Double Trouble… In Love',
    genre: 'YA Romance · Romcom',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2025',
    chapters: 11,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_4b4663894774221a63abb184c150b664.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'One broken heart, two wild complications.',
    excerpt:
      'Third-year B.Tech student Arjun is nursing a breakup while his ten overprotective sisters form a No-Girlfriend Committee — until a bold junior and a fake girlfriend change everything.'
  },
  {
    slug: 'unexpected-love',
    route: '/unexpected-love',
    inkittId: '1554601',
    inkittUrl: 'https://www.inkitt.com/stories/1554601',
    title: 'The Unexpected Love',
    genre: 'Romance · Second Chance',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2025',
    chapters: 12,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_c289fa95aab6d9357d29670175171110.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'From rivalry to reunion.',
    excerpt:
      'Raj and Meera begin as fierce rivals fighting over benches and pride, turning clashes into love, heartbreak, and one last reunion years later.'
  },
  {
    slug: 'honeymoon-haunting',
    route: '/honeymoon-haunting',
    inkittId: '1530430',
    inkittUrl: 'https://www.inkitt.com/stories/1530430',
    title: 'The Honeymoon Haunting',
    genre: 'Horror · Romcom',
    filterGroup: 'horror',
    themeKey: 'horror',
    year: '2025',
    chapters: 13,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_a2fc69a0b99eae186c210acc3f6e6f24.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Till death do us stay.',
    excerpt:
      'Newlyweds Rahul and Priya land the perfect bargain honeymoon resort — only to discover their suite comes with whispers, shadows, and an eternal roommate.'
  },
  {
    slug: 'chrono-vendetta',
    route: '/chrono-vendetta',
    inkittId: '1524639',
    inkittUrl: 'https://www.inkitt.com/stories/1524639',
    title: 'Chrono Vendetta',
    genre: 'Sci-Fi · Thriller',
    filterGroup: 'scifi',
    themeKey: 'scifi',
    year: '2025',
    chapters: 15,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_d96db41aa92bbe9f6de5e31de3330675.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'No loops. No shadows. Just time, moving forward.',
    excerpt:
      'Caught in a deadly time loop where betrayal cuts deeper than bullets, Aarav faces shifting timelines and a future version of himself who may not be an ally.'
  },
  {
    slug: 'fan-to-fame',
    route: '/fan-to-fame',
    inkittId: '1519453',
    inkittUrl: 'https://www.inkitt.com/stories/1519453',
    title: 'Fan to Fame',
    genre: 'Fantasy · Drama',
    filterGroup: 'scifi',
    themeKey: 'scifi',
    year: '2025',
    chapters: 11,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_cb10c30a92f839740cfb82d28d599b93.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'Two lives. One spotlight. Zero room for mercy.',
    excerpt:
      'Small-town fan Ravi wakes up inside the body of fallen superstar Aryan Kapoor, forcing both men to live each other’s pain, betrayal, and second chance.'
  },
  {
    slug: 'do-not-disturb',
    route: '/do-not-disturb',
    inkittId: '1514543',
    inkittUrl: 'https://www.inkitt.com/stories/1514543',
    title: 'Do Not Disturb',
    genre: 'Horror · Campus',
    filterGroup: 'horror',
    themeKey: 'horror',
    year: '2025',
    chapters: 14,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_c1a94efdc66246a6794cc737fd958116.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'One missed call. One tragic silence. One vengeful return.',
    excerpt:
      'Assigned to the eerie E-Block of his college hostel, Sushanth steps into a dead zone where phones go silent and an unanswered cry for help begins hunting back.'
  },
  {
    slug: 'whispers-in-the-dark',
    route: '/whispers-in-the-dark',
    inkittId: '1510668',
    inkittUrl: 'https://www.inkitt.com/stories/1510668',
    title: 'Whispers in the Dark',
    genre: 'Mystery · Psychological Thriller',
    filterGroup: 'thriller',
    themeKey: 'thriller',
    year: '2025',
    chapters: 12,
    status: 'Complete',
    featured: true,
    cover: '/images/whispersinthedark.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_b0793b665a152f52749ee32e2fdb24ec.jpg?width=1920&quality=75',
    tagline: 'Some secrets refuse to stay underwater.',
    excerpt:
      'In 2025 Chennai, a body surfaces in a lake — wrapped like a newborn. Four interns dig into a twenty-year-old serial case the city tried to bury.'
  },
  {
    slug: 'happy-fathers-day',
    route: '/happy-fathers-day',
    inkittId: '1506702',
    inkittUrl: 'https://www.inkitt.com/stories/1506702',
    title: 'Happy Father’s Day',
    genre: 'Crime · Thriller',
    filterGroup: 'crime',
    themeKey: 'crime',
    year: '2025',
    chapters: 14,
    status: 'Complete',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_06a6dde115cb126ce5727614a93334ab.jpg?width=1920&quality=75',
    coverFallback: null,
    tagline: 'A story of blood and silence.',
    excerpt:
      'An aging gangster hides his past from his family — until an ambush reveals his sins and ignites a bloody war between fatherhood, revenge, and redemption.'
  },
  {
    slug: 'tested-hearts',
    route: '/tested-hearts',
    inkittId: '1494016',
    inkittUrl: 'https://www.inkitt.com/stories/1494016',
    title: 'Tested Hearts',
    genre: 'Romance · Drama',
    filterGroup: 'romance',
    themeKey: 'romance',
    year: '2024',
    chapters: 14,
    status: 'Complete',
    featured: false,
    cover: '/images/testedhearts.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_704864d8642bd8d08ea8ab410028f26f.jpg?width=1920&quality=75',
    tagline: 'Some chapters are worth the rewrite.',
    excerpt:
      'Some love stories begin with desire, stumble through heartbreak, and survive through scars — Rohan and Ananya’s fight to choose each other across silence and time.'
  }
];

const blogPosts = [
  {
    slug: 'why-i-write-obsession-before-horror',
    title: 'Why I Write Obsession Before Horror',
    category: 'Craft',
    tags: ['Thriller', 'Psychology', 'Character'],
    date: 'November 18, 2026',
    readTime: '5 min read',
    featured: true,
    cover: '/images/thepreservationist.webp',
    excerpt:
      'Monsters fade the moment you close the book. A human mind convinced it is doing the right thing lingers for weeks.',
    content: [
      'When readers ask what makes a psychological thriller unsettling, they usually expect an answer about gore, pacing, or a final-act twist. For me, none of those work unless the character at the center believes — with terrifying sincerity — that their actions are merciful.',
      'While outlining The Preservationist, I stopped asking how Dr. Aryan Voss would evade the police and started asking what grief looks like when someone refuses to let time take anything else away. Once that question clicked, every quiet corridor in Voss Pharmaceuticals wrote itself.',
      'Horror gets the gasp. Obsession gets the silence after the final line. That silence is where I try to live as a writer.'
    ]
  },
  {
    slug: 'building-whispers-from-a-single-image',
    title: 'Building Whispers in the Dark From a Single Image',
    category: 'Process',
    tags: ['Mystery', 'Worldbuilding', 'Chennai'],
    date: 'October 04, 2026',
    readTime: '4 min read',
    featured: false,
    cover: '/images/whispersinthedark.webp',
    excerpt:
      'Every novel starts with one stubborn frame that refuses to leave my head. Here is how a still lake at dawn became a 2025 mystery.',
    content: [
      'I rarely begin with a complete outline. I begin with a frame that feels like a movie still from a film nobody has directed yet — rain on concrete, a ringtone inside an empty hostel corridor, or a lake surface that looks too calm to trust.',
      'For Whispers in the Dark, the frame was simple: four exhausted interns standing near the water in Chennai as the sky turned slate-grey, realizing the city had already decided what it wanted forgotten.',
      'From there, writing is mostly listening — letting each character react honestly to a truth slightly too large for them to carry alone.'
    ]
  },
  {
    slug: 'writing-romance-that-survives-silence',
    title: 'Writing Romance That Survives Silence',
    category: 'Craft',
    tags: ['Romance', 'Dialogue', 'Emotion'],
    date: 'August 22, 2026',
    readTime: '6 min read',
    featured: false,
    cover: '/images/testedhearts.webp',
    excerpt:
      'Grand speeches look good on posters, but real devotion usually sounds like a cup of chai handed over without saying sorry.',
    content: [
      'In Tested Hearts, the turning points almost never happen during arguments. They happen in pauses — a forgotten umbrella returned two days late, a seat saved in the back row, a hand that pauses before turning the doorknob.',
      'Love stories built only on misunderstandings feel fragile. Love stories built on timing, family weight, and pride feel painfully human, because readers recognize the exact compromises in their own lives.',
      'If a scene feels too loud, I cut half the dialogue and keep the gestures. Readers are brilliant at filling in the quiet.'
    ]
  },
  {
    slug: 'inside-the-deep-end',
    title: 'Inside the Making of The Deep End',
    category: 'Updates',
    tags: ['Horror', 'Supernatural', 'Behind the Scenes'],
    date: 'December 09, 2026',
    readTime: '3 min read',
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_aaa35ed2cee0537da955f94535bfc0c6.jpg?width=1920&quality=75',
    excerpt:
      'How an urban legend about an empty swimming pool became a 16-chapter supernatural horror now complete on Inkitt.',
    content: [
      'The Deep End began with a single rule: never be the last person in the pool. Unlike my grounded psychological thrillers, it leans straight into dread carried by silence, reflection, and water.',
      'I directed every chapter like a wide-angle shot: fluorescent reflections, wet footprints down a dry hallway, and a phrase that keeps returning wherever water gathers — HELP HIM.',
      'All 16 chapters are now complete and free to read on Inkitt — dive straight in from the Works archive or the story monograph page.'
    ]
  }
];

const blogCategories = Array.from(
  blogPosts.reduce((map, post) => {
    map.set(post.category, (map.get(post.category) || 0) + 1);
    return map;
  }, new Map())
).map(([name, count]) => ({ name, count }));

const blogTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)));

const siteStats = {
  storiesCount: stories.length,
  genresCount: 6,
  chaptersCount: stories.reduce((sum, s) => sum + (s.chapters || 0), 0),
  featuredCount: stories.filter((s) => s.featured).length
};

module.exports = {
  author,
  storyThemes,
  stories,
  blogPosts,
  blogCategories,
  blogTags,
  siteStats
};
