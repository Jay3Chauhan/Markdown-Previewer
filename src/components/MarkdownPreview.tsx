import React, { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeRaw from 'rehype-raw'
import { ScrollArea } from '@/components/ui/scroll-area'

interface MarkdownPreviewProps {
  content: string
  onHtmlChange?: (html: string) => void
}

export function MarkdownPreview({ content, onHtmlChange }: MarkdownPreviewProps) {
  const [htmlContent, setHtmlContent] = useState('')

  useEffect(() => {
    // We'll extract the HTML from the rendered markdown
    // This is a workaround since react-markdown doesn't directly expose HTML
    const timer = setTimeout(() => {
      const previewElement = document.getElementById('markdown-preview')
      if (previewElement && onHtmlChange) {
        onHtmlChange(previewElement.innerHTML)
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [content, onHtmlChange])

  const components = {
    // Custom link component to open external links in new tab
    a: ({ href, children, ...props }: any) => {
      const isExternal = href && (href.startsWith('http') || href.startsWith('https'))
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          {...props}
        >
          {children}
        </a>
      )
    },
    
    // Custom checkbox component for task lists
    input: ({ type, checked, ...props }: any) => {
      if (type === 'checkbox') {
        return (
          <input
            type="checkbox"
            checked={checked}
            disabled
            className="mr-2"
            {...props}
          />
        )
      }
      return <input type={type} {...props} />
    },

    // Custom code block component
    code: ({ node, inline, className, children, ...props }: any) => {
      const match = /language-(\w+)/.exec(className || '')
      return !inline && match ? (
        <pre className={className} {...props}>
          <code className={className}>{children}</code>
        </pre>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      )
    },
  }

  return (
    <ScrollArea className="h-full">
      <div 
        id="markdown-preview" 
        className="markdown-preview p-6 max-w-none prose prose-slate dark:prose-invert"
      >
        {content.trim() ? (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeRaw]}
            components={components}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <div className="text-muted-foreground text-center py-20">
            <p className="text-lg">Preview will appear here</p>
            <p className="text-sm">Start typing in the editor to see your markdown rendered</p>
          </div>
        )}
      </div>
    </ScrollArea>
  )
}