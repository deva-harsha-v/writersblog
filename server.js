const express = require('express');
const fs = require('fs');
const path = require('path');

const {
  author,
  storyThemes,
  stories,
  blogPosts,
  blogCategories,
  blogTags,
  siteStats
} = require('./data/siteData');
const storyDetails = require('./data/storyDetails');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory store (plus optional local file append when writable)
const contactMessages = [];
const messagesFile = path.join(__dirname, 'data', 'messages.json');

function persistMessage(entry) {
  contactMessages.unshift(entry);
  try {
    let existing = [];
    if (fs.existsSync(messagesFile)) {
      const raw = fs.readFileSync(messagesFile, 'utf8');
      existing = raw ? JSON.parse(raw) : [];
    }
    existing.unshift(entry);
    fs.writeFileSync(messagesFile, JSON.stringify(existing, null, 2), 'utf8');
  } catch (err) {
    console.warn('Contact message kept in memory only:', err.message);
  }
}

// Express Configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Shared template locals
const sharedData = {
  author,
  stories,
  blogPosts,
  blogCategories,
  blogTags,
  siteStats,
  currentYear: new Date().getFullYear(),
  isStoryPage: false,
  hideStoryDock: false,
  storyCss: null,
  pageDescription:
    'Deva Harsha Veerla — writer, storyteller, and director crafting psychological thrillers, romance, horror, crime, and sci-fi narratives.'
};

// ── Core Portfolio Routes ──
app.get('/', (req, res) => {
  res.render('index', {
    ...sharedData,
    title: 'Home',
    currentPage: 'home',
    featuredStories: stories.filter((s) => s.featured),
    latestPosts: blogPosts.slice(0, 3)
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    ...sharedData,
    title: 'About',
    currentPage: 'about',
    featuredStories: stories.filter((s) => s.featured)
  });
});

app.get('/works', (req, res) => {
  const filterGroups = [
    { id: 'all', label: 'All Works' },
    { id: 'thriller', label: 'Thriller & Mystery' },
    { id: 'romance', label: 'Romance' },
    { id: 'horror', label: 'Horror' },
    { id: 'crime', label: 'Crime & Action' },
    { id: 'scifi', label: 'Sci-Fi & Fantasy' }
  ];

  res.render('works', {
    ...sharedData,
    title: 'Works',
    currentPage: 'works',
    filterGroups,
    pageDescription: `Explore all ${stories.length} stories by Deva Harsha Veerla — complete with direct Inkitt chapter links.`
  });
});

// ── Blog / Journal Routes ──
app.get('/blog', (req, res) => {
  const activeCategory = (req.query.category || '').trim();
  const activeTag = (req.query.tag || '').trim();
  const query = (req.query.q || '').trim().toLowerCase();

  let filteredPosts = [...blogPosts];
  if (activeCategory) {
    filteredPosts = filteredPosts.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }
  if (activeTag) {
    filteredPosts = filteredPosts.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase())
    );
  }
  if (query) {
    filteredPosts = filteredPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.excerpt.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }

  res.render('blog', {
    ...sharedData,
    title: 'Journal',
    currentPage: 'blog',
    filteredPosts,
    activeCategory,
    activeTag,
    searchQuery: req.query.q || '',
    pageDescription: 'Essays, behind-the-scenes notes, and story updates from Deva Harsha Veerla.'
  });
});

app.get('/blog/:slug', (req, res) => {
  const post = blogPosts.find((p) => p.slug === req.params.slug);
  if (!post) {
    return res.status(404).render('404', {
      ...sharedData,
      title: 'Entry Not Found',
      currentPage: 'blog'
    });
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  res.render('blog-post', {
    ...sharedData,
    title: post.title,
    currentPage: 'blog',
    post,
    relatedPosts,
    pageDescription: post.excerpt
  });
});

// ── Contact Routes ──
app.get('/contact', (req, res) => {
  res.render('contact', {
    ...sharedData,
    title: 'Contact',
    currentPage: 'contact',
    formData: {},
    formErrors: {},
    formSuccess: false,
    pageDescription: 'Get in touch with Deva Harsha Veerla for collaborations, rights, screenplays, or reader notes.'
  });
});

app.post('/contact', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const subject = (req.body.subject || '').trim();
  const message = (req.body.message || '').trim();
  const website = (req.body.website || '').trim(); // honeypot

  const wantsJson =
    req.accepts(['html', 'json']) === 'json' || req.xhr || req.headers['x-requested-with'] === 'fetch';

  if (website) {
    if (wantsJson) {
      return res.json({ ok: true, message: 'Message received. Thank you for reaching out.' });
    }
    return res.render('contact', {
      ...sharedData,
      title: 'Contact',
      currentPage: 'contact',
      formData: {},
      formErrors: {},
      formSuccess: true
    });
  }

  const formErrors = {};
  if (name.length < 2) formErrors.name = 'Please enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) formErrors.email = 'Please enter a valid email address.';
  if (subject.length < 3) formErrors.subject = 'Please add a short subject line.';
  if (message.length < 15) formErrors.message = 'Please write at least 15 characters in your message.';

  if (Object.keys(formErrors).length > 0) {
    if (wantsJson) {
      return res.status(400).json({ ok: false, errors: formErrors });
    }
    return res.status(400).render('contact', {
      ...sharedData,
      title: 'Contact',
      currentPage: 'contact',
      formData: { name, email, subject, message },
      formErrors,
      formSuccess: false
    });
  }

  const entry = {
    id: `${Date.now()}`,
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString()
  };

  persistMessage(entry);
  console.log(`📩 New contact message from ${name} <${email}> — "${subject}"`);

  if (wantsJson) {
    return res.json({
      ok: true,
      message: 'Your note has been delivered. Deva will reply soon.'
    });
  }

  return res.render('contact', {
    ...sharedData,
    title: 'Contact',
    currentPage: 'contact',
    formData: {},
    formErrors: {},
    formSuccess: true
  });
});

// ── All 18 Unified Story Monograph Routes (genre-matched, NO preview switcher) ──
stories.forEach((story, idx) => {
  app.get(story.route, (req, res) => {
    const storyTheme = storyThemes[story.themeKey] || storyThemes.thriller;
    const prevStory = stories[(idx - 1 + stories.length) % stories.length];
    const nextStory = stories[(idx + 1) % stories.length];

    res.render('story-template', {
      ...sharedData,
      title: story.title,
      currentPage: 'works',
      isStoryPage: true,
      hideStoryDock: true,
      isTemplatePreview: false,
      storyCss: '/css/story-template.css',
      story,
      storyData: storyDetails[story.slug],
      storyTheme,
      prevStory,
      nextStory,
      pageDescription: story.excerpt
    });
  });
});

// ── 404 Handler ──
app.use((req, res) => {
  res.status(404).render('404', {
    ...sharedData,
    title: 'Page Not Found',
    currentPage: ''
  });
});

module.exports = app;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Writer's site running on http://localhost:${PORT}`);
  });
}
