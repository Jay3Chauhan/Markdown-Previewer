import React, { useState, useEffect } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { X } from '@phosphor-icons/react'
import { useSettings } from '@/contexts/SettingsContext'

interface TocItem {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  content: string
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [tocItems, setTocItems] = useState<TocItem[]>([])
  const { layoutSettings, updateLayoutSettings } = useSettings()

  useEffect(() => {
    const lines = content.split('\n')
    const items: TocItem[] = []
    
    lines.forEach((line, index) => {
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/)
      if (headingMatch) {
        const level = headingMatch[1].length
        const text = headingMatch[2].trim()
        const id = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .trim()
        
        items.push({ id: `heading-${index}-${id}`, text, level })
      }
    })
    
    setTocItems(items)
  }, [content])

  const scrollToHeading = (id: string) => {
    // Try to find the heading in the preview
    const previewElement = document.getElementById('markdown-preview')
    if (previewElement) {
      const headings = previewElement.querySelectorAll('h1, h2, h3, h4, h5, h6')
      const targetHeading = Array.from(headings).find(heading => {
        const headingText = heading.textContent?.toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .trim()
        return id.includes(headingText || '')
      })
      
      if (targetHeading) {
        targetHeading.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  if (!layoutSettings.showToc) {
    return null
  }

  return (
    <div className="w-64 border-r bg-card flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="text-sm font-semibold">Table of Contents</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => updateLayoutSettings({ showToc: false })}
        >
          <X size={16} />
        </Button>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4">
          {tocItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No headings found. Add some headings to your markdown to see them here.
            </p>
          ) : (
            <nav className="space-y-1">
              {tocItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => scrollToHeading(item.id)}
                  className="block w-full text-left text-sm hover:text-primary transition-colors"
                  style={{ 
                    paddingLeft: `${(item.level - 1) * 12}px`,
                    fontSize: Math.max(12, 14 - (item.level - 1) * 1) + 'px'
                  }}
                >
                  {item.text}
                </button>
              ))}
            </nav>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}