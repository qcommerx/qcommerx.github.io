/**
 * useMeta — lightweight per-page meta tag manager
 * Updates <head> tags for SEO, Open Graph (Facebook, WhatsApp, LinkedIn),
 * Twitter/X cards, and Brazilian market targeting.
 *
 * @param {Object} meta
 * @param {string} meta.title          - Page title (shown in tab + search results)
 * @param {string} meta.description    - Short description (~155 chars)
 * @param {string} meta.url            - Canonical full URL of the page
 * @param {string} [meta.image]        - Absolute URL of OG image (1200x630 ideal)
 * @param {string} [meta.imageAlt]     - Alt text for OG image
 * @param {string} [meta.type]         - OG type: 'website' | 'article'
 * @param {string} [meta.keywords]     - Comma-separated keywords
 */
export function useMeta({
  title,
  description,
  url,
  image = 'https://www.qcommerx.com.br/assets/img/ebook-cover.jpg',
  imageAlt = 'Capa da 2ª edição: Como Registrar Sua Marca Quase Sozinho',
  imageWidth = '938',
  imageHeight = '1500',
  type = 'website',
  keywords = 'registro de marca, INPI, propriedade intelectual, marca registrada, e-book, proteção de marca, Brasil, e-INPI, 2ª edição',
  documentTitle,
  ogTitle,
  ogDescription,
  twitterTitle,
  twitterDescription,
}) {
  const siteName = 'QCommerx'
  const twitterHandle = '@qcbr'
  const resolvedOgTitle = ogTitle || title
  const resolvedOgDescription = ogDescription || description
  const resolvedTwitterTitle = twitterTitle || resolvedOgTitle
  const resolvedTwitterDescription = twitterDescription || resolvedOgDescription

  function setMeta(name, content, attr = 'name') {
    let el = document.querySelector(`meta[${attr}="${name}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, name)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }

  function setLink(rel, href) {
    let el = document.querySelector(`link[rel="${rel}"]`)
    if (!el) {
      el = document.createElement('link')
      el.setAttribute('rel', rel)
      document.head.appendChild(el)
    }
    el.setAttribute('href', href)
  }

  // ── Page Title ─────────────────────────────────────────────────────────────
  document.title = documentTitle || `${title} | ${siteName}`

  // ── Standard SEO ───────────────────────────────────────────────────────────
  setMeta('description', description)
  setMeta('keywords', keywords)
  setMeta('robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1')
  setMeta('googlebot', 'index, follow')
  setMeta('author', siteName)
  setMeta('language', 'pt-BR')
  setMeta('content-language', 'pt-BR')
  // Brazilian market geo signals
  setMeta('geo.region', 'BR')
  setMeta('geo.country', 'BR')
  setMeta('revisit-after', '7 days')
  setLink('canonical', url)
  // hreflang for Brazilian Portuguese
  setLink('alternate', url)
  document.querySelector('link[rel="alternate"]')?.setAttribute('hreflang', 'pt-BR')

  // ── Open Graph (Facebook, WhatsApp, LinkedIn, Instagram links) ─────────────
  setMeta('og:type',        type,        'property')
  setMeta('og:url',         url,         'property')
  setMeta('og:title',       resolvedOgTitle,       'property')
  setMeta('og:description', resolvedOgDescription, 'property')
  setMeta('og:image',       image,       'property')
  setMeta('og:image:alt',   imageAlt,    'property')
  setMeta('og:image:width',  String(imageWidth),  'property')
  setMeta('og:image:height', String(imageHeight), 'property')
  setMeta('og:site_name',   siteName,    'property')
  setMeta('og:locale',      'pt_BR',     'property')

  // ── Twitter / X Card ────────────────────────────────────────────────────────
  setMeta('twitter:card',        'summary_large_image')
  setMeta('twitter:site',        twitterHandle)
  setMeta('twitter:creator',     twitterHandle)
  setMeta('twitter:title',       resolvedTwitterTitle)
  setMeta('twitter:description', resolvedTwitterDescription)
  setMeta('twitter:image',       image)
  setMeta('twitter:image:alt',   imageAlt)
  setMeta('twitter:url',         url)

  // ── WhatsApp / Telegram (use OG tags + description length check) ───────────
  // WhatsApp reads og:title, og:description, og:image — already set above.
  // Keep description ≤ 200 chars for best WhatsApp display.

  // ── LinkedIn ──────────────────────────────────────────────────────────────
  // LinkedIn reads og: tags — already set above.
}
