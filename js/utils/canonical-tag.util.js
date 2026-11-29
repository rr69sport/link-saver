/**
 * @type {{ match: string[], tag: string }[]}
 */
const KNOWN_DOMAIN_TAGS = [
  { match: ['youtube.com', 'youtu.be'], tag: 'YouTube' },
  { match: ['linkedin.com', 'lnkd.in'], tag: 'LinkedIn' },
  { match: ['twitch.tv'], tag: 'Twitch' },
  { match: ['github.com', 'github.io'], tag: 'GitHub' },
  { match: ['gitlab.com'], tag: 'GitLab' },
  { match: ['x.com', 'twitter.com', 't.co'], tag: 'X' },
  { match: ['instagram.com'], tag: 'Instagram' },
  { match: ['facebook.com', 'fb.com'], tag: 'Facebook' },
  { match: ['reddit.com', 'redd.it'], tag: 'Reddit' },
  { match: ['stackoverflow.com'], tag: 'Stack Overflow' },
  { match: ['wikipedia.org'], tag: 'Wikipedia' },
  { match: ['developer.mozilla.org'], tag: 'MDN' },
  { match: ['npmjs.com'], tag: 'npm' },
  { match: ['medium.com'], tag: 'Medium' },
  { match: ['dev.to'], tag: 'DEV' },
  { match: ['notion.so', 'notion.site'], tag: 'Notion' },
  { match: ['figma.com'], tag: 'Figma' },
  { match: ['spotify.com'], tag: 'Spotify' },
  { match: ['netflix.com'], tag: 'Netflix' },
  { match: ['discord.com', 'discord.gg'], tag: 'Discord' },
  { match: ['tiktok.com'], tag: 'TikTok' },
  { match: ['whatsapp.com'], tag: 'WhatsApp' },
  { match: ['telegram.org', 't.me'], tag: 'Telegram' },
  { match: ['codepen.io'], tag: 'CodePen' },
  { match: ['vercel.com'], tag: 'Vercel' },
  { match: ['netlify.com'], tag: 'Netlify' }
]

const MULTI_PART_TLDS = new Set(['com', 'net', 'org', 'edu', 'gov', 'co'])

/**
 * Check if a hostname is a domain or one of its subdomains
 *
 * @param {string} hostname
 * @param {string} domain
 * @returns {boolean}
 */
const matchesDomain = (hostname, domain) => hostname === domain || hostname.endsWith(`.${domain}`)

/**
 * Build a readable label from the main domain of an unmapped hostname
 *
 * @param {string} hostname
 * @returns {string}
 */
const formatFallbackLabel = (hostname) => {
  if (hostname === 'localhost' || /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
    return hostname === 'localhost' ? 'Localhost' : hostname
  }

  const parts = hostname.split('.').filter(Boolean)
  if (parts.length === 0) return 'Otros'
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1)
  }

  let labelIndex = parts.length - 2
  if (parts.length >= 3 && parts[parts.length - 1].length === 2 && MULTI_PART_TLDS.has(parts[parts.length - 2])) {
    labelIndex = parts.length - 3
  }

  const rawLabel = parts[Math.max(0, labelIndex)]
  return rawLabel
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Get the canonical tag of a URL
 *
 * @param {string} url
 * @returns {string}
 *
 * ```js
 * getCanonicalTag('https://www.youtube.com/watch?v=1'): 'YouTube'
 * getCanonicalTag('not a url'): 'Otros'
 * ```
 */
const getCanonicalTag = (url) => {
  try {
    const { hostname } = new URL(url)
    const cleanHost = hostname.toLowerCase().replace(/^www\./, '')

    if (/^(?:[a-z0-9-]+\.)*google\.[a-z.]+$/.test(cleanHost)) {
      return 'Google'
    }
    if (/^(?:[a-z0-9-]+\.)*amazon\.[a-z.]+$/.test(cleanHost)) {
      return 'Amazon'
    }
    if (/^(?:[a-z0-9-]+\.)*mercadolibre\.[a-z.]+$/.test(cleanHost)) {
      return 'Mercado Libre'
    }

    for (const entry of KNOWN_DOMAIN_TAGS) {
      if (entry.match.some((domain) => matchesDomain(cleanHost, domain))) {
        return entry.tag
      }
    }

    return formatFallbackLabel(cleanHost)
  } catch {
    return 'Otros'
  }
}

/**
 * Get the sorted unique canonical tags of a list of links
 *
 * @param {import('../types/types.js').LinkItemType[]} items
 * @returns {string[]}
 */
const extractUniqueTags = (items) => {
  const tags = new Set(items.map((item) => getCanonicalTag(item.link)))
  return [...tags].sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }))
}

export { getCanonicalTag, extractUniqueTags }
