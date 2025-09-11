import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Question, MagnifyingGlass, Keyboard, BookOpen, Lightbulb } from '@phosphor-icons/react'
import { ExportTest } from '@/components/ExportTest'

interface HelpItem {
  id: string
  title: string
  content: string
  category: 'basics' | 'shortcuts' | 'features' | 'tips'
  tags: string[]
}

const helpItems: HelpItem[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    content: `Welcome to Markdown Previewer Pro! Here's how to get started:

1. **Create New Document**: Use templates or start typing in the editor
2. **Real-time Preview**: See your markdown rendered instantly in the preview pane
3. **Export Options**: Save your work as MD, HTML, or PDF
4. **Themes**: Switch between light and dark modes
5. **Mobile Support**: Works perfectly on phones and tablets`,
    category: 'basics',
    tags: ['beginner', 'start', 'introduction']
  },
  {
    id: 'markdown-syntax',
    title: 'Markdown Syntax Guide',
    content: `Master markdown with these essential syntax rules:

**Headers**
\`# H1\`, \`## H2\`, \`### H3\`

**Text Formatting**
\`*italic*\`, \`**bold**\`, \`***bold italic***\`

**Lists**
\`- Item 1\` (unordered)
\`1. Item 1\` (ordered)

**Links & Images**
\`[link text](URL)\`
\`![alt text](image-URL)\`

**Code**
\`\\\`inline code\\\`\`
\`\\\`\\\`\\\`
code block
\\\`\\\`\\\`\`

**Tables**
\`| Header | Header |\`
\`|--------|--------|\`
\`| Cell   | Cell   |\``,
    category: 'basics',
    tags: ['syntax', 'formatting', 'guide']
  },
  {
    id: 'keyboard-shortcuts',
    title: 'Keyboard Shortcuts',
    content: `Speed up your workflow with these shortcuts:

**File Operations**
- \`Ctrl+O\`: Open file
- \`Ctrl+S\`: Save/Export
- \`Ctrl+N\`: New document

**Editor**
- \`Ctrl+F\`: Find & Replace
- \`Ctrl+/\`: Toggle comment
- \`Tab\`: Indent
- \`Shift+Tab\`: Outdent

**View**
- \`F11\`: Zen mode
- \`Ctrl+1\`: Editor view
- \`Ctrl+2\`: Preview view
- \`Ctrl+3\`: Split view

**Text Formatting**
- \`Ctrl+B\`: Bold
- \`Ctrl+I\`: Italic
- \`Ctrl+K\`: Insert link`,
    category: 'shortcuts',
    tags: ['keyboard', 'shortcuts', 'hotkeys', 'fast']
  },
  {
    id: 'advanced-features',
    title: 'Advanced Features',
    content: `Unlock the full potential of Markdown Previewer Pro:

**Document Analytics**
- Word count and reading time
- Readability analysis
- Content structure insights
- Writing progress tracking

**Templates**
- Professional document templates
- Blog post structures
- Technical documentation
- Meeting notes and proposals

**Collaboration**
- Share documents via URLs
- Export in multiple formats
- Recent files management
- Document versioning

**Customization**
- Adjustable font sizes
- Custom themes
- Layout preferences
- Zen mode for distraction-free writing`,
    category: 'features',
    tags: ['advanced', 'analytics', 'templates', 'collaboration']
  },
  {
    id: 'seo-optimization',
    title: 'SEO Optimization',
    content: `Make your content discoverable with built-in SEO features:

**Automatic Meta Generation**
- Title extraction from H1 headers
- Description from first paragraph
- Keywords from content analysis
- Open Graph tags for social sharing

**Content Analysis**
- Reading time calculation
- Keyword density analysis
- Heading structure optimization
- Content length recommendations

**Export Features**
- SEO-friendly HTML export
- Structured data markup
- Meta tags included
- Social media ready

**Best Practices**
- Use clear, descriptive headings
- Write compelling first paragraphs
- Include relevant keywords naturally
- Optimize for readability`,
    category: 'tips',
    tags: ['seo', 'optimization', 'meta', 'social']
  },
  {
    id: 'productivity-tips',
    title: 'Productivity Tips',
    content: `Boost your writing productivity with these tips:

**Writing Flow**
- Use Zen mode to eliminate distractions
- Start with templates for consistent structure
- Write first, format later
- Use the analytics sidebar for insights

**Organization**
- Create clear heading hierarchies
- Use task lists for actionable content
- Break long content into sections
- Include a table of contents for long documents

**Export Strategy**
- Export to HTML for web publishing
- Use PDF for professional sharing
- Keep markdown files for version control
- Leverage recent files for quick access

**Collaboration**
- Share preview URLs for feedback
- Use comments in markdown for notes
- Export with metadata for SEO
- Keep content accessible across devices`,
    category: 'tips',
    tags: ['productivity', 'workflow', 'organization', 'efficiency']
  }
]

export function HelpDialog() {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('basics')

  const filteredItems = helpItems.filter(item => {
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesTab = activeTab === 'all' || item.category === activeTab
    
    return matchesSearch && matchesTab
  })

  const categoryIcons = {
    basics: BookOpen,
    shortcuts: Keyboard,
    features: Lightbulb,
    tips: Question
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Question size={16} className="mr-2" />
          Help
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Question size={20} />
            Help & Documentation
          </DialogTitle>
          <DialogDescription>
            Learn how to use Markdown Previewer Pro effectively
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlass size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="basics" className="flex items-center gap-2">
                <BookOpen size={14} />
                Basics
              </TabsTrigger>
              <TabsTrigger value="shortcuts" className="flex items-center gap-2">
                <Keyboard size={14} />
                Shortcuts
              </TabsTrigger>
              <TabsTrigger value="features" className="flex items-center gap-2">
                <Lightbulb size={14} />
                Features
              </TabsTrigger>
              <TabsTrigger value="tips" className="flex items-center gap-2">
                <Question size={14} />
                Tips
              </TabsTrigger>
              <TabsTrigger value="troubleshoot" className="flex items-center gap-2">
                <Question size={14} />
                Troubleshoot
              </TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[500px] mt-4">
              <div className="space-y-4 pr-4">
                {activeTab === 'troubleshoot' ? (
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-4">Export Functionality Test</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        If you're having trouble with exports, use the tests below to diagnose the issue:
                      </p>
                      <ExportTest />
                    </div>
                    
                    <div className="border rounded-lg p-4">
                      <h3 className="font-semibold mb-2">Common Export Issues</h3>
                      <div className="text-sm text-muted-foreground space-y-2">
                        <p><strong>PDF Export Fails:</strong> PDF generation requires a modern browser with canvas support. Try using the Print option instead.</p>
                        <p><strong>Downloads Don't Start:</strong> Check if your browser is blocking downloads. Allow downloads for this site.</p>
                        <p><strong>Files Are Empty:</strong> Make sure you have content in the editor before exporting.</p>
                        <p><strong>Clipboard Doesn't Work:</strong> Clipboard API requires HTTPS. Some browsers may not support it.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <AnimatePresence>
                    {filteredItems.map((item, index) => {
                      const IconComponent = categoryIcons[item.category]
                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ delay: index * 0.05 }}
                          className="border rounded-lg p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between">
                            <h3 className="font-semibold flex items-center gap-2">
                              <IconComponent size={18} className="text-primary" />
                              {item.title}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {item.category}
                            </Badge>
                          </div>
                          
                          <div className="prose prose-sm max-w-none">
                            <pre className="whitespace-pre-wrap text-sm text-muted-foreground leading-relaxed">
                              {item.content}
                            </pre>
                          </div>
                          
                          <div className="flex flex-wrap gap-1">
                            {item.tags.map(tag => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                )}
              </div>
            </ScrollArea>
          </Tabs>

          {filteredItems.length === 0 && activeTab !== 'troubleshoot' && (
            <div className="text-center py-8 text-muted-foreground">
              <Question size={48} className="mx-auto mb-4 opacity-50" />
              <p>No help topics found matching your search</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}