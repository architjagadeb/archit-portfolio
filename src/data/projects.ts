export interface ProjectImage {
  src: string
  alt: string
}

export interface Project {
  slug: string
  year: string
  kind: string
  name: string
  tagline: string
  summary: string
  award?: string
  /** Wrap words in ** to make them bold. */
  points: string[]
  stack: string[]
  images: ProjectImage[]
  links: { label: string; href: string }[]
}

/** Shown in this order on the home page. Each one also gets a page at /work/<slug>. */
export const PROJECTS: Project[] = [
  {
    slug: 'pl-dashboard',
    year: '2026',
    kind: 'Data & ML',
    name: 'PL-Dashboard',
    tagline: 'Who’s the next Haaland?',
    summary:
      'Pick a Premier League star and see which young players put up the most similar numbers this season.',
    points: [
      'Finds young players whose numbers look most like a star’s, comparing **7 per-90 statistics** within the same position.',
      'Forecasts the next three gameweeks for **minutes, expected goals and expected assists**, the three of seven targets where the model beat a simple baseline.',
      'Has two modes: **Fan** explains a player’s season in plain sentences, and **Scout** adds percentiles, filters, forecasts and a shortlist.',
      'Never gives a player an overall rating. Every ranking uses **one statistic you can name**.',
    ],
    stack: ['Python', 'scikit-learn', 'FastAPI', 'SQLite', 'React', 'TypeScript'],
    images: [
      {
        src: '/projects/pl-dashboard-next.jpg',
        alt: 'The “Who’s the next Haaland?” page, listing the nearest young players',
      },
      { src: '/projects/pl-dashboard-player.jpg', alt: 'Erling Haaland’s player page' },
      {
        src: '/projects/pl-dashboard-compare.jpg',
        alt: 'Haaland and Calvert-Lewin compared side by side',
      },
      { src: '/projects/pl-dashboard-leaders.jpg', alt: 'The goals scored leaderboard' },
    ],
    links: [
      { label: 'Live site', href: 'https://pl-player-dashboard.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/architjagadeb/PL-Dashboard' },
    ],
  },
  {
    slug: 'chai-pe-charcha',
    year: '2026',
    kind: '3D web',
    name: 'Chai Pe Charcha',
    tagline: 'A 3D chai stall full of cartoon netas',
    summary:
      'Tap anyone at the stall for a joke, debate the vegetable seller, or ride an auto from Kashmir to Kanyakumari.',
    points: [
      'A political parody set at a roadside tapri, with **seven cartoon politicians**. Their lines were all written for the site, and none are real quotes.',
      'An auto ride through **seven Indian cities**, each with its own landmark, weather and story.',
      'A vegetable seller who **argues back**. AI writes one short reply to your point and picks the hand-written joke that fits best.',
      'The street, stall and cities were modelled in **Blender with Python scripts**. The lighting is worked out ahead of time, so the browser has less to do.',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'Blender', 'Python', 'Groq API', 'Redis'],
    images: [
      { src: '/projects/chai-tapri.jpg', alt: 'The chai stall at night, with cartoon politicians on the benches' },
      { src: '/projects/chai-srinagar.jpg', alt: 'The auto ride passing a snowy Dal Lake in Srinagar' },
      { src: '/projects/chai-mumbai.jpg', alt: 'The auto ride passing the Gateway of India in the rain' },
      { src: '/projects/chai-debate.jpg', alt: 'A debate with the vegetable seller at his cart' },
      { src: '/projects/chai-rain.jpg', alt: 'The chai stall on a rainy evening' },
    ],
    links: [
      { label: 'Live site', href: 'https://thechaipecharcha.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/architjagadeb/ChaiPeCharcha' },
    ],
  },
  {
    slug: 'daily-assistant',
    year: '2026',
    kind: 'AI agent',
    name: 'Daily Assistant',
    tagline: 'A bot that emails me my day',
    summary:
      'Every morning it sends me the news with notes on my health and spending. In the evening it asks how my day went.',
    points: [
      'Sends one short **morning email** with the headlines and notes on my health and spending logs.',
      'Emails me again in the evening. I reply in plain words, like **“Coffee 120, slept 7hrs”**.',
      'Uses **Llama 3.3 on Groq** to turn that reply into data, and saves it for the next morning’s email.',
      'Shares its news, health and finance tools over **MCP**, so other AI assistants can use them too.',
    ],
    stack: ['Python', 'Groq API', 'FastMCP', 'Gmail'],
    images: [{ src: '/projects/bot.jpg', alt: 'A morning digest email with news, health and finance' }],
    links: [{ label: 'GitHub', href: 'https://github.com/architjagadeb/daily-assistant' }],
  },
  {
    slug: 'barwars',
    year: '2025',
    kind: 'Voice AI',
    name: 'BarWars',
    tagline: 'Rap battles with AI voices',
    summary: 'Pick a style, write your bars, hear an AI voice perform them, and vote for a winner.',
    award: '4th place, Murf AI Coding Challenge 2025',
    points: [
      'Turns the lyrics you write into speech with **three AI voices** from Murf AI.',
      'Has four battle styles: **Roast, Funny, Aggressive and Freestyle**.',
      'Includes a **spectator mode** for people who only want to vote and comment.',
      'Uses a small **Node.js server** to stream the audio from Murf AI to the page.',
    ],
    stack: ['JavaScript', 'Node.js', 'Murf AI', 'HTML', 'CSS'],
    images: [{ src: '/projects/barwars.jpg', alt: 'The BarWars home page' }],
    links: [{ label: 'GitHub', href: 'https://github.com/architjagadeb/BarWars' }],
  },
]
