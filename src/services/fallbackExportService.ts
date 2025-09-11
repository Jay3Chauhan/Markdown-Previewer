/**
 * Fallback export service that doesn't rely on external libraries
 * Used when the main export service fails
 */
export class FallbackExportService {
  static generateFilename(extension: string, title?: string): string {
    const timestamp = new Date().toISOString().slice(0, 16).replace(/[:-]/g, '')
    const baseName = title || 'markdown-document'
    return `${baseName}-${timestamp}.${extension}`
  }

  static extractTitleFromContent(content: string): string {
    const lines = content.split('\n')
    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('#')) {
        return trimmed.replace(/^#+\s*/, '').trim() || 'document'
      }
    }
    return 'document'
  }

  static downloadFile(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.style.display = 'none'
    
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Clean up
    setTimeout(() => URL.revokeObjectURL(url), 100)
  }

  static exportAsMarkdown(content: string, filename?: string) {
    const title = this.extractTitleFromContent(content)
    const finalFilename = filename || this.generateFilename('md', title)
    this.downloadFile(content, finalFilename, 'text/markdown')
  }

  static exportAsHTML(markdownContent: string, htmlContent: string, filename?: string) {
    const title = this.extractTitleFromContent(markdownContent)
    const finalFilename = filename || this.generateFilename('html', title)
    
    const fullHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <meta name="generator" content="Markdown Previewer Pro">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 2rem auto;
            padding: 2rem;
            color: #333;
            background: #fff;
        }
        
        h1, h2, h3, h4, h5, h6 {
            margin-top: 2rem;
            margin-bottom: 1rem;
            font-weight: 600;
        }
        
        h1 { font-size: 2rem; border-bottom: 1px solid #eee; padding-bottom: 0.3rem; }
        h2 { font-size: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 0.3rem; }
        h3 { font-size: 1.25rem; }
        h4 { font-size: 1rem; }
        
        p { margin: 1rem 0; }
        
        code {
            background: #f4f4f4;
            padding: 0.125rem 0.25rem;
            border-radius: 0.25rem;
            font-family: 'Monaco', 'Menlo', 'Consolas', monospace;
            font-size: 0.875em;
        }
        
        pre {
            background: #f4f4f4;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
            margin: 1rem 0;
        }
        
        pre code {
            background: none;
            padding: 0;
        }
        
        blockquote {
            border-left: 4px solid #3498db;
            padding-left: 1rem;
            margin: 1rem 0;
            color: #666;
            font-style: italic;
        }
        
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 1rem 0;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 0.5rem;
            text-align: left;
        }
        
        th {
            background: #f8f9fa;
            font-weight: 600;
        }
        
        ul, ol {
            padding-left: 2rem;
            margin: 1rem 0;
        }
        
        li {
            margin: 0.25rem 0;
        }
        
        a {
            color: #3498db;
            text-decoration: none;
        }
        
        a:hover {
            text-decoration: underline;
        }
        
        img {
            max-width: 100%;
            height: auto;
            border-radius: 0.5rem;
        }
        
        @media print {
            body {
                max-width: none;
                margin: 0;
                padding: 1rem;
            }
        }
    </style>
</head>
<body>
    ${htmlContent}
</body>
</html>`
    
    this.downloadFile(fullHTML, finalFilename, 'text/html')
  }

  static exportAsText(content: string, filename?: string) {
    const title = this.extractTitleFromContent(content)
    const finalFilename = filename || this.generateFilename('txt', title)
    
    // Convert markdown to plain text
    const plainText = content
      .replace(/^#{1,6}\s+/gm, '') // Remove headers
      .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
      .replace(/\*(.*?)\*/g, '$1') // Remove italic
      .replace(/~~(.*?)~~/g, '$1') // Remove strikethrough
      .replace(/`(.*?)`/g, '$1') // Remove inline code
      .replace(/```[\s\S]*?```/g, '') // Remove code blocks
      .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links, keep text
      .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
      .replace(/^\s*[-\*\+]\s+/gm, '• ') // Convert lists to bullets
      .replace(/^\s*\d+\.\s+/gm, '• ') // Convert numbered lists to bullets
      .replace(/^\s*>\s+/gm, '') // Remove blockquotes
      .replace(/\|.*\|/g, '') // Remove tables
      .replace(/^\s*-{3,}\s*$/gm, '---') // Convert horizontal rules
      .replace(/\n{3,}/g, '\n\n') // Normalize line breaks
      .trim()
    
    this.downloadFile(plainText, finalFilename, 'text/plain')
  }

  static exportAsJSON(content: string, metadata: any = {}, filename?: string) {
    const title = this.extractTitleFromContent(content)
    const finalFilename = filename || this.generateFilename('json', title)
    
    const data = {
      title,
      content,
      createdAt: new Date().toISOString(),
      metadata: {
        wordCount: content.split(/\s+/).length,
        characterCount: content.length,
        lineCount: content.split('\n').length,
        ...metadata
      }
    }
    
    const jsonString = JSON.stringify(data, null, 2)
    this.downloadFile(jsonString, finalFilename, 'application/json')
  }

  static async copyToClipboard(text: string): Promise<void> {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text)
        return
      } catch (err) {
        console.warn('Clipboard API failed, falling back to execCommand')
      }
    }
    
    // Fallback for older browsers or non-secure contexts
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.left = '-999999px'
    textArea.style.top = '-999999px'
    textArea.style.opacity = '0'
    
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    
    try {
      const successful = document.execCommand('copy')
      if (!successful) {
        throw new Error('execCommand failed')
      }
    } catch (err) {
      throw new Error('Failed to copy to clipboard')
    } finally {
      document.body.removeChild(textArea)
    }
  }

  // Print functionality as alternative to PDF
  static printDocument() {
    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      throw new Error('Could not open print window')
    }

    const previewElement = document.getElementById('markdown-preview')
    if (!previewElement) {
      throw new Error('Preview element not found')
    }

    const title = this.extractTitleFromContent(previewElement.textContent || '')
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print: ${title}</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: none;
            margin: 0;
            padding: 1rem;
          }
          
          h1, h2, h3, h4, h5, h6 {
            page-break-after: avoid;
            margin-top: 1.5rem;
            margin-bottom: 0.5rem;
          }
          
          p, ul, ol {
            page-break-inside: avoid;
          }
          
          pre {
            page-break-inside: avoid;
            background: #f4f4f4;
            padding: 1rem;
            border-radius: 0.25rem;
          }
          
          table {
            page-break-inside: avoid;
            border-collapse: collapse;
            width: 100%;
          }
          
          th, td {
            border: 1px solid #ddd;
            padding: 0.5rem;
            text-align: left;
          }
          
          th {
            background: #f8f9fa;
          }
          
          @page {
            margin: 1in;
          }
        </style>
      </head>
      <body>
        ${previewElement.innerHTML}
      </body>
      </html>
    `)
    
    printWindow.document.close()
    printWindow.focus()
    
    setTimeout(() => {
      printWindow.print()
      printWindow.close()
    }, 250)
  }
}