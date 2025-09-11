import React, { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { 
  UploadSimple, 
  Download, 
  Copy, 
  Moon, 
  Sun, 
  Monitor, 
  TextAa,
  Rows,
  Eye,
  Code,
  SidebarSimple,
  Sparkle,
  Plus,
  Printer
} from '@phosphor-icons/react'
import { useTheme } from '@/contexts/ThemeContext'
import { useSettings } from '@/contexts/SettingsContext'
import { useZenMode } from '@/contexts/ZenModeContext'
import { FileService } from '@/services/fileService'
import { ExportService } from '@/services/exportService'
import { toast } from 'sonner'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { TemplatesDialog } from '@/components/TemplatesDialog'
import { FindReplaceDialog } from '@/components/FindReplaceDialog'
import { RecentFilesDialog } from '@/components/RecentFilesDialog'
import { HelpDialog } from '@/components/HelpDialog'
import { useRecentFiles } from '@/hooks/use-recent-files'

interface ToolbarProps {
  content: string
  onContentChange: (content: string) => void
  previewHtml: string
}

export function Toolbar({ content, onContentChange, previewHtml }: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { theme, setTheme } = useTheme()
  const { editorSettings, layoutSettings, updateEditorSettings, updateLayoutSettings } = useSettings()
  const { isZenMode, toggleZenMode } = useZenMode()
  const { addRecentFile } = useRecentFiles()

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!FileService.validateMarkdownFile(file)) {
      toast.error('Please select a valid Markdown file (.md, .markdown, .mdown, .mkd)')
      return
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast.error('File size too large. Please select a file smaller than 10MB.')
      return
    }

    try {
      const content = await FileService.readFile(file)
      onContentChange(content)
      addRecentFile(file.name, content)
      toast.success(`File "${file.name}" loaded successfully`)
    } catch (error) {
      toast.error('Failed to read file. Please try again.')
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleExportMarkdown = () => {
    try {
      if (!content.trim()) {
        toast.error('No content to export')
        return
      }
      ExportService.exportAsMarkdown(content)
      toast.success('Markdown file downloaded')
    } catch (error) {
      console.error('Export markdown failed:', error)
      toast.error('Failed to export markdown file')
    }
  }

  const handleExportHTML = () => {
    try {
      if (!content.trim()) {
        toast.error('No content to export')
        return
      }
      ExportService.exportAsHTML(content, previewHtml)
      toast.success('HTML file downloaded')
    } catch (error) {
      console.error('Export HTML failed:', error)
      toast.error('Failed to export HTML file')
    }
  }

  const handleExportPDF = async () => {
    try {
      if (!content.trim()) {
        toast.error('No content to export')
        return
      }
      
      toast.info('Generating PDF...', { duration: 2000 })
      await ExportService.exportAsPDF('markdown-preview')
      toast.success('PDF file downloaded')
    } catch (error) {
      console.error('Export PDF failed:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to export PDF'
      toast.error(errorMessage)
      
      // Offer print as alternative
      if (confirm('PDF export failed. Would you like to try printing instead?')) {
        handlePrint()
      }
    }
  }

  const handlePrint = () => {
    try {
      ExportService.printDocument()
      toast.success('Print dialog opened')
    } catch (error) {
      console.error('Print failed:', error)
      toast.error('Print functionality not available')
    }
  }

  const handleExportJSON = () => {
    try {
      if (!content.trim()) {
        toast.error('No content to export')
        return
      }
      
      const metadata = {
        exportedAt: new Date().toISOString(),
        version: '1.0',
        source: 'Markdown Previewer Pro'
      }
      
      ExportService.exportAsJSON(content, metadata)
      toast.success('JSON file downloaded')
    } catch (error) {
      console.error('Export JSON failed:', error)
      toast.error('Failed to export JSON file')
    }
  }

  const handleExportText = () => {
    try {
      if (!content.trim()) {
        toast.error('No content to export')
        return
      }
      ExportService.exportAsText(content)
      toast.success('Text file downloaded')
    } catch (error) {
      console.error('Export text failed:', error)
      toast.error('Failed to export text file')
    }
  }

  const handleCopyToClipboard = async () => {
    try {
      await ExportService.copyToClipboard(content)
      toast.success('Content copied to clipboard')
    } catch (error) {
      console.error('Copy to clipboard failed:', error)
      toast.error('Failed to copy to clipboard')
    }
  }

  const handleCopyHTML = async () => {
    try {
      if (!previewHtml.trim()) {
        toast.error('No preview content to copy')
        return
      }
      await ExportService.copyAsHTML(previewHtml)
      toast.success('HTML copied to clipboard')
    } catch (error) {
      console.error('Copy HTML failed:', error)
      toast.error('Failed to copy HTML to clipboard')
    }
  }

  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun size={16} />
      case 'dark':
        return <Moon size={16} />
      default:
        return <Monitor size={16} />
    }
  }

  const getLayoutIcon = () => {
    switch (layoutSettings.layout) {
      case 'editor':
        return <Code size={16} />
      case 'preview':
        return <Eye size={16} />
      default:
        return <Rows size={16} />
    }
  }

  return (
    <div className={`flex items-center gap-2 p-4 border-b bg-card transition-all duration-300 ${
      isZenMode ? 'opacity-0 hover:opacity-100' : 'opacity-100'
    }`}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.mdown,.mkd"
        onChange={handleFileUpload}
        className="hidden"
      />
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => fileInputRef.current?.click()}
      >
        <UploadSimple size={16} className="mr-2" />
        Open File
      </Button>

      <RecentFilesDialog onLoadFile={onContentChange} />

      <Separator orientation="vertical" className="h-6" />

      <TemplatesDialog onSelectTemplate={onContentChange} />

      <FindReplaceDialog content={content} onContentChange={onContentChange} />

      <Separator orientation="vertical" className="h-6" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Download size={16} className="mr-2" />
            Export
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleExportMarkdown}>
            Export as Markdown (.md)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportHTML}>
            Export as HTML (.html)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportPDF}>
            Export as PDF (.pdf)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportText}>
            Export as Text (.txt)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportJSON}>
            Export as JSON (.json)
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handlePrint}>
            <Printer size={16} className="mr-2" />
            Print Document
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Copy size={16} className="mr-2" />
            Copy
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleCopyToClipboard}>
            Copy Markdown
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleCopyHTML}>
            Copy as HTML
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="h-6" />

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            {getLayoutIcon()}
            <span className="ml-2 hidden md:inline">Layout</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => updateLayoutSettings({ layout: 'split' })}>
            <Rows size={16} className="mr-2" />
            Split View
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => updateLayoutSettings({ layout: 'editor' })}>
            <Code size={16} className="mr-2" />
            Editor Only
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => updateLayoutSettings({ layout: 'preview' })}>
            <Eye size={16} className="mr-2" />
            Preview Only
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem 
            onClick={() => updateLayoutSettings({ showToc: !layoutSettings.showToc })}
          >
            <SidebarSimple size={16} className="mr-2" />
            {layoutSettings.showToc ? 'Hide' : 'Show'} TOC
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <TextAa size={16} className="mr-2" />
            <span className="hidden md:inline">Font</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => updateEditorSettings({ fontSize: 12 })}>
            Small (12px)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => updateEditorSettings({ fontSize: 14 })}>
            Medium (14px)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => updateEditorSettings({ fontSize: 16 })}>
            Large (16px)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => updateEditorSettings({ fontSize: 18 })}>
            Extra Large (18px)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant={isZenMode ? "default" : "outline"}
        size="sm"
        onClick={toggleZenMode}
        title="Toggle Zen Mode"
      >
        <Sparkle size={16} />
        <span className="ml-2 hidden md:inline">{isZenMode ? 'Exit Zen' : 'Zen'}</span>
      </Button>

      <div className="ml-auto flex items-center gap-2">
        <HelpDialog />
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              {getThemeIcon()}
              <span className="ml-2 hidden md:inline">Theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setTheme('light')}>
              <Sun size={16} className="mr-2" />
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('dark')}>
              <Moon size={16} className="mr-2" />
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme('system')}>
              <Monitor size={16} className="mr-2" />
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}