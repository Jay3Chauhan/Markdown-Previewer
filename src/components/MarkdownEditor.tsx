import React, { useRef, useEffect } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { useSettings } from '@/contexts/SettingsContext'
import { useKV } from '@github/spark/hooks'
import { ScrollArea } from '@/components/ui/scroll-area'

interface MarkdownEditorProps {
  content: string
  onContentChange: (content: string) => void
}

export function MarkdownEditor({ content, onContentChange }: MarkdownEditorProps) {
  const { editorSettings } = useSettings()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [, setLastContent] = useKV('last-markdown-content', '')

  useEffect(() => {
    if (editorSettings.autoSave) {
      const timeoutId = setTimeout(() => {
        setLastContent(content)
      }, 1000) // Auto-save after 1 second of inactivity

      return () => clearTimeout(timeoutId)
    }
  }, [content, editorSettings.autoSave, setLastContent])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.fontSize = `${editorSettings.fontSize}px`
      textareaRef.current.style.whiteSpace = editorSettings.wordWrap ? 'pre-wrap' : 'pre'
    }
  }, [editorSettings.fontSize, editorSettings.wordWrap])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const textarea = e.currentTarget
      const start = textarea.selectionStart
      const end = textarea.selectionEnd

      const newContent = content.substring(0, start) + '  ' + content.substring(end)
      onContentChange(newContent)

      // Set cursor position after the inserted spaces
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2
      }, 0)
    }

    // Handle Ctrl+S for manual save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault()
      setLastContent(content)
    }
  }

  return (
    <div className="h-full flex flex-col">
      {editorSettings.showLineNumbers && (
        <div className="text-xs text-muted-foreground px-4 py-2 border-b bg-muted/30">
          Lines: {content.split('\n').length} | Characters: {content.length}
        </div>
      )}
      
      <ScrollArea className="flex-1">
        <Textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Start typing your markdown here..."
          className="min-h-full resize-none border-0 rounded-none font-mono focus-visible:ring-0 focus-visible:ring-offset-0"
          style={{
            fontSize: `${editorSettings.fontSize}px`,
            whiteSpace: editorSettings.wordWrap ? 'pre-wrap' : 'pre',
            lineHeight: '1.5',
          }}
        />
      </ScrollArea>
    </div>
  )
}