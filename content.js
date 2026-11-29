/* ============================================================
   PRIYA HUNGUND — SITE CONTENT
   ------------------------------------------------------------
   EVERYTHING on the website is edited from this one file.
   You never need to touch index.html or anything in css/ or js/.

   See README.md for a plain-English guide.
   ============================================================ */

window.SITE = {

  /* ---------------------------------------------------------
     1. YOUR DETAILS
     --------------------------------------------------------- */
  meta: {
    /* VIDEOS: where the video files live online (Cloudflare R2).
       Paste the bucket's public address here, ending in a slash, e.g.
       'https://pub-xxxxxxxx.r2.dev/'. Every video then plays from there,
       by its file name. Leave it '' to play the copies in assets/ (on
       this Mac). Pictures, posters and captions always stay in assets/. */
    videoHost: '',
    name:     'Priya Hungund',
    role:     'Marketing · Analytics · AI',
    email:    'hungundp99@gmail.com',
    phone:    '',   /* kept off the public site on purpose (privacy); it stays on the resumes sent to recruiters */
    phoneRaw: '',
    linkedin: 'https://www.linkedin.com/in/priya-hungund-6134a922b/',
    resume:   'assets/doc/Priya-Hungund-Resume.pdf',
  },

  /* ---------------------------------------------------------
     2. HERO  —  the first screen
     ---------------------------------------------------------
     Wrap words in {curly braces} for the italic accent
     treatment. Here it carries the whole idea.
     --------------------------------------------------------- */
  hero: {
    name: 'Priya Hungund',
    roleLine: 'BUSINESS ANALYTICS · MARKETING · RESEARCH · COPYWRITING',
    /* leave headline empty and no headline renders */
    headline: [],
    sub: 'Well, hello! I’m Priya. I’ve always been curious about the why behind things: why people choose one brand over another, why certain ideas stick, and what drives business decisions. My journey through marketing brought me to business analytics, where I get to explore those questions from a different angle.',
    /* exact phrases from the introduction to highlight */
    highlight: ['the why behind things', 'business analytics'],

    /* the four numbers under the introduction. Label on top, the number
       counts up from 0 underneath. Each number lives only here:
       change Projects as you add work. */
    counters: [
      { value: 16, suffix: '+', label: 'Brands' },
      { value: 6,  suffix: '+', label: 'Agencies' },
      /* Certifications: counted from showcase.certificates automatically */
      { value: 6,  suffix: '+', label: 'Certifications', countCertificates: true },
      { value: 25, suffix: '+', label: 'Projects' },
    ],

    /* Email Me scrolls down to the contact section; it doesn't open
       the visitor's email app. */
    ctaPrimary:   { label: 'Email Me', href: '#connect' },
    ctaSecondary: { label: 'Explore my Work', href: '#work' },
    bottomLine: 'You made it this far. You might as well see what I’ve been working on.',

    /* three things I work by: they sit to the left of the introduction
       and light up one by one as it is read. Title short, line shorter. */
    principlesLabel: 'How I work',
    principles: [
      { title: 'Context is everything.', line: 'Tell me the why. The how gets easier.' },
      { title: 'Consistency compounds.', line: 'Done once is a task. Done every time is a result.' },
      { title: 'Say it clearly.',        line: 'Clear communication keeps everyone moving toward the same goal.' },
    ],

    /* Photo on the right of the landing page. Drop a JPG or PNG into
       assets/img/ and put the path here.
       e.g. photo: 'assets/img/priya.jpg'
       Leave it '' and the placeholder shows instead.                   */
    photo:    'assets/img/priya-headshot-brown-eyes.png',   /* the HD headshot with the left earring covered by her own hair and the irises recoloured to her real dark brown (measured from her original photo); nothing else edited. Earlier versions: priya-headshot-final.png, priya-headshot-hd.png, priya-headshot.png */
    photoAlt: 'Priya Hungund',
    photoCaption: '',
  },

  /* ---------------------------------------------------------
     3. A LITTLE ABOUT ME
     ---------------------------------------------------------
     `intro` is optional — leave it empty and no
     paragraph renders at all.
     --------------------------------------------------------- */
  about: {
    /* leave eyebrow empty and no label renders above the headline */
    eyebrow:  '',
    headline: 'A Little About Me',

    /* one line under the headline */
    subline: 'Plot twist: I didn’t quite end up where I started.',

    /* ---- the career roadmap ----
       One entry per stop, in order. `label` is the small purple line,
       `title` the bold heading, `text` the short description.
       `marker: 'pitch'` gives a stop the lavender dot, `'now'` the
       filled dot at the end of the road.
       `bridges` are the italic lines on the road between stops:
       always one fewer than the stops.                               */
    roadmap: {
      stops: [
        { emoji: '\uD83D\uDCC8', label: '01 \u00B7 The original plan', title: 'Banking & Finance',
          text: 'I thought I\u2019d become a financial analyst. Even started an MBA in Finance. Spoiler: that didn\u2019t last.' },
        { emoji: '\u270D\uFE0F', label: '02 \u00B7 The words got me', title: 'Writing & Advertising',
          text: 'Poems, literature and a little obsession with clever ads. I was hooked on the power of words.' },
        { emoji: '\uD83E\uDD1D', label: '03 \u00B7 My first creative pitch', title: 'Convincing My Parents', marker: 'pitch',
          text: 'I convinced my banking-background parents to let me study advertising. My first successful pitch, and probably my toughest audience.' },
        { emoji: '\uD83D\uDCBC', label: '04 \u00B7 From words to work', title: 'Mass Media & Agency Life',
          text: 'Studied advertising, interned, and became a copywriter. My first Canva portfolio even landed me two job offers.' },
        { emoji: '\uD83D\uDCCA', label: '05 \u00B7 Connecting the dots', title: 'Marketing & Business Analytics', marker: 'now',
          text: 'I went from asking why people choose brands to exploring what the data says about those choices. Now I\u2019m bringing both sides together through business analytics.' },
        { emoji: '\uD83D\uDC9C', label: '06 \u00B7 Off the clock', title: 'The Other Side of Me',
          text: 'Easily distracted by dogs, loves to thrift, loves collecting random things, and obsessed with an unreasonable amount of purple. That\u2019s pretty much me.',
          flow: true /* one continuous paragraph, not a line per sentence */ },
      ],
      /* the italic lines on the road between chapters: one fewer than stops */
      bridges: [
        'Turns out, I had other plans.',
        'Next came a slightly bigger pitch.',
        'And then, things got creative.',
        'But I was curious about more than campaigns.',
        'Turns out, the story keeps evolving.',
      ],
    },

    /* Optional paragraphs under the roadmap, above the counters.
       Empty, because the roadmap now tells the story. */
    intro: [],

    /* ---- certifications ----
       Fill in name, issuer and date for each one. A filled entry shows
       to everyone. An empty one is a placeholder card that only shows in
       preview mode (?preview), so visitors never see a blank slot.
       e.g. { name: 'Course name', issuer: 'Organisation', date: 'Month Year' } */
    certificationsTitle: 'Certifications',
    /* Coursera guided projects, exact titles from each certificate.
       verify: the certificate's own Coursera verification link. */
    certifications: [
      { name: 'Building Custom Regional Reports with Google Analytics', issuer: 'Coursera', kind: 'Guided project', date: 'Nov 2, 2026',
        verify: 'https://coursera.org/verify/4M3XZVM7RMI2' },
      { name: 'Create a Custom Marketing Analytics Dashboard in Data Studio', issuer: 'Coursera', kind: 'Guided project', date: 'Oct 28, 2026',
        verify: 'https://coursera.org/verify/LPDCFNF6W5ZA' },
      { name: 'Create an Advertising Concept Testing Study in Qualtrics', issuer: 'Coursera', kind: 'Guided project', date: 'Nov 3, 2026',
        verify: 'https://coursera.org/verify/R8LO0XKA0ZAQ' },
      { name: 'Introduction to Business Analysis Using Spreadsheets: Basics', issuer: 'Coursera', kind: 'Guided project', date: 'Nov 2, 2026',
        verify: 'https://coursera.org/verify/UJVTZ2PWAHVI' },
      { name: 'Build a Product Management Plan Framework in Trello', issuer: 'Coursera', kind: 'Guided project', date: 'Nov 2, 2026',
        verify: 'https://coursera.org/verify/E52JI62MX7WQ' },
    ],

    /* ---- full-width brand ticker ----
       speed is pixels per second. LOWER IS SLOWER. 45 is a calm
       reading pace; the loop length adjusts itself to the list. */
    ticker: {
      speed: 45,
      brands: [
        'Nestlé', 'Central Bank of India', 'Dassani Brothers', 'EZVIZ',
        'Hilton Kathmandu', 'Baggit', 'The Yarn Bazaar', 'DEI Global',
        'Neuron Energy', 'Influencer Marketing', 'Tres Apostrophe',
        'Madira Vogue', 'Nature Vox', 'DimsumBox', 'Solgrid',
        'SWEET Center WPI', 'WPI Business School',
      ],
    },
  },

  /* ---------------------------------------------------------
     MY EXPERTISE  —  sits inside About, after the story
     ---------------------------------------------------------
     Four boxes, in this order. `icon` is the small symbol beside
     the title. Add a tool or skill to `items` and it appears as a
     new line in that box; nothing else needs changing.
     --------------------------------------------------------- */
  capabilities: {
    headline: 'My Expertise',
    /* tools and items show together as one list of boxes, one per
       line, sorted shortest to longest automatically.
       Only skills backed by real project work belong here.    */
    groups: [
      { icon: '📊', title: 'Business Analytics',
        tools: ['Python', 'SQL', 'Excel', 'Tableau', 'DataRobot'],
        items: ['Flowise Agent Flows'] },
      { icon: '📣', title: 'Marketing',
        tools: ['Google Analytics', 'Data Studio'],
        items: ['A/B testing', 'Brand strategy', 'Social media management', 'Meta Ads'] },
      { icon: '🔬', title: 'Research',
        tools: ['NVivo', 'Qualtrics', 'Jamovi'],
        items: ['Qualitative research', 'Open & axial coding', 'Company-level data research'] },
      { icon: '🔎', title: 'Design & Strategy',
        tools: ['Google AI Studio', 'Canva'],
        items: ['Prompt engineering', 'Vibe coding', 'Website design', 'Logo design'] },
    ],
  },

  /* ---------------------------------------------------------
     4. EXPLORE MY WORK  —  headings and filters
     --------------------------------------------------------- */
  showcase: {
    headline: 'Explore My Work',

    /* which category is open when the page loads ('' = none) */
    openFirst: '',

    /* groupBy 'brand'  : one tile per brand, holding all its projects
       groupBy 'project': one tile per project                        */
    categories: [
      { id: 'analytics', label: 'Analytics & Projects', groupBy: 'project',
        desc: 'Data analytics, research, and business projects.' },
      { id: 'client',    label: 'Client Work',          groupBy: 'brand',
        desc: 'Projects created for real brands and clients.' },
      /* direct: opening the category shows the study itself, no tile to click */
      { id: 'research',  label: 'Research Work',        groupBy: 'project', direct: true,
        desc: 'Research studies and what they found.' },
      { id: 'spec',      label: 'Spec Ads',             groupBy: 'project',
        desc: 'Self-initiated advertising concepts created for my portfolio, rather than commissioned client work.' },
      /* type 'certificates': shows the certificate cards below, not projects */
      { id: 'certificates', label: 'Certificates',      type: 'certificates',
        desc: 'Certificates I have completed.' },
    ],

    /* CERTIFICATES  —  the fifth Explore My Work section.
       Fill in each line; an empty field shows as a placeholder.
         title   the short name shown on the card: 'Tool - what it covers'
         name    the certificate's exact official title (kept for reference
                 and read out to screen readers; not shown on the card)
         issuer  the organisation that issued it
         date    completion date or year, e.g. 'Nov 2026'
         image   a JPG or PNG of the certificate, e.g. 'assets/certs/one.jpg'
         verify  optional: the certificate's verification link
       Add or remove a { … } line to change how many show. */
    certificates: [
      { title: 'Google Analytics - Custom Regional Reports',
        name: 'Building Custom Regional Reports with Google Analytics', issuer: 'Coursera', date: 'Nov 2, 2026',
        image: 'assets/certs/google-analytics.jpg', verify: 'https://coursera.org/verify/4M3XZVM7RMI2' },
      { title: 'Data Studio - Marketing Analytics Dashboard',
        name: 'Create a Custom Marketing Analytics Dashboard in Data Studio', issuer: 'Coursera', date: 'Oct 28, 2026',
        image: 'assets/certs/data-studio.jpg', verify: 'https://coursera.org/verify/LPDCFNF6W5ZA' },
      { title: 'Qualtrics - Advertising Concept Testing',
        name: 'Create an Advertising Concept Testing Study in Qualtrics', issuer: 'Coursera', date: 'Nov 3, 2026',
        image: 'assets/certs/qualtrics.jpg', verify: 'https://coursera.org/verify/R8LO0XKA0ZAQ' },
      { title: 'Spreadsheets - Business Analysis Basics',
        name: 'Introduction to Business Analysis Using Spreadsheets: Basics', issuer: 'Coursera', date: 'Nov 2, 2026',
        image: 'assets/certs/spreadsheets.jpg', verify: 'https://coursera.org/verify/UJVTZ2PWAHVI' },
      { title: 'Trello - Product Management Plan',
        name: 'Build a Product Management Plan Framework in Trello', issuer: 'Coursera', date: 'Nov 2, 2026',
        image: 'assets/certs/trello.jpg', verify: 'https://coursera.org/verify/E52JI62MX7WQ' },
      { title: 'Canva - 3D LinkedIn Graphic Design',
        name: 'Graphic design: pop your Linkedin with 3D effect using Canva', issuer: 'Coursera', date: 'Nov 3, 2026',
        image: 'assets/certs/canva.jpg', verify: 'https://coursera.org/verify/DGIWVEWZ0QMV' },
    ],
  },

  /* ---------------------------------------------------------
     5. THE WORK
     ---------------------------------------------------------
     One entry per project. Explore My Work is built from this
     list: categories, tiles, galleries and every count.

     THE FIELDS
       category  'client' | 'analytics' | 'research' | 'spec'
       brand     Client Work groups its tiles by this. Projects
                 with the same brand share one tile.
       agency    optional, shows as "via Communicate India"
       client    the old card label; used when brand is empty
       title     the project name
       industry  small line on the tile
       context   one or two lines shown in the gallery
       images    names of images already in assets/img/work/
                 (the first one is the tile cover)
       media     everything else you add, in the order shown

     ADDING MEDIA
       media: [
         { type: 'image',     src: 'assets/work/solgrid/post-01.jpg',
           title: 'Instagram carousel', desc: '' },
         { type: 'reel',      src: 'assets/work/solgrid/reel-01.mp4',
           poster: 'assets/work/solgrid/reel-01.jpg', title: '' },
         { type: 'meta-ad',   src: 'assets/work/solgrid/ad-01.png' },
         { type: 'dashboard', src: 'assets/work/solgrid/results.png',
           title: 'Campaign performance' },
         { type: 'video',     src: '…mp4', poster: '…jpg' },
         { type: 'case-study',src: '…mp4 or …pdf' },
         { type: 'document',  src: 'assets/work/solgrid/deck.pdf' },
       ],
       Images, Meta ads and screenshots: JPG or PNG.
       Videos and Reels: MP4.
       Optional on any item: ratio: '4/5' (true shape, no cropping)
       and tag: 'Always-on' (a one-word label on the card).
       layout: 'masonry' on a project stacks tall posts without gaps.

     DRAFTS (only you can see them)
       draft: true hides a project from visitors. So does a media
       item with no src yet. Open the site with ?preview on the end
       of the address, e.g. http://127.0.0.1:8000/?preview, to see
       drafts and empty slots.

     THE WRITTEN STORY (story: { … })
       Shown above the media on a project page: facts (label/value
       pairs), lead, stats ({ big, label }), blocks and an optional
       note. A block has a label plus one of: items (a list), text,
       cards ({ sub, h, t, tags }), tags, stats or bars. mine: true
       highlights my own contribution; wide: true spans the full row.
       figure: one key image beside the opening (e.g. a poster).
       video: { src, poster, title } plays inline on the page.
       layout: 'charts' shows charts and dashboards larger.
       cover: a tile image when the media list has none.

     NOT CURRENTLY DISPLAYED
       `case` and `role` hold the written case studies from the
       earlier version. They are kept so the copy is not lost.
     --------------------------------------------------------- */
  work: [
    /* ----- SOLGRID ----- */
    /* Meta ads and static posts, in the order they were shared.
       ratio is width/height, so each post shows at its true shape.
       tag is the small purple word on the card.                    */
    {
      id: 'solgrid-static',
      category: 'client',
      /* a small italic note under the brand name, describing my part in this work */
      brandNote: 'My role: the ideation and strategy behind this work, plus the design of several creatives. The videos were edited with my team, built on concepts I developed.',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Meta ads & static posts',
      industry: 'Clean Energy',
      context: '',
      layout: 'masonry',
      showTitle: true,     // keep this heading even as SolGrid's only section
      images: [],
      alt: 'Solgrid Meta ads and static posts',
      media: [
        { type: 'image', src: 'assets/work/solgrid/01-why-choose-solgrid.webp',      ratio: '4/5',  tag: 'Always-on',
          title: 'Why Choose Solgrid Solar?' },
        { type: 'image', src: 'assets/work/solgrid/02-old-way-vs-solgrid-way.webp',  ratio: '9/16',
          title: 'Old Way vs Solgrid Way' },
        { type: 'image', src: 'assets/work/solgrid/03-ac-vs-heat-pump.webp',         ratio: '9/16',
          title: 'Traditional AC vs Solar + Heat Pump' },
        { type: 'image', src: 'assets/work/solgrid/04-myth-vs-fact.webp',            ratio: '1070/1881',
          title: 'Myth vs Fact' },
        { type: 'image', src: 'assets/work/solgrid/05-old-roof-new-roof.webp',       ratio: '4/5',
          title: 'Old Roof, Old Problems. New Roof, No Problems.' },
        { type: 'image', src: 'assets/work/solgrid/06-backup-power.webp',            ratio: '1125/2000',
          title: 'Backup Power for What Matters' },
        { type: 'image', src: 'assets/work/solgrid/07-roof-estimate.webp',           ratio: '4/5',
          title: 'Getting a Roof Estimate Doesn’t Have to Take Weeks' },
        { type: 'image', src: 'assets/work/solgrid/08-the-savings-are-still-here.png', ratio: '2024/1349',
          title: 'The Credit Changed. The Savings Are Still Here.' },
        { type: 'image', src: 'assets/work/solgrid/09-whats-your-next-home-improvement.png', ratio: '650/813',
          title: 'What’s Your Next Home Improvement?' },
      ],
    },

    /* Educational Posts: Instagram carousels, one entry per post.
       Each post opens on its own page (its own link) and shows its
       slides in order as one carousel. The first slide is the cover.
       To add a carousel, copy one post, give it a new id, title and
       its slides in order. desc is the short line under the title.   */
    {
      id: 'solgrid-educational',
      category: 'client',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Educational Posts',
      industry: 'Clean Energy',
      context: '',
      layout: 'masonry',
      showTitle: true,
      images: [],
      alt: 'Solgrid educational Instagram carousels',
      media: [],
      posts: [
        {
          id: 'everything-your-home-needs',
          title: 'Everything Your Home Needs',
          desc: '',
          slides: [
            { src: 'assets/work/solgrid/educational/everything-your-home-needs/01.png', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/everything-your-home-needs/02.png', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/everything-your-home-needs/03.png', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/everything-your-home-needs/04.webp', ratio: '4/5' },
          ],
        },
        {
          id: 'smart-3-0',
          title: 'SMART 3.0',
          desc: '',
          slides: [
            { src: 'assets/work/solgrid/educational/smart-3-0/01.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/smart-3-0/02.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/smart-3-0/03.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/smart-3-0/04.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/smart-3-0/05.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/smart-3-0/06.png', ratio: '4/5' },
          ],
        },
        {
          id: 'what-changes-with-solgrid',
          title: 'What Changes with Solgrid',
          desc: '',
          slides: [
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/01.webp', ratio: '4/5' },
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/02.png', ratio: '1070/1350' },
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/03.png', ratio: '1070/1350' },
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/04.png', ratio: '1070/1350' },
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/05.webp', ratio: '1070/1350' },
            { src: 'assets/work/solgrid/educational/what-changes-with-solgrid/06.png', ratio: '4/5' },
          ],
        },
      ],
    },

    /* Reels / Videos: one entry per video. Each opens on its own page
       (its own link) with a full player. poster is the cover image;
       ratio is width/height ('9/16' for Reels, '16/9' for landscape);
       duration is in seconds and shows on the card. draft: true hides
       a video from visitors until it's ready.                         */
    {
      id: 'solgrid-videos',
      category: 'client',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Reels / Videos',
      industry: 'Clean Energy',
      context: '',
      layout: 'masonry',
      showTitle: true,
      images: [],
      alt: 'Solgrid Reels and videos',
      media: [],
      videos: [
        {
          id: 'dealer-video',
          title: 'Dealer Video',
          desc: '',
          src: 'assets/work/solgrid/videos/01-dealer-video.mp4',
          poster: 'assets/work/solgrid/videos/posters/01-dealer-video.jpg',
          ratio: '9/16',
          duration: 82.4,
        },
        {
          id: 'customer-testimonial',
          title: 'Customer Testimonial',
          desc: '',
          src: 'assets/work/solgrid/videos/02-customer-testimonial.mp4',
          poster: 'assets/work/solgrid/videos/posters/02-customer-testimonial.jpg',
          ratio: '9/16',
          duration: 32.6,
        },
        {
          id: 'smart-3-0-video',
          title: 'SMART 3.0',
          desc: '',
          src: 'assets/work/solgrid/videos/03-smart-3-0.mp4',
          poster: 'assets/work/solgrid/videos/posters/03-smart-3-0.jpg',
          ratio: '9/16',
          duration: 15.7,
        },
        {
          id: 'net-metering',
          title: 'Net Metering',
          desc: '',
          src: 'assets/work/solgrid/videos/04-net-metering.mp4',
          poster: 'assets/work/solgrid/videos/posters/04-net-metering.jpg',
          ratio: '9/16',
          duration: 19.5,
        },
        {
          id: 'instant-roof-estimate',
          title: 'Instant Roof Estimate',
          desc: '',
          src: 'assets/work/solgrid/videos/05-instant-roof-estimate.mp4',
          poster: 'assets/work/solgrid/videos/posters/05-instant-roof-estimate.jpg',
          ratio: '9/16',
          duration: 16.2,
        },
        {
          id: 'before-and-after-solgrid',
          title: 'Before and After Solgrid',
          desc: '',
          src: 'assets/work/solgrid/videos/06-before-and-after-solgrid.mp4',
          poster: 'assets/work/solgrid/videos/posters/06-before-and-after-solgrid.jpg',
          ratio: '9/16',
          duration: 14.8,
        },
        {
          id: 'roofing-estimate',
          title: 'Roofing Estimate',
          desc: '',
          src: 'assets/work/solgrid/videos/07-roofing-estimate.mp4',
          poster: 'assets/work/solgrid/videos/posters/07-roofing-estimate.jpg',
          ratio: '9/16',
          duration: 30.0,
        },
        {
          id: 'fun-crew-reel',
          title: 'Fun Crew Reel',
          desc: '',
          src: 'assets/work/solgrid/videos/08-fun-crew-reel.mp4',
          poster: 'assets/work/solgrid/videos/posters/08-fun-crew-reel.jpg',
          ratio: '9/16',
          duration: 12.9,
        },
        {
          id: 'switch-to-solar',
          title: 'Switch to Solar',
          desc: '',
          src: 'assets/work/solgrid/videos/09-switch-to-solar.mp4',
          poster: 'assets/work/solgrid/videos/posters/09-switch-to-solar.jpg',
          ratio: '9/16',
          duration: 5,
        },
        {
          id: 'solar-estimate-in-2-steps',
          title: 'Get a Solar Estimate in Just 2 Steps',
          desc: '',
          src: 'assets/work/solgrid/videos/10-solar-estimate-in-2-steps.mp4',
          poster: 'assets/work/solgrid/videos/posters/10-solar-estimate-in-2-steps.jpg',
          ratio: '9/16',
          duration: 5,
        },
      ],
    },

    /* Marketing Collateral & Resources: documents, presentations,
       newsletters, guides, training modules, door hangers, lawn signs.
       notes : text-only entries (shown as a card, nothing to open) for
               work whose files stay private.
       posts : each one opens on its own page and is read page by page.
               kind is the small label on the card (Newsletter, Document,
               Presentation, Training module, Door hanger, Lawn sign…);
               group puts it under a small heading (Lawn signs, Door
               hangers…); unit is 'page', 'slide', 'side' or 'design';
               sides names the pages instead (['Front', 'Back']). cover is
               a smaller copy of the first page for the card. Pages are
               listed in order.                                            */
    {
      id: 'solgrid-collateral',
      category: 'client',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Marketing Collateral & Resources',
      industry: 'Clean Energy',
      context: '',
      layout: 'uniform',   // every card the same size; each design fits whole inside it
      showTitle: true,
      images: [],
      alt: 'Solgrid marketing collateral and resources',
      media: [],
      notes: [
        {
          title: 'Internal Best Practices & Training',
          label: 'My contribution',
          note: 'Internal material, so the documents themselves are not shown.',
          /* each point: a short heading (h), the line itself (t) and an icon:
             research, training, analysis, calendar or brand */
          points: [
            { icon: 'research', h: 'Best-practice research',
              t: 'Researched Solgrid\u2019s internal best practices in depth, speaking with team members to understand each process.' },
            { icon: 'training', h: 'Training module',
              t: 'Designed and developed a comprehensive training module covering solar, HVAC, roofing and battery solutions, including the sales team pitch.' },
            { icon: 'analysis', h: 'Competitor analysis',
              t: 'Conducted competitor analysis and documented government incentives and rebates.' },
            { icon: 'calendar', h: 'Social media calendar',
              t: 'Planned the social media calendar three months ahead, with references, content ideas, captions and creative direction for the editor.' },
            { icon: 'brand', h: 'Vehicle branding',
              t: 'Designed branding stickers for vehicles.' },
          ],
        },
      ],
      posts: [
        {
          id: 'sales-best-practice-newsletter',
          title: 'Sales Best Practice Newsletter',
          kind: 'Newsletter',
          group: 'Newsletters & documents',
          unit: 'page',
          desc: '',
          cover: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/01.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/02.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/03.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/04.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/05.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/06.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/07.png', ratio: '2000/2823' },
            { src: 'assets/work/solgrid/collateral/sales-best-practice-newsletter/08.png', ratio: '2000/2823' },
          ],
        },
        {
          id: 'home-improvement-contract',
          title: 'Home Improvement Contract \u2014 Cash Purchase',
          kind: 'Document',
          group: 'Newsletters & documents',
          unit: 'page',
          desc: '',
          cover: 'assets/work/solgrid/collateral/home-improvement-contract/cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/01.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/02.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/03.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/04.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/05.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/06.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/07.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/08.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/09.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/10.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/11.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/12.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/13.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/14.png', ratio: '2000/2588' },
            { src: 'assets/work/solgrid/collateral/home-improvement-contract/15.png', ratio: '2000/2588' },
          ],
        },
        {
          id: 'lawn-sign-savings-start-with-solar',
          title: 'Savings Start with Solar',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/01-savings-start-with-solar.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/01-savings-start-with-solar.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-this-home-runs-on-solar',
          title: 'This Home Runs on Solar',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/02-this-home-runs-on-solar.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/02-this-home-runs-on-solar.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-solar-just-moved-in',
          title: 'Solar Just Moved In!',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/03-solar-just-moved-in.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/03-solar-just-moved-in.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-your-neighbor-just-went-solar',
          title: 'Your Neighbor Just Went Solar',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/04-your-neighbor-just-went-solar.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/04-your-neighbor-just-went-solar.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-go-solar-today',
          title: 'Go Solar Today for a Greener Tomorrow',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/05-go-solar-today.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/05-go-solar-today.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-another-home-powered-by-solgrid',
          title: 'Another Home Powered by Solgrid',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/06-another-home-powered-by-solgrid.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/06-another-home-powered-by-solgrid.png', ratio: '4/3' } ],
        },
        {
          id: 'lawn-sign-this-home-runs-on-sunshine',
          title: 'This Home Runs on Sunshine',
          kind: 'Lawn sign',
          group: 'Lawn signs',
          unit: 'design',
          desc: '',
          cover: 'assets/work/solgrid/collateral/lawn-signs/07-this-home-runs-on-sunshine.cover.png',
          slides: [ { src: 'assets/work/solgrid/collateral/lawn-signs/07-this-home-runs-on-sunshine.png', ratio: '4/3' } ],
        },
        {
          id: 'door-hanger-helping-homeowners-save-more',
          title: 'Helping Homeowners Save More!',
          kind: 'Door hanger',
          group: 'Door hangers',
          unit: 'side',
          sides: ['Front', 'Back'],   // names the pages instead of "page 1 of 2"
          desc: '',
          cover: 'assets/work/solgrid/collateral/door-hangers/01-helping-homeowners-save-more.cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/door-hangers/01-helping-homeowners-save-more-front.png', ratio: '773/2000' },
            { src: 'assets/work/solgrid/collateral/door-hangers/01-helping-homeowners-save-more-back.png', ratio: '773/2000' },
          ],
        },
        {
          id: 'door-hanger-stop-renting-electricity',
          title: 'Stop Renting Electricity!',
          kind: 'Door hanger',
          group: 'Door hangers',
          unit: 'side',
          sides: ['Front', 'Back'],   // names the pages instead of "page 1 of 2"
          desc: '',
          cover: 'assets/work/solgrid/collateral/door-hangers/02-stop-renting-electricity.cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/door-hangers/02-stop-renting-electricity-front.png', ratio: '773/2000' },
            { src: 'assets/work/solgrid/collateral/door-hangers/02-stop-renting-electricity-back.png', ratio: '773/2000' },
          ],
        },
        {
          id: 'door-hanger-serving-homeowners-across-massachusetts',
          title: 'Serving Homeowners Across Massachusetts',
          kind: 'Door hanger',
          group: 'Door hangers',
          unit: 'side',
          sides: ['Front', 'Back'],   // names the pages instead of "page 1 of 2"
          desc: '',
          cover: 'assets/work/solgrid/collateral/door-hangers/03-serving-homeowners-across-massachusetts.cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/door-hangers/03-serving-homeowners-across-massachusetts-front.png', ratio: '773/2000' },
            { src: 'assets/work/solgrid/collateral/door-hangers/03-serving-homeowners-across-massachusetts-back.png', ratio: '773/2000' },
          ],
        },
        {
          id: 'door-hanger-a-home-near-you-just-went-solar',
          title: 'A Home Near You Just Went Solar',
          kind: 'Door hanger',
          group: 'Door hangers',
          unit: 'side',
          sides: ['Front', 'Back'],   // names the pages instead of "page 1 of 2"
          desc: '',
          cover: 'assets/work/solgrid/collateral/door-hangers/04-a-home-near-you-just-went-solar.cover.png',
          slides: [
            { src: 'assets/work/solgrid/collateral/door-hangers/04-a-home-near-you-just-went-solar-front.png', ratio: '773/2000' },
            { src: 'assets/work/solgrid/collateral/door-hangers/04-a-home-near-you-just-went-solar-back.png', ratio: '773/2000' },
          ],
        },
      ],
    },

    /* Website Improvements · Before & After. layout 'beforeafter':
       each pair is one numbered row (text, then Before and After).
       tasks are the small boxes under "What I worked on"; icon is one of
       copy, image, nav, pages, brand, research.                        */
    {
      id: 'solgrid-website',
      category: 'client',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Website Improvements · Before & After',
      industry: 'Clean Energy',
      layout: 'beforeafter',
      showTitle: true,
      images: [],
      media: [],
      context: 'Made Solgrid’s website clearer and easier for homeowners to understand: structure, service pages and copy.',
      role: 'With Solgrid’s website manager, who handled the build and back end',
      link: { href: 'https://www.mysolgrid.com/', label: 'Visit mysolgrid.com' },
      pairs: [
        { title: 'Structure & navigation',
          text: 'Proposed a clearer structure so homeowners find the right service without repeated, confusing menus.',
          before: { src: 'assets/work/solgrid/website/before-homepage.jpg', ratio: '2000/1128' },
          after:  { src: 'assets/work/solgrid/website/after-homepage.png',  ratio: '1440/900' } },
        { title: 'A page for every service',
          text: 'Solar, Roofing and HVAC each have their own page, with FAQs that answer that service’s questions.',
          before: { src: 'assets/work/solgrid/website/before-services.jpg', ratio: '1600/904' },
          after:  { src: 'assets/work/solgrid/website/after-services.webp', ratio: '2000/1033' } },
        { title: 'Homeowner-friendly copy',
          text: 'Reworded technical, salesy lines into plain, supportive language: “Still not convinced?” became “We’ll Help You Make the Right Choice.”',
          before: { src: 'assets/work/solgrid/website/before-faq.jpg',      ratio: '1600/930' },
          after:  { src: 'assets/work/solgrid/website/after-contact.webp',  ratio: '2000/1136' } },
      ],
      goal: 'position Solgrid as a transparent, direct-to-consumer (D2C) solar company that educates homeowners.',
      tasks: [
        { icon: 'copy', label: 'Copywriting' },
        { icon: 'image', label: 'Images' },
        { icon: 'nav', label: 'Navigation ideas' },
        { icon: 'pages', label: 'Page structure' },
        { icon: 'brand', label: 'Brand consistency' },
        { icon: 'research', label: 'Research' },
      ],
      fullLink: { href: 'https://www.mysolgrid.com/', label: 'See the full website I worked on at mysolgrid.com' },
    },

    /* Instagram Analytics & Lead Generation. layout 'analytics':
       cards are published pieces with their Instagram numbers; findings
       are the one-glance analysis; totals sit along the bottom.
       Only aggregated numbers here: never names, handles or messages.  */
    {
      id: 'solgrid-instagram',
      category: 'client',
      brand: 'Solgrid Solar',
      client: 'Solgrid Solar',
      title: 'Instagram Analytics & Lead Generation',
      industry: 'Clean Energy',
      layout: 'analytics',
      showTitle: true,
      images: [],
      media: [],
      context: 'The Meta ads and Instagram content I created and published for Solgrid from June to August, and how people responded.',
      cards: [
        { kind: 'Reel', title: '30% Federal Tax Credit', views: '1,656', src: 'assets/work/solgrid/instagram/tax.jpg', ratio: '296/525',
          stats: ['556 viewers', '33 likes'], note: 'Collaboration with two partner accounts' },
        { kind: 'Reel', title: 'Close More Deals', views: '1,123', src: 'assets/work/solgrid/instagram/deals.jpg', ratio: '296/525',
          stats: ['676 viewers', '12s avg watch', '7 shares'] },
        { kind: 'Post', title: 'Why Choose Solgrid Solar?', views: '902', src: 'assets/work/solgrid/01-why-choose-solgrid.webp', ratio: '4/5',
          stats: ['34 profile visits', '75% non-followers'] },
        { kind: 'Reel', title: 'Net Meter?', views: '491', src: 'assets/work/solgrid/instagram/netmeter.jpg', ratio: '296/525',
          stats: ['326 viewers', '2 saves', '2 shares'] },
        { kind: 'Reel', title: '$500 Bill to $300 Credit', views: '364', src: 'assets/work/solgrid/instagram/bill500.jpg', ratio: '296/525',
          stats: ['254 viewers', '1 new follow'] },
      ],
      /* period is the small label on a finding; totalsLabel names the
         row along the bottom. They are two different reporting periods. */
      findings: [
        { big: '2K', small: 'of 3,430 views', title: 'Reels carried the reach', period: '30-Day Snapshot',
          text: 'Reels drew more views than posts and Stories combined.', source: 'Account insights' },
        { big: '75%', title: 'It reached new people',
          text: 'of viewers of “Why Choose Solgrid Solar?” didn’t follow the account yet.', source: 'Post insights' },
        { big: '12s', title: 'Storytelling held attention',
          text: 'average watch on Close More Deals, the longest of any Reel (others 3–6s).', source: 'Reel insights' },
        { big: '6', title: 'Interest became inquiries',
          text: 'homeowners filled out the Instagram form to learn more.', source: 'Instagram lead forms' },
      ],
      totalsLabel: 'Best Month',
      totals: [
        { big: '13.5K', label: 'views' },
        { big: '+20', label: 'new followers' },
        { big: '10', label: 'posts & Reels published' },
      ],
      tasks: ['Ad & post design', 'Captions', 'Meta ads', 'Content calendar', 'Publishing'],
      fine: 'Inquiries are form submissions Instagram labeled as leads, not qualified leads or sales. The 30% Federal Tax Credit Reel was a collaboration, so its reach was shared.',
    },

    /* ----- AGENCY & CLIENT WORK ----- */
    {
      id: 'grinch',
      title: 'Be a Grinch and Smile',
      client: 'DEI Global',
      brand: 'DEI Global',
      year: '2023',
      category: 'client',
      featured: true,
      descriptor: 'Full Christmas campaign — social, reel, print and OOH',
      images: ['grinch-02', 'grinch-03', 'grinch-04', 'grinch-05', 'grinch-06', 'grinch-01'],
      alt: 'Be a Grinch and Smile Christmas campaign for DEI Global',
      industry: 'Photography & Imaging',
      context: 'Full Christmas campaign — social, reel, print and OOH',
      media: [],
      role: '',
      case: {
        challenge: 'A global imaging company for theme parks and resorts needed Christmas awareness — in a season where every brand is already shouting about joy.',
        approach: 'I inverted the villain. Our Grinch doesn’t steal Christmas; he steals your moments — and locks them in tiny frames. That one reframe turned a photography service into a character with a motive.',
        thinking: { type: 'creative', text: '“We are the Grinch, stealing your moments with your loved ones and locking them up in tiny frames.” That line does the whole strategic job in one sentence: it explains the service, owns the season, and is funny. I built the rollout from it — four social executions, a reel script with a four-scene arc ending on the dog holding a ‘Merry Christmas’ board, and print and billboard adaptations.' },
        outcome: 'A complete campaign — umbrella thought, social calendar, video treatment, and traditional media — from a single reframe of a familiar character.',
      },
    },
    {
      id: 'ezviz',
      title: 'Ezviz Smart Home Security',
      client: 'Communicate India',
      brand: 'EZVIZ',
      agency: 'Communicate India',
      year: '2024',
      category: 'client',
      featured: true,
      descriptor: 'Four-part feature series for a security camera launch',
      images: ['ezviz-01', 'ezviz-02', 'ezviz-03', 'ezviz-04'],
      alt: 'Ezviz smart home security camera social campaign',
      industry: 'Smart Home Security',
      context: 'Four-part feature series for a security camera launch',
      media: [],
      role: '',
      case: {
        challenge: 'Introduce a security camera by its features, without sounding like a spec sheet.',
        approach: 'Lead with the anxiety the product removes, not the megapixels it has. Four executions, each taking one feature and translating it into a moment of relief.',
        thinking: { type: 'creative', text: 'Security is an emotional purchase disguised as a technical one. The feature is the proof, never the promise.' },
        outcome: 'A four-part series in a consistent voice, part of campaign work that contributed to up to 40% higher post engagement across B2C clients.',
      },
    },
    {
      id: 'cbi',
      title: 'Central Bank of India',
      client: 'Communicate India',
      brand: 'Central Bank of India',
      agency: 'Communicate India',
      year: '2024',
      category: 'client',
      featured: false,
      descriptor: 'Banking BAU, taglines and a Women’s Day topical',
      images: ['cbi-01', 'cbi-02', 'cbi-03', 'cbi-04'],
      alt: 'Central Bank of India social media and brand communication',
      industry: 'Banking',
      context: 'Banking BAU, taglines and a Women’s Day topical',
      media: [],
      role: '',
      case: {
        challenge: 'Keep a heritage banking brand present and human in a feed full of fintech.',
        approach: 'Consistent brand messaging and taglines across channels, plus topical work — including Women’s Day — that earned attention without borrowing someone else’s moment cynically.',
        thinking: { type: 'creative', text: 'Banking communication fails when it sounds like a policy document. The fix isn’t to be clever, it’s to be plain — say what the product does for a person, in the words they’d use.' },
        outcome: 'Brand messaging and taglines delivered consistently across multiple channels, with topical posts extending reach beyond the usual audience.',
      },
    },
    {
      id: 'neuron',
      /* out of Client Work: only one creative is available. The brand
         stays in the ticker. draft keeps it visible in ?preview only. */
      draft: true,
      title: 'Neuron Energy',
      client: 'Communicate India',
      brand: 'Neuron Energy',
      agency: 'Communicate India',
      year: '2024',
      category: 'client',
      featured: false,
      descriptor: 'Positioning a lithium-ion battery brand around conscious choice',
      images: ['neuron-01'],
      alt: 'Neuron Energy sustainable lithium-ion battery brand advertisement',
      industry: 'EV & Energy Storage',
      context: 'Positioning a lithium-ion battery brand around conscious choice',
      media: [],
      role: '',
      case: {
        challenge: 'Neuron Energy makes lithium-ion batteries for two-wheelers, EVs and energy storage. Batteries are a commodity purchase; sustainability claims are everywhere and largely ignored.',
        approach: 'Position Neuron as the brand behind a conscious, planet-forward choice — not the battery itself, but the decision the rider is making by choosing it.',
        thinking: { type: 'creative', text: 'Nobody feels anything about a battery. They feel something about the kind of person they are when they choose it. So the ad isn’t about the cell chemistry — it’s about a greener ride and a smarter tomorrow, with the product as the proof.' },
        outcome: 'A brand ad positioning Neuron as a driving force behind sustainable mobility rather than a component supplier.',
      },
    },
    {
      id: 'nestle-ogilvy',
      title: 'Nestl\u00E9 Toddler Nutrition',
      client: 'Ogilvy & Mather',
      brand: 'Nestl\u00E9',
      agency: 'Ogilvy & Mather',
      year: '2023',
      category: 'client',
      featured: false,
      descriptor: 'Client servicing: competitor analysis, consumer research and planning support',
      images: [],
      alt: 'Ogilvy client servicing work for Nestl\u00E9 toddler nutrition',
      industry: 'FMCG / Nutrition',
      context: 'Client servicing: competitor analysis, consumer research and planning support',
      media: [],
      story: {
        facts: [
          ['Role', 'Client Servicing Intern'],
          ['Agency', 'Ogilvy & Mather'],
          ['Audience', 'Mothers of toddlers'],
        ],
        lead: 'As a Client Servicing Intern, still in training, I supported the account team in the early research and planning stages for a Nestl\u00E9 toddler-drink brand whose main audience was mothers.',
        blocks: [
          { label: 'My contribution', mine: true, wide: true, items: [
            'Researched competing toddler-drink brands, their products and how they marketed themselves.',
            'Helped build the questions the research team asked mothers: what they wanted to know, what worried them and what information would help.',
            'Sat in on focus group discussions, recording which participant raised which insight and organizing the findings for the team.',
            'Summarized consumer insights that fed into concept cards, the starting ideas for campaigns.',
            'Researched helpful article topics for the brand\u2019s website, and contributed to early ideas and planning for a WhatsApp chatbot answering mothers\u2019 nutrition and recipe questions.',
            'Suggested ideas for social media posts.',
          ] },
        ],
        note: 'Original client materials are not shown.',
      },
    },
    {
      id: 'sweet',
      title: 'WPI SWEET Center Identity',
      client: 'Worcester Polytechnic Institute',
      brand: 'WPI SWEET Center',
      year: '2026',
      category: 'client',
      featured: true,
      descriptor: 'Logo redesign (approved) and a poster system',
      images: ['sweet-02', 'sweet-04', 'sweet-03', 'sweet-01'],
      alt: 'WPI SWEET Center logo redesign and poster system',
      industry: 'Higher Education',
      context: 'Logo redesign (approved) and a poster system',
      media: [],
      role: '',
      case: {
        challenge: 'The SWEET Center helps WPI students and staff build effective, equitable teamwork skills — but its logo said none of that.',
        approach: 'I redesigned the mark around what the center actually stands for: collaboration, equitable teamwork, collective problem-solving. Then I built a poster system around it for drop-in hours and appointments.',
        thinking: { type: 'creative', text: 'A support service’s identity has one job — make an anxious student feel like walking in is normal. That means warmth before cleverness, and clarity above all: what it is, when it’s open, how to book.' },
        outcome: 'A redesigned logo approved by the center’s manager, plus a set of posters covering drop-in hours, services and appointment booking.',
      },
    },

    /* ----- ANALYTICS & PROJECTS ----- */
    /* story: the project write-up shown above the visuals (js/work.js → storyHTML).
       Every project follows one structure, scannable in 15–20 seconds:
         kind     'Team project · 3 members' or 'Individual project'
         status   optional chip, e.g. 'In progress'
         lead     the description, about 35–50 words
         results  { stats: [{ big, label, sub }], items: [key findings] }
         did      What I did: up to three bullets, my own contribution only
         tools    Tools & technologies (software), shown as outlined tags
         methods  Methods & expertise, shown as soft tags
         video    optional, played on the page under "Project output";
                  captions: a .vtt file shown in a bar under the video
         blocks   optional extras (e.g. supporting assignments)
       media: the one or two visuals under "Project output". They open full
       size in the viewer on the same page. layout 'compact' keeps them small. */
    {
      id: 'marketplace',
      title: 'Marketplace Simulation',
      client: 'Marketing strategy simulation',
      year: '2025',
      category: 'analytics',
      featured: true,
      descriptor: 'Team result: $5M+ cumulative net profit, 2nd of four firms, three awards',
      images: [],
      alt: 'Marketplace strategic marketing simulation',
      industry: 'Marketing Strategy',
      context: 'Team result: $5M+ cumulative net profit, 2nd of four firms, three awards',
      media: [],   /* no preview picture for this project */
      story: {
        lead: 'A bicycle company simulation where our team made decisions on pricing, products, customer segments and advertising.',
        did: [
          'Contributed to quarterly marketing and pricing decisions.',
          'Helped develop strategy maps and supported decisions with market research.',
        ],
        tools: ['Marketplace Simulation'],
        methods: ['Segmentation', 'Positioning', 'Pricing', 'Competitive Analysis', 'Balanced Scorecard'],
      },
    },
    {
      id: 'curriculum-ai',
      title: 'Curriculum AI Expert System',
      client: 'AI chatbot prototype',
      year: '2025',
      category: 'analytics',
      featured: true,
      descriptor: 'A prototype AI adviser that answers curriculum questions from official program data',
      images: [],
      cover: 'assets/work/analytics/curriculum-ai/demo-poster.jpg',
      alt: 'Curriculum AI expert system: an AI course adviser prototype',
      industry: 'Higher Education · AI',
      context: 'A prototype AI adviser that answers curriculum questions from official program data',
      layout: 'charts',
      media: [
        { type: 'image', src: 'assets/work/analytics/curriculum-ai/flow.png', ratio: '1600/899', tag: 'Diagram',
          title: 'How the AI Curriculum Advisor works' },
      ],
      story: {
        lead: 'Built a chatbot prototype that answers common WPI curriculum questions using official program information.',
        did: [
          'Researched common student questions and information needs.',
          'Contributed to ideation, data analysis and chatbot structure.',
        ],
        tools: ['Gemini', 'SQLite', 'VS Code'],
        methods: ['LLMs', 'Prompt Engineering', 'AI Agents'],
        /* the demo sits beside the flow diagram, the same size */
        video: { src: 'assets/work/analytics/curriculum-ai/demo.mp4',
                 poster: 'assets/work/analytics/curriculum-ai/demo-poster.jpg',
                 captions: 'assets/work/analytics/curriculum-ai/demo-captions.vtt', ratio: '1452/968', pair: true },
      },
    },
    {
      id: 'kbye',
      title: 'AI Response Studio',   /* formerly K by TM Comeback Generator */
      client: 'Personal project',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'An interactive conversational AI prototype built in Google AI Studio',
      images: [],
      alt: 'AI Response Studio, a conversational AI prototype built in Google AI Studio',
      industry: 'AI Prototyping',
      context: 'An interactive conversational AI prototype built in Google AI Studio',
      media: [],
      /* the live app in Google AI Studio; the button sits under the
         description and opens in a new tab */
      link: { href: 'https://aistudio.google.com/apps/drive/1Au-gi8OK3JHYeYtEo6eiQv1cEcoiOnfU?fullscreenApplet=true&showAssistant=true&showPreview=true',
              label: 'Try AI Response Studio' },
      story: {
        lead: 'An interactive conversational AI prototype that generates witty, multilingual responses through prompt engineering, interactive filters and audio playback.',
        did: [
          'Designed the interface and built interactive features.',
          'Refined responses through prompt testing and iteration.',
        ],
        tools: ['Google AI Studio'],
        methods: ['Prompt Engineering', 'AI Prototyping', 'Vibe Coding', 'UI/UX', 'Testing'],
      },
    },
    {
      id: 'tfl',
      title: 'London Bike Rental Demand Analysis',
      tileTitle: 'Tableau Dashboards',   /* the name on the selection tile; the project page keeps the full title */
      client: 'Business intelligence',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'Tableau dashboards, forecasting and regression on 17,415 hourly rental records',
      images: [],
      alt: 'London bike rental demand Tableau dashboards',
      industry: 'Transport & Mobility',
      context: 'Tableau dashboards, forecasting and regression on 17,415 hourly rental records',
      layout: 'compact',
      mediaTitle: 'Project output: the Tableau dashboards (team work)',
      media: [
        { type: 'dashboard', src: 'assets/work/analytics/tfl/dashboard-hourly.png', ratio: '1284/820', tag: 'Operational',
          title: 'Operational dashboard: hourly demand by weekday', desc: 'For the teams that move bikes: commuter peaks at 8–9 AM and 5–6 PM.' },
        { type: 'dashboard', src: 'assets/work/analytics/tfl/dashboard-seasonal.png', ratio: '1290/818', tag: 'Strategic',
          title: 'Strategic dashboard: demand by weekday and season', desc: 'For planning: weekday rentals run higher; spring and summer lead.' },
      ],
      story: {
        brief: [
          { label: 'Dataset', text: '17,415 hourly bike rental records from London, covering 2015–2017.' },
          { label: 'Business problem', text: 'Analyze rental demand patterns to understand when and under what conditions demand changes, helping inform operations and resource allocation.' },
        ],
        did: [
          'Sourced the datasets considered by the team, with the team selecting my proposed dataset.',
          'Contributed to dashboard development and analysis.',
        ],
        tools: ['Tableau'],
        methods: ['Business Intelligence', 'Forecasting', 'Demand Analysis'],
      },
    },
    {
      id: 'yelp',
      title: 'Yelp Coffee Shop Analytics',
      tileTitle: 'Predictive Modeling',   /* the name on the selection tile; the project page keeps the full title */
      client: 'Machine learning classification',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'A model that flags underperforming coffee shops, with advice owners can act on',
      images: [],
      alt: 'Yelp coffee shop machine learning classification project',
      industry: 'Hospitality & F&B',
      context: 'A model that flags underperforming coffee shops, with advice owners can act on',
      layout: 'charts',
      media: [
        { type: 'dashboard', src: 'assets/work/analytics/yelp/confusion-matrix.png', ratio: '1600/899', tag: 'Model output',
          title: 'Model performance: confusion matrix', desc: '298 of 330 bottom-tier shops identified.' },
        { type: 'image', src: 'assets/work/analytics/yelp/leakage.png', ratio: '1600/899', tag: 'My part',
          title: 'Leakage risk: what predicts versus what an owner can change', desc: 'The risk and leakage analysis I led.' },
      ],
      story: {
        brief: [
          { label: 'Dataset', text: '4,226 coffee shops from Yelp.' },
          { label: 'Business problem', text: 'Use machine learning to identify underperforming shops, understand the factors behind their performance and recommend improvements to owners.' },
        ],
        did: [
          'Led risk and data leakage analysis.',
          'Evaluated predictive signals against actionable business factors.',
          'Interpreted model results and wrote managerial recommendations.',
        ],
        results: {
          label: 'Model results',
          stats: [
            { big: '0.878', label: 'AUC', sub: 'Best model: Elastic-Net classifier' },
            { big: '90.3%', label: 'of bottom-tier shops identified' },
            { big: '69.3%', label: 'precision' },
          ],
        },
        tools: ['DataRobot'],
        methods: ['Classification', 'Feature Engineering', 'Statistical Analysis', 'Model Evaluation'],
      },
    },
    {
      id: 'used-car',
      title: 'Used Car Price Prediction Analysis',
      tileTitle: 'Prediction Analysis',   /* the name on the selection tile; the project page keeps the full title */
      client: 'Data preparation & regression',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'Data preparation and a regression model that explains about 88% of resale price variation',
      images: [],
      alt: 'Used car price prediction analysis in Python',
      industry: 'Automotive · Pricing',
      context: 'Data preparation and a regression model that explains about 88% of resale price variation',
      layout: 'charts',
      media: [
        { type: 'dashboard', src: 'assets/work/analytics/used-car/correlation-heatmap.png', ratio: '1500/1348', tag: 'Python output',
          title: 'Correlation heatmap', desc: 'Engine size and year of manufacture move most with price.' },
        { type: 'dashboard', src: 'assets/work/analytics/used-car/feature-impact.png', ratio: '1600/899', tag: 'Analysis',
          title: 'Feature impact: strong versus weak price drivers', desc: 'Correlation of each feature with price.' },
      ],
      story: {
        brief: [ { label: 'Type', text: 'Individual project' }, { label: 'Dataset', text: '10,000 vehicles' } ],
        lead: 'Built a regression model to predict used car prices using data from 10,000 vehicles.',
        did: [
          'Cleaned the data, including missing values and outliers.',
          'Engineered features and trained a linear regression model.',
          'Evaluated accuracy and price drivers.',
        ],
        results: {
          label: 'Results',
          stats: [
            { big: '0.88', label: 'Test R²' },
            { big: '$791', label: 'MAE (mean absolute error)' },
            { big: '10,000', label: 'cars, 12 original variables' },
            { big: '25', label: 'model-ready features' },
          ],
        },
        tools: ['Python'],
        methods: ['Data Cleaning', 'Feature Engineering', 'Linear Regression', 'Model Evaluation', 'Data Visualization'],
      },
    },
    {
      id: 'marketing-analytics',
      title: 'Marketing Analytics',
      client: 'IMDb movie industry analysis',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'What drives a movie’s revenue and profit? An analysis of 5,438 IMDb films in Python',
      images: [],
      alt: 'IMDb movie industry analysis in Python',
      industry: 'Marketing Analytics',
      context: 'What drives a movie’s revenue and profit? An analysis of 5,438 IMDb films in Python',
      layout: 'charts',
      media: [
        { type: 'dashboard', src: 'assets/work/analytics/marketing-analytics/imdb-genre-profit.png', ratio: '890/490', tag: 'Python output',
          title: 'Average profit by genre', desc: 'Animation leads at $150.5M per film; Fantasy is the only genre with a negative average.' },
        { type: 'dashboard', src: 'assets/work/analytics/marketing-analytics/imdb-month-gross.png', ratio: '890/490', tag: 'Python output',
          title: 'Average gross revenue by release month', desc: 'May to July is the strongest window; September is the weakest month.' },
      ],
      story: {
        brief: [
          { label: 'Team', text: 'Team of two' },
          { label: 'Dataset', text: '5,438 IMDb films.' },
          { label: 'Business problem', text: 'Understand how genre, audience ratings and release season relate to film profitability.' },
        ],
        did: [
          'Analyzed profit patterns across genres, ratings and release seasons.',
          'Tested correlations and developed initial business insights.',
        ],
        results: {
          label: 'Results so far',
          stats: [
            { big: '5,438', label: 'films analyzed' },
            { big: '$150.5M', label: 'average profit per film for Animation, the highest of any genre' },
            { big: 'r = 0.58', label: 'correlation between audience votes and profit' },
          ],
        },
        tools: ['Python'],
        methods: ['Data Cleaning', 'Feature Engineering', 'Descriptive Statistics', 'Correlation Analysis', 'Data Visualization'],
      },
    },
    {
      id: 'marketing-research',
      title: 'Marketing Research',
      client: 'Transitioning into a New Culture',
      year: '2026',
      category: 'analytics',
      featured: false,
      descriptor: 'Transitioning into a New Culture: a qualitative study of international students at WPI',
      images: [],
      cover: 'assets/work/analytics/marketing-research/final-video-poster.jpg',
      alt: 'Marketing research study on international students transitioning to WPI',
      industry: 'Qualitative Research',
      context: 'Transitioning into a New Culture: a qualitative study of international students at WPI',
      layout: 'charts',
      media: [
      ],
      story: {
        brief: [
          { label: 'Research topic', text: 'How international students adjust to life in the US and at WPI.' },
        ],
        did: [
          'Conducted interviews and transcribed them.',
          'Coded interview data and analyzed themes using NVivo.',
        ],
        results: {
          label: 'Team results',
          stats: [
            { big: '8', label: 'interviews' },
            { big: '10', label: 'themes' },
            { big: '12', label: 'recommendations' },
          ],
        },
        tools: ['NVivo'],
        methods: ['Qualitative Research', 'Interviewing', 'Open Coding', 'Axial Coding', 'Thematic Analysis', 'Video Editing', 'Video Production', 'Creative Ideation'],
        video: { src: 'assets/work/analytics/marketing-research/final-video.mp4',
                 poster: 'assets/work/analytics/marketing-research/final-video-poster.jpg',
                 title: 'Final video.', desc: 'Made as a team. I shaped the creative concept and worked on the recording and edit.' },
      },
    },

    /* ----- SPEC ADS ----- */
    {
      id: 'adidas',
      title: 'Gravity-Defying Sneakers',
      client: 'Adidas — spec',
      year: '2023',
      category: 'spec',
      featured: true,
      descriptor: 'Four executions for a shoe that lets you walk on ceilings',
      images: ['adidas-01', 'adidas-02', 'adidas-03', 'adidas-04'],
      alt: 'Adidas gravity defying sneakers spec advertising campaign',
      industry: 'Sportswear',
      context: 'Four executions for a shoe that lets you walk on ceilings',
      media: [],
      role: '',
      case: {
        challenge: 'Sell a shoe that lets you walk on walls and ceilings.',
        approach: 'Don’t explain the product. Show the world that exists once it’s real.',
        thinking: { type: 'creative', text: 'An absurd brief is a gift — the only wrong answer is a literal one. Four executions, each finding a different consequence of gravity becoming optional. “Confusing Newton 101” does more work than any feature line could.' },
        outcome: 'The set that opens the Writer Coaster portfolio — the portfolio that generated three job offers.',
      },
    },
    {
      id: 'ola',
      title: 'Ola Carpool Launch',
      client: 'Ola — spec',
      year: '2023',
      category: 'spec',
      featured: true,
      descriptor: 'Umbrella thought plus a four-slide social rollout',
      images: ['ola-02', 'ola-03', 'ola-04', 'ola-05', 'ola-01'],
      alt: 'Ola carpool launch campaign umbrella thought and social posts',
      industry: 'Mobility',
      context: 'Umbrella thought plus a four-slide social rollout',
      media: [],
      role: '',
      case: {
        challenge: 'Announce a carpooling service in a market where sharing a ride with a stranger is a compromise, not a feature.',
        approach: 'Build an umbrella thought first, then let the social rollout carry it across four slides.',
        thinking: { type: 'creative', text: 'Carpooling is usually sold on price, which frames it as the cheap option. Reframe it as the obvious option — fewer cars, shared cost, same journey — and the saving becomes a bonus instead of a concession.' },
        outcome: 'A complete launch concept: umbrella thought, announcement and a four-slide carousel rollout.',
      },
    },
    {
      id: 'canva',
      title: 'Everything Under One Roof',
      client: 'Canva — spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Four executions on a single umbrella thought',
      images: ['canva-01', 'canva-02', 'canva-03', 'canva-04'],
      alt: 'Canva everything under one roof spec advertising campaign',
      industry: 'Design Software',
      context: 'Four executions on a single umbrella thought',
      media: [],
      role: '',
      case: {
        challenge: 'Write an ad for a tool that does almost everything — which is exactly what makes it hard to describe.',
        approach: 'One umbrella thought, four executions: everything under one roof.',
        thinking: { type: 'creative', text: 'When a product does too much, listing features is the trap. Find the single shape that holds all of them — a roof — and let each execution put something different underneath it.' },
        outcome: 'Four executions running off one strategic idea, demonstrating a campaign rather than a one-off ad.',
      },
    },
    {
      id: 'ugaoo',
      title: 'The Plant That Listens',
      client: 'Ugaoo — spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Launch ad for a plant that blooms with your mood',
      images: ['ugaoo-01'],
      alt: 'Ugaoo mood-blooming plant launch advertisement',
      industry: 'Plants & Gardening',
      context: 'Launch ad for a plant that blooms with your mood',
      media: [],
      role: '',
      case: {
        challenge: 'Launch a plant that senses how you’re feeling and blooms accordingly.',
        approach: 'Treat it as a relationship, not a product feature.',
        thinking: { type: 'creative', text: 'The magic isn’t that the plant responds. It’s that something in your house is paying attention to you — which is a much lonelier, warmer and more interesting thing to write about.' },
        outcome: 'A launch ad built on emotional truth rather than novelty.',
      },
    },
    {
      id: 'elixir',
      title: 'The Elixir Bottle',
      client: 'Spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Naming, label design and mockup',
      images: ['elixir-01', 'elixir-02'],
      alt: 'Elixir bottle label design with naming and mockup',
      industry: 'Beverage & Packaging',
      context: 'Naming, label design and mockup',
      media: [],
      role: '',
      case: {
        challenge: 'Create a label for an elixir bottle — name it, and give it magical properties.',
        approach: 'Write the name and the promise first, design the label to serve them.',
        thinking: { type: 'creative', text: 'Packaging is copywriting with a shape. The name has to do the positioning before anyone reads a word of the small print.' },
        outcome: 'A named elixir with a full label design and a product mockup.',
      },
    },
    {
      id: 'sleepyowl',
      title: 'SleepyOwl Opens in Delhi',
      client: 'SleepyOwl — spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Café launch announcement',
      images: ['sleepyowl-01'],
      alt: 'SleepyOwl cafe Delhi launch announcement advertisement',
      industry: 'Coffee & F&B',
      context: 'Café launch announcement',
      media: [],
      role: '',
      case: {
        challenge: 'Announce a new café in a city that already has a thousand.',
        approach: 'Lean into the brand’s own name and the reason anyone goes to a coffee shop in the first place.',
        thinking: { type: 'creative', text: 'A launch ad has one job — make someone want to be there. Location and opening hours are logistics; the ad has to sell the feeling of the room.' },
        outcome: 'A launch announcement built on brand voice rather than an offer.',
      },
    },
    {
      id: 'innocent',
      title: 'Innocent Packaged Water',
      client: 'Innocent — spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Product launch in an impossible category',
      images: ['innocent-01'],
      alt: 'Innocent packaged water launch advertisement',
      industry: 'Beverages',
      context: 'Product launch in an impossible category',
      media: [],
      role: '',
      case: {
        challenge: 'Promote packaged water — a product with no features — for a brand built entirely on personality.',
        approach: 'Write it in Innocent’s voice and let the tone do the differentiating.',
        thinking: { type: 'creative', text: 'When the product genuinely has nothing to say, the brand has to. This is the purest test of voice there is: same liquid as everyone else, entirely different feeling.' },
        outcome: 'A launch ad carried by tone of voice alone.',
      },
    },
    {
      id: 'show-your-work',
      title: '‘Show Your Work’ Rewritten',
      client: 'Spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Book cover rewrite and mockup',
      images: ['show-your-work-01', 'show-your-work-02'],
      alt: 'Show Your Work book cover redesign and mockup',
      industry: 'Publishing',
      context: 'Book cover rewrite and mockup',
      media: [],
      role: '',
      case: {
        challenge: 'Rewrite the cover of Austin Kleon’s ‘Show Your Work’.',
        approach: 'Treat the cover as an ad with a three-second window.',
        thinking: { type: 'creative', text: 'A book cover is a billboard you hold. Same constraint — one idea, read at a glance, from across a room.' },
        outcome: 'A rewritten cover concept with a printed mockup.',
      },
    },
    {
      id: 'durex',
      title: 'Celebrate Every Spark Safely',
      client: 'Durex — spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'A topical post in a category most brands avoid',
      images: ['durex-diwali-01'],
      alt: 'Durex Diwali topical social media post',
      industry: 'FMCG / Wellness',
      context: 'A topical post in a category most brands avoid',
      media: [],
      role: '',
      case: {
        challenge: 'Write a Diwali topical for a brand addressing a subject still treated as taboo by much of its Indian audience.',
        approach: 'Find the bridge between the festival and the product that doesn’t require a wink.',
        thinking: { type: 'creative', text: 'Diwali involves crackers, and crackers involve taking precautions. That gave me an honest parallel rather than a cheap innuendo — “Celebrate every spark safely.” The restraint is the idea.' },
        outcome: 'A topical post that earns its place in the conversation without embarrassing the brand or the audience.',
      },
    },
    {
      id: 'onam',
      title: 'Onam Topical',
      client: 'Spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'A cultural festival post built on research',
      images: ['onam-01'],
      alt: 'Onam festival topical social media post',
      industry: 'Festive / Topical',
      context: 'A cultural festival post built on research',
      media: [],
      role: '',
      case: {
        challenge: 'Create a topical post for Onam — a festival with real cultural specificity that brands routinely flatten.',
        approach: 'Research first. Onam marks the homecoming of King Mahabali, with Onasadya feasts, boat races and pookalam flower decorations, celebrating prosperity and unity.',
        thinking: { type: 'creative', text: 'Most festival posts fail because they use the decoration and ignore the meaning. Knowing the story behind Mahabali’s homecoming is what separates a post that belongs from one that’s just wearing the colors.' },
        outcome: 'A culturally grounded topical built from research rather than clip art.',
      },
    },
    {
      id: 'sunscreen',
      title: 'Sunscreen — English & Hindi',
      client: 'Spec',
      year: '2023',
      category: 'spec',
      featured: false,
      descriptor: 'Bilingual social, written twice rather than translated',
      images: ['sunscreen-01'],
      alt: 'Bilingual sunscreen social media post in English and Hindi',
      industry: 'Skincare',
      context: 'Bilingual social, written twice rather than translated',
      media: [],
      role: '',
      case: {
        challenge: 'Make a social post about sunscreen work in both English and Hindi.',
        approach: 'Write it twice. Not translate it once.',
        thinking: { type: 'creative', text: 'Translated copy always sounds translated. Wordplay doesn’t survive the trip, so each version needs its own joke, its own rhythm, and the same underlying thought.' },
        outcome: 'Two versions of the same idea, each written natively for its language.',
      },
    },

    /* ----- DRAFT PLACEHOLDERS -----
       Hidden from visitors (draft: true). Copy one, fill it in,
       and delete `draft: true` when it's ready to go live.        */
    {
      id: 'draft-client', draft: true, category: 'client',
      brand: 'New Brand', client: 'New Brand',
      title: 'New client project', industry: 'Industry',
      context: 'Placeholder for a client project. Only visible in preview mode.',
      images: [], alt: '',
      media: [
        { type: 'image',     src: '', title: 'Social media creative' },
        { type: 'reel',      src: '', title: 'Instagram Reel' },
        { type: 'meta-ad',   src: '', title: 'Meta ad creative' },
        { type: 'dashboard', src: '', title: 'Campaign performance screenshot' },
      ],
    },
    {
      id: 'draft-analytics', draft: true, category: 'analytics',
      client: 'Course or organisation',
      title: 'New analytics project', industry: 'Topic',
      context: 'Placeholder for an analytics or research project. Only visible in preview mode.',
      images: [], alt: '',
      media: [
        { type: 'dashboard', src: '', title: 'Dashboard or chart' },
        { type: 'image',     src: '', title: 'Research finding' },
        { type: 'document',  src: '', title: 'Report or deck (PDF)' },
      ],
    },
    {
      id: 'edtech-vc',
      title: 'Mapping the Emergence of the Education Technology Sector Through Venture Capital Investment',
      client: 'Research Assistant · WPI Business School',
      year: '2026',
      category: 'research',
      featured: false,
      descriptor: 'How the global EdTech sector has grown through venture capital: preliminary findings',
      images: [],
      alt: 'EdTech venture capital research: market concentration charts',
      industry: 'EdTech · Venture Capital',
      context: 'Research Assistant on a WPI Business School study of how the global EdTech sector has grown through venture capital',
      media: [],
      /* Poster-level content only, shared with the lead researcher’s
         permission. The charts are redrawn from numbers on the approved
         poster; nothing here goes beyond what the poster shows. */
      story: {
        brief: [
          { label: 'Role', text: 'Research Assistant · WPI Business School' },
        ],
        lead: 'Studying the evolution of the global EdTech industry through venture capital activity and company-level data.',
        didLabel: 'My contribution',
        did: [
          'Researched companies using PitchBook data.',
          'Categorized companies using a structured research framework.',
          'Reviewed and documented research classifications.',
        ],
        tools: ['PitchBook', 'Excel', 'Jamovi'],
        methods: ['Company Research', 'Data Categorization', 'Research Documentation'],
      },
    },
    {
      id: 'draft-research', draft: true, category: 'research',
      client: 'Course or organisation',
      title: 'New research project', industry: 'Topic',
      context: 'Placeholder for a research project. Only visible in preview mode.',
      images: [], alt: '',
      media: [
        { type: 'image',     src: '', title: 'Research finding' },
        { type: 'document',  src: '', title: 'Report or deck (PDF)' },
      ],
    },
    {
      id: 'draft-spec', draft: true, category: 'spec',
      client: 'Brand — spec',
      title: 'New spec ad', industry: 'Category',
      context: 'Placeholder for a spec ad. Only visible in preview mode.',
      images: [], alt: '',
      media: [
        { type: 'image',   src: '', title: 'Key visual' },
        { type: 'meta-ad', src: '', title: 'Meta ad version' },
        { type: 'reel',    src: '', title: 'Reel version' },
      ],
    },
  ],

/* ---------------------------------------------------------
     9. FINAL CALL TO ACTION
     --------------------------------------------------------- */
  cta: {
    eyebrow: 'OPEN TO OPPORTUNITIES',
    headline: ['Like what you see?', '{Let’s talk.}'],
    /* the two written links under the email and phone */
    links: {
      linkedin:  'LinkedIn',
      resume:    'Download Resume',
    },
    /* the small italic parting remark at the very end */
    quirkyLine: 'I have bills, businesses have problems. Maybe we can help each other out.',
  },

  /* ---------------------------------------------------------
     10. FOOTER
     --------------------------------------------------------- */
  footer: {
    nav: [
      { label: 'Home',       href: '#hero'       },
      { label: 'About',      href: '#about'      },
      { label: 'Work',       href: '#work'       },
      { label: 'Contact',    href: '#connect'    },
    ],
    legal: '© 2026 Priya Hungund. All rights reserved.',
    note: 'Built with too much care',
  },
};

/* Videos from videoHost (see meta above): any 'assets/….mp4' becomes
   videoHost + its file name. Nothing else changes. */
(function () {
  var host = (window.SITE.meta || {}).videoHost;
  if (!host) return;
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string' && /^assets\/.+\.mp4$/i.test(v)) o[k] = host + v.split('/').pop();
      else if (typeof v === 'object') walk(v);
    });
  })(window.SITE.work);
})();
