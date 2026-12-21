const author = {
  name: 'Deva Harsha Veerla',
  shortName: 'Deva Harsha',
  role: 'Writer, Storyteller & Director',
  email: 'devaharshaveerla@gmail.com',
  location: 'Tadepalligudem, Andhra Pradesh 534101',
  city: 'Tadepalligudem, AP',
  phone: '+91 83330 43234',
  inkittProfile: 'https://www.inkitt.com/devaharsha',
  upcoming: {
    label: 'Upcoming Book',
    title: 'The Deep End',
    genre: 'Supernatural Mystery',
    tagline: 'Some waters remember everything you try to bury.'
  },
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/', external: true },
    { label: 'Inkitt', href: 'https://www.inkitt.com/devaharsha', external: true },
    { label: 'Works', href: '/works', external: false }
  ]
};

const stories = [
  {
    slug: 'the-preservationist',
    route: '/preservationist',
    view: 'preservationist',
    css: '/css/preservationist.css',
    title: 'The Preservationist',
    genre: 'Mystery · Psychological',
    filterGroup: 'thriller',
    year: '2025',
    chapters: 16,
    featured: true,
    cover: '/images/thepreservationist.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/bd12c3cf11c98ddbb9fd1e564590a5eb.jpg',
    tagline: 'He does not kill them. He keeps them.',
    excerpt:
      'A chilling tale of a man who believes beauty should be preserved forever, no matter the cost — and the podcaster determined to expose his silence.',
    inkittUrl: null
  },
  {
    slug: 'whispers-in-the-dark',
    route: '/whispers-in-the-dark',
    view: 'whispers-in-the-dark',
    css: '/css/whispers-in-the-dark.css',
    title: 'Whispers in the Dark',
    genre: 'Psychological Thriller',
    filterGroup: 'thriller',
    year: '2025',
    chapters: 12,
    featured: true,
    cover: '/images/whispersinthedark.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_b0793b665a152f52749ee32e2fdb24ec.jpg',
    tagline: 'Some secrets refuse to stay underwater.',
    excerpt:
      'In 2025 Chennai, a body surfaces in a lake — wrapped like a newborn. Four interns dig into the case, unearthing secrets the city tried to bury.',
    inkittUrl: null
  },
  {
    slug: 'tested-hearts',
    route: '/tested-hearts',
    view: 'tested-hearts',
    css: '/css/tested-hearts.css',
    title: 'Tested Hearts',
    genre: 'Romance · Drama',
    filterGroup: 'romance',
    year: '2024',
    chapters: 12,
    featured: true,
    cover: '/images/testedhearts.webp',
    coverFallback: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_704864d8642bd8d08ea8ab410028f26f.jpg',
    tagline: 'Some chapters are worth the rewrite.',
    excerpt:
      'A story that starts with desire and grows into love, tested by time, silence, family pressure, and the fight to choose each other again.',
    inkittUrl: 'https://www.inkitt.com/stories/1494016/chapters/1'
  },
  {
    slug: 'happy-fathers-day',
    route: '/happy-fathers-day',
    view: 'happy-fathers-day',
    css: '/css/happy-fathers-day.css',
    title: 'Happy Father’s Day',
    genre: 'Crime · Thriller',
    filterGroup: 'crime',
    year: '2025',
    chapters: 14,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_06a6dde115cb126ce5727614a93334ab.jpg',
    coverFallback: null,
    tagline: 'A story of blood and silence.',
    excerpt:
      'An aging gangster hides his violent past — until an ambush exposes his secrets to his family and ignites a brutal war between revenge and redemption.',
    inkittUrl: 'https://www.inkitt.com/stories/1506702/chapters/1'
  },
  {
    slug: 'do-not-disturb',
    route: '/do-not-disturb',
    view: 'do-not-disturb',
    css: '/css/do-not-disturb.css',
    title: 'Do Not Disturb',
    genre: 'Horror · Campus',
    filterGroup: 'horror',
    year: '2025',
    chapters: 10,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_c1a94efdc66246a6794cc737fd958116.jpg',
    coverFallback: null,
    tagline: 'It was never the phone. It was the silence after.',
    excerpt:
      'When students vanish inside E-Block and phones go dead, a group trapped in the building must uncover what is hunting them in the dark, silent halls.',
    inkittUrl: null
  },
  {
    slug: 'fan-to-fame',
    route: '/fan-to-fame',
    view: 'fan-to-fame',
    css: '/css/fan-to-fame.css',
    title: 'Fan to Fame',
    genre: 'Fantasy · Drama',
    filterGroup: 'scifi',
    year: '2025',
    chapters: 12,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_cb10c30a92f839740cfb82d28d599b93.jpg',
    coverFallback: null,
    tagline: 'Two lives. One spotlight. Zero room for mercy.',
    excerpt:
      'When Ravi wakes up in the body of his idol, superstar Aryan Kapoor, both men are forced to swap pain, fame, and betrayal — and fight for a second chance.',
    inkittUrl: null
  },
  {
    slug: 'chrono-vendetta',
    route: '/chrono-vendetta',
    view: 'chrono-vendetta',
    css: '/css/chrono-vendetta.css',
    title: 'Chrono Vendetta',
    genre: 'Sci-Fi · Suspense',
    filterGroup: 'scifi',
    year: '2025',
    chapters: 12,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_d96db41aa92bbe9f6de5e31de3330675.jpg',
    coverFallback: null,
    tagline: 'No loops. No shadows. Just time, moving forward.',
    excerpt:
      'Caught in a deadly time loop, Aarav is forced to face betrayal, shifting timelines, and a future version of himself who may not be on his side.',
    inkittUrl: null
  },
  {
    slug: 'honeymoon-haunting',
    route: '/honeymoon-haunting',
    view: 'honeymoon-haunting',
    css: '/css/honeymoon-haunting.css',
    title: 'Honeymoon Haunting',
    genre: 'Horror · Thriller',
    filterGroup: 'horror',
    year: '2025',
    chapters: 10,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_a2fc69a0b99eae186c210acc3f6e6f24.jpg',
    coverFallback: null,
    tagline: 'Till death do us stay.',
    excerpt:
      'A newlywed couple’s dream getaway turns into a trap of whispers, shadows, and a presence that refuses to let them leave alive.',
    inkittUrl: null
  },
  {
    slug: 'unexpected-love',
    route: '/unexpected-love',
    view: 'unexpected-love',
    css: '/css/unexpected-love.css',
    title: 'The Unexpected Love',
    genre: 'Romance · Second Chance',
    filterGroup: 'romance',
    year: '2024',
    chapters: 14,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_c289fa95aab6d9357d29670175171110.jpg',
    coverFallback: null,
    tagline: 'From rivalry to reunion.',
    excerpt:
      'Raj and Meera start as rivals in school and college, but rivalry turns to love — and later to heartbreak — until a reunion offers one last chance.',
    inkittUrl: null
  },
  {
    slug: 'double-trouble-in-love',
    route: '/double-trouble-in-love',
    view: 'double-trouble-in-love',
    css: '/css/double-trouble-in-love.css',
    title: 'Double Trouble… In Love',
    genre: 'YA Romance · Romcom',
    filterGroup: 'romance',
    year: '2024',
    chapters: 12,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_4b4663894774221a63abb184c150b664.jpg',
    coverFallback: null,
    tagline: 'One broken heart, two wild complications.',
    excerpt:
      'Third-year B.Tech student Arjun thinks his biggest problem is a broken heart — until a bold junior, a fake girlfriend, and an old prophecy collide.',
    inkittUrl: null
  },
  {
    slug: 'the-phantom-twin',
    route: '/the-phantom-twin',
    view: 'the-phantom-twin',
    css: '/css/phantom-twin.css',
    title: 'The Phantom Twin',
    genre: 'Mystery · Psychological',
    filterGroup: 'thriller',
    year: '2025',
    chapters: 12,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/ipad_9601465eab806ae27d95c1b28211eb49.jpg',
    coverFallback: null,
    tagline: 'When the lie starts answering back.',
    excerpt:
      'Aarav is a brilliant, respected professional whose perfect life cracks when he invents an imaginary twin named Arjun — and the lie turns real.',
    inkittUrl: null
  },
  {
    slug: 'tested-hearts-2',
    route: '/tested-hearts-2',
    view: 'tested-hearts-2',
    css: '/css/tested-hearts-2.css',
    title: 'Tested Hearts 2',
    genre: 'Romance · Drama',
    filterGroup: 'romance',
    year: '2025',
    chapters: 12,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/9bf5de4c3635c9c135a51c274cf230c2.jpg',
    coverFallback: null,
    tagline: 'Patience, sacrifice, and a bond that refuses to fade.',
    excerpt:
      'Rohit and Saanvi’s silent love faces family opposition and caste barriers — a moving story of endurance and choosing love despite the cost.',
    inkittUrl: null
  },
  {
    slug: 'the-blade-code',
    route: '/the-blade-code',
    view: 'the-blade-code',
    css: '/css/blade-code.css',
    title: 'The Blade Code',
    genre: 'Crime Thriller · Action',
    filterGroup: 'crime',
    year: '2025',
    chapters: 16,
    featured: false,
    cover: 'https://cdn-gcs.inkitt.com/vertical_storycovers/506ff4d27d41ac89999fdb7bcf735847.jpg',
    coverFallback: null,
    tagline: 'When the law fails, the code stands.',
    excerpt:
      'In the ruthless lands of Seema, three childhood friends rise from street survivors to feared legends, enforcing their own ruthless code of justice.',
    inkittUrl: null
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
    title: 'First Notes on The Deep End',
    category: 'Updates',
    tags: ['Upcoming', 'Supernatural', 'Behind the Scenes'],
    date: 'December 09, 2026',
    readTime: '3 min read',
    featured: false,
    cover: '/images/mine_.webp',
    excerpt:
      'A glimpse into my upcoming supernatural mystery — why it is the most atmospheric story I have attempted yet.',
    content: [
      'The Deep End has been living in notebooks, voice memos, and late-night scene cards for nearly a year. Unlike my grounded thrillers, it leans straight into memory as a haunting force.',
      'I wanted to direct every chapter like a wide-angle shot: long silences, drifting water, sound design carrying tension before any character speaks a warning.',
      'More chapter teasers, character dossiers, and the release window will land here on the journal first. If you want early word, drop a note through the contact page.'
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
  stories,
  blogPosts,
  blogCategories,
  blogTags,
  siteStats
};
