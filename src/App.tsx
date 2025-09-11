import React, { useState, useEffect } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { SettingsProvider, useSettings } from '@/contexts/SettingsContext'
import { ZenModeProvider, useZenMode } from '@/contexts/ZenModeContext'
import { Toolbar } from '@/components/Toolbar'
import { MarkdownEditor } from '@/components/MarkdownEditor'
import { MarkdownPreview } from '@/components/MarkdownPreview'
import { TableOfContents } from '@/components/TableOfContents'
import { Sidebar } from '@/components/Sidebar'
import { useKV } from '@github/spark/hooks'
import { Toaster } from '@/components/ui/sonner'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { useIsMobile } from '@/hooks/use-mobile'
import { BarChart, Sparkle } from '@phosphor-icons/react'

const defaultMarkdown = `# Welcome to Markdown Previewer

This is a **powerful** and *beautiful* markdown editor with live preview.

## Features

- ✅ GitHub-flavored Markdown support
- ✅ Real-time preview
- ✅ Dark/Light theme
- ✅ Export to multiple formats
- ✅ Table of Contents
- ✅ Syntax highlighting
- ✅ Mobile responsive

### Code Example

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`)
}

greet('World')
\`\`\`

### Table Example

| Feature | Supported |
|---------|-----------|
| Tables | ✅ |
| Links | ✅ |
| Images | ✅ |
| Lists | ✅ |

> This is a blockquote. You can use it to highlight important information.

[Learn more about Markdown](https://guides.github.com/features/mastering-markdown/)

---

Start editing to see the magic happen! 🚀`

function AppContent() {
  const [content, setContent] = useKV('current-markdown', defaultMarkdown)
  const [previewHtml, setPreviewHtml] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { layoutSettings, updateLayoutSettings } = useSettings()
  const { isZenMode } = useZenMode()
  const isMobile = useIsMobile()

  // On mobile, force single-pane layout
  const effectiveLayout = isMobile && layoutSettings.layout === 'split' ? 'editor' : layoutSettings.layout

  const renderLayout = () => {
    switch (effectiveLayout) {
      case 'editor':
        return (
          <motion.div
            key="editor"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex"
          >
            {layoutSettings.showToc && !isMobile && (
              <TableOfContents content={content} />
            )}
            <div className="flex-1">
              <MarkdownEditor content={content} onContentChange={setContent} />
            </div>
          </motion.div>
        )

      case 'preview':
        return (
          <motion.div
            key="preview"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex"
          >
            {layoutSettings.showToc && !isMobile && (
              <TableOfContents content={content} />
            )}
            <div className="flex-1">
              <MarkdownPreview content={content} onHtmlChange={setPreviewHtml} />
            </div>
          </motion.div>
        )

      default: // split
        return (
          <motion.div
            key="split"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex"
          >
            {layoutSettings.showToc && (
              <TableOfContents content={content} />
            )}
            <div className="flex-1 border-r">
              <MarkdownEditor content={content} onContentChange={setContent} />
            </div>
            <div className="flex-1">
              <MarkdownPreview content={content} onHtmlChange={setPreviewHtml} />
            </div>
          </motion.div>
        )
    }
  }

  return (
    <div className={`h-screen flex flex-col bg-background transition-all duration-300 ${
      isZenMode ? 'zen-mode' : ''
    }`}>
      {!isZenMode && (
        <Toolbar 
          content={content} 
          onContentChange={setContent}
          previewHtml={previewHtml}
        />
      )}
      
      <div className="flex-1 flex relative">
        <AnimatePresence mode="wait">
          {renderLayout()}
        </AnimatePresence>

        {/* Sidebar */}
        <Sidebar 
          content={content}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Floating Action Buttons */}
        <div className="fixed bottom-4 right-4 flex flex-col gap-2">
          {/* Analytics Button */}
          {!sidebarOpen && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Button
                size="sm"
                onClick={() => setSidebarOpen(true)}
                className="rounded-full shadow-lg"
                title="Document Analytics"
              >
                <BarChart size={16} />
              </Button>
            </motion.div>
          )}

          {/* Mobile layout toggle */}
          {isMobile && layoutSettings.layout === 'split' && (
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateLayoutSettings({ layout: 'editor' })}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-full shadow-lg"
              >
                Editor
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateLayoutSettings({ layout: 'preview' })}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full shadow-lg"
              >
                Preview
              </motion.button>
            </div>
          )}

          {/* Zen Mode floating toolbar */}
          {isZenMode && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2 bg-card/80 backdrop-blur-sm border rounded-full p-2 shadow-lg"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateLayoutSettings({ 
                  layout: effectiveLayout === 'editor' ? 'preview' : 'editor' 
                })}
                className="rounded-full"
              >
                <Sparkle size={16} />
              </Button>
            </motion.div>
          )}
        </div>
      </div>
      
      <Toaster position="bottom-left" />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <ZenModeProvider>
          <AppContent />
        </ZenModeProvider>
      </SettingsProvider>
    </ThemeProvider>
  )
}

export default App