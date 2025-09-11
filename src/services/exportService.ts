import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { FallbackExportService } from './fallbackExportService'

export class ExportService {
  static generateFilename(extension: string, title?: string): string {
    const timestamp = new Date().toISOString().slice(0, 16).replace(/[:-]/g, '')
    const baseName = title || 'markdown-document'
    return `${baseName}-${timestamp}.${extension}`
  }

  static extractTitleFromContent(content: string): string {
    // Extract first heading as title
    const lines = content.split('\n')
    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('#')) {
        return trimmed.replace(/^#+\s*/, '').trim() || 'document'
      }
    }
    return 'document'
  }

  static exportAsMarkdown(content: string, filename?: string) {
    try {
      const title = this.extractTitleFromContent(content)
      const finalFilename = filename || this.generateFilename('md', title)
      
      const blob = new Blob([content], { type: 'text/markdown' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = finalFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      URL.revokeObjectURL(url)
    } catch (error) {
      console.warn('Main export failed, using fallback:', error)
      FallbackExportService.exportAsMarkdown(content, filename)
    }
  }

  static exportAsHTML(markdownContent: string, htmlContent: string, filename?: string) {
    try {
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
            margin: 0 auto;
            padding: 2rem;
            color: #333;
            background: #fff;
        }
        
        @media (prefers-color-scheme: dark) {
            body {
                background: #1a1a1a;
                color: #e5e5e5;
            }
            
            code {
                background: #2a2a2a !important;
            }
            
            pre {
                background: #2a2a2a !important;
            }
            
            th {
                background: #2a2a2a !important;
            }
            
            blockquote {
                color: #999 !important;
            }
        }
        
        code {
            background: #f4f4f4;
            padding: 0.125rem 0.25rem;
            border-radius: 0.25rem;
            font-family: 'Monaco', 'Menlo', monospace;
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
            border-left: 4px solid #e74c3c;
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
        
        h1, h2 {
            border-bottom: 1px solid #eee;
            padding-bottom: 0.3rem;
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

      const blob = new Blob([fullHTML], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = finalFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      URL.revokeObjectURL(url)
    } catch (error) {
      console.warn('Main export failed, using fallback:', error)
      FallbackExportService.exportAsHTML(markdownContent, htmlContent, filename)
    }
  }

  static async exportAsPDF(elementId: string, filename?: string) {
    try {
      const element = document.getElementById(elementId)
      if (!element) {
        console.error(`Element with ID '${elementId}' not found`)
        throw new Error(`Preview element with ID '${elementId}' not found`)
      }

      // Extract title for filename
      const titleElement = element.querySelector('h1, h2, h3')
      const title = titleElement?.textContent?.trim() || 'document'
      const finalFilename = filename || this.generateFilename('pdf', title)
      
      console.log('Starting PDF generation...')
      
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
        height: element.scrollHeight,
        windowHeight: element.scrollHeight,
      })

      console.log('Canvas generated, creating PDF...')

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgAspectRatio = canvas.width / canvas.height
      const pdfAspectRatio = pdfWidth / pdfHeight

      let imgWidth, imgHeight
      if (imgAspectRatio > pdfAspectRatio) {
        imgWidth = pdfWidth
        imgHeight = pdfWidth / imgAspectRatio
      } else {
        imgHeight = pdfHeight
        imgWidth = pdfHeight * imgAspectRatio
      }

      const x = (pdfWidth - imgWidth) / 2
      const y = (pdfHeight - imgHeight) / 2

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight)
      pdf.save(finalFilename)
      
      console.log('PDF generated successfully')
    } catch (error) {
      console.error('PDF export failed:', error)
      // Offer print as fallback
      console.warn('PDF generation failed, offering print as alternative')
      throw new Error(`PDF export failed. You can try using your browser's print function instead. Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  static exportAsText(content: string, filename?: string) {
    try {
      // Remove markdown formatting to create plain text
      const title = this.extractTitleFromContent(content)
      const finalFilename = filename || this.generateFilename('txt', title)
      
      const plainText = content
        .replace(/^#{1,6}\s+/gm, '') // Remove headers
        .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
        .replace(/\*(.*?)\*/g, '$1') // Remove italic
        .replace(/`(.*?)`/g, '$1') // Remove inline code
        .replace(/```[\s\S]*?```/g, '') // Remove code blocks
        .replace(/\[(.*?)\]\(.*?\)/g, '$1') // Remove links, keep text
        .replace(/!\[.*?\]\(.*?\)/g, '') // Remove images
        .replace(/^\s*[-\*\+]\s+/gm, '• ') // Convert lists to bullets
        .replace(/^\s*\d+\.\s+/gm, '• ') // Convert numbered lists to bullets
        .replace(/^\s*>\s+/gm, '') // Remove blockquotes
        .replace(/\n{3,}/g, '\n\n') // Normalize line breaks
      
      const blob = new Blob([plainText], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = finalFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      URL.revokeObjectURL(url)
    } catch (error) {
      console.warn('Main export failed, using fallback:', error)
      FallbackExportService.exportAsText(content, filename)
    }
  }

  static async copyToClipboard(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text)
    } catch (error) {
      console.warn('Clipboard API failed, using fallback:', error)
      return FallbackExportService.copyToClipboard(text)
    }
  }

  static async copyAsHTML(htmlContent: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(htmlContent)
    } catch (error) {
      console.warn('Clipboard API failed, using fallback:', error)
      return FallbackExportService.copyToClipboard(htmlContent)
    }
  }

  // Export as JSON with metadata
  static exportAsJSON(content: string, metadata: any = {}, filename?: string) {
    try {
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
      const blob = new Blob([jsonString], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = finalFilename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      URL.revokeObjectURL(url)
    } catch (error) {
      console.warn('Main export failed, using fallback:', error)
      FallbackExportService.exportAsJSON(content, metadata, filename)
    }
  }

  // Print as alternative to PDF
  static printDocument() {
    try {
      FallbackExportService.printDocument()
    } catch (error) {
      console.error('Print failed:', error)
      throw new Error('Print functionality not available')
    }
  }
}