export interface SEOMetadata {
  title: string
  description: string
  keywords: string[]
  author: string
  canonicalUrl?: string
  openGraph: {
    title: string
    description: string
    type: string
    url?: string
    image?: string
  }
  twitter: {
    card: string
    title: string
    description: string
    image?: string
  }
  structuredData: any
}

export class SEOService {
  /**
   * Generate SEO metadata from markdown content
   */
  static generateMetadata(content: string, baseUrl?: string): SEOMetadata {
    const lines = content.split('\n')
    const title = this.extractTitle(content) || 'Untitled Document'
    const description = this.extractDescription(content)
    const keywords = this.extractKeywords(content)
    const headings = this.extractHeadings(content)
    
    return {
      title: `${title} - Markdown Previewer Pro`,
      description,
      keywords,
      author: 'Markdown Previewer Pro',
      canonicalUrl: baseUrl,
      openGraph: {
        title,
        description,
        type: 'article',
        url: baseUrl,
        image: `${baseUrl}/src/assets/images/og-image.png`
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        image: `${baseUrl}/src/assets/images/og-image.png`
      },
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        author: {
          '@type': 'Person',
          name: 'Anonymous Author'
        },
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
        articleSection: headings.length > 1 ? 'Structured Content' : 'General',
        wordCount: this.countWords(content),
        keywords: keywords.join(', ')
      }
    }
  }

  /**
   * Extract the main title from markdown content
   */
  private static extractTitle(content: string): string | null {
    const titleMatch = content.match(/^#\s+(.+)$/m)
    return titleMatch ? titleMatch[1].trim() : null
  }

  /**
   * Extract description from content (first paragraph or first few sentences)
   */
  private static extractDescription(content: string): string {
    // Remove markdown syntax and get clean text
    const cleanContent = content
      .replace(/^#{1,6}\s+.*$/gm, '') // Remove headings
      .replace(/```[\s\S]*?```/g, '') // Remove code blocks
      .replace(/`[^`]*`/g, '') // Remove inline code
      .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
      .replace(/\[.*?\]\(.*?\)/g, '') // Remove links
      .replace(/[*_~`]/g, '') // Remove formatting
      .replace(/\n+/g, ' ') // Replace line breaks
      .trim()

    // Get first meaningful paragraph
    const paragraphs = cleanContent.split(/\.\s+/)
    let description = paragraphs[0]

    // Extend if too short
    if (description.length < 100 && paragraphs.length > 1) {
      description = paragraphs.slice(0, 2).join('. ') + '.'
    }

    // Limit to 160 characters for SEO
    if (description.length > 160) {
      description = description.substring(0, 157) + '...'
    }

    return description || 'A document created with Markdown Previewer Pro'
  }

  /**
   * Extract keywords from content
   */
  private static extractKeywords(content: string): string[] {
    const words = content
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 3)

    // Count word frequency
    const wordCount: Record<string, number> = {}
    words.forEach(word => {
      wordCount[word] = (wordCount[word] || 0) + 1
    })

    // Get most frequent words as keywords
    const keywords = Object.entries(wordCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([word]) => word)
      .filter(word => !this.isStopWord(word))

    return keywords
  }

  /**
   * Extract headings structure
   */
  private static extractHeadings(content: string): string[] {
    const headings = content.match(/^#{1,6}\s+.*$/gm) || []
    return headings.map(heading => heading.replace(/^#{1,6}\s+/, '').trim())
  }

  /**
   * Count words in content
   */
  private static countWords(content: string): number {
    return content
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 0).length
  }

  /**
   * Check if word is a stop word
   */
  private static isStopWord(word: string): boolean {
    const stopWords = new Set([
      'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
      'by', 'from', 'up', 'about', 'into', 'through', 'during', 'before',
      'after', 'above', 'below', 'out', 'off', 'over', 'under', 'again',
      'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why',
      'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other',
      'some', 'such', 'only', 'own', 'same', 'than', 'too', 'very', 'can',
      'will', 'just', 'should', 'now', 'this', 'that', 'these', 'those'
    ])
    return stopWords.has(word)
  }

  /**
   * Update page metadata dynamically
   */
  static updatePageMetadata(metadata: SEOMetadata) {
    // Update title
    document.title = metadata.title

    // Update or create meta tags
    this.updateMetaTag('description', metadata.description)
    this.updateMetaTag('keywords', metadata.keywords.join(', '))
    this.updateMetaTag('author', metadata.author)

    // Open Graph tags
    this.updateMetaTag('og:title', metadata.openGraph.title, 'property')
    this.updateMetaTag('og:description', metadata.openGraph.description, 'property')
    this.updateMetaTag('og:type', metadata.openGraph.type, 'property')
    if (metadata.openGraph.url) {
      this.updateMetaTag('og:url', metadata.openGraph.url, 'property')
    }
    if (metadata.openGraph.image) {
      this.updateMetaTag('og:image', metadata.openGraph.image, 'property')
    }

    // Twitter tags
    this.updateMetaTag('twitter:card', metadata.twitter.card)
    this.updateMetaTag('twitter:title', metadata.twitter.title)
    this.updateMetaTag('twitter:description', metadata.twitter.description)
    if (metadata.twitter.image) {
      this.updateMetaTag('twitter:image', metadata.twitter.image)
    }

    // Canonical URL
    if (metadata.canonicalUrl) {
      this.updateCanonicalUrl(metadata.canonicalUrl)
    }

    // Structured data
    this.updateStructuredData(metadata.structuredData)
  }

  /**
   * Update or create a meta tag
   */
  private static updateMetaTag(name: string, content: string, attribute: string = 'name') {
    let tag = document.querySelector(`meta[${attribute}="${name}"]`)
    
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute(attribute, name)
      document.head.appendChild(tag)
    }
    
    tag.setAttribute('content', content)
  }

  /**
   * Update canonical URL
   */
  private static updateCanonicalUrl(url: string) {
    let link = document.querySelector('link[rel="canonical"]')
    
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    
    link.setAttribute('href', url)
  }

  /**
   * Update structured data
   */
  private static updateStructuredData(data: any) {
    // Remove existing structured data
    const existing = document.querySelector('script[type="application/ld+json"]#dynamic-structured-data')
    if (existing) {
      existing.remove()
    }

    // Add new structured data
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'dynamic-structured-data'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
  }
}