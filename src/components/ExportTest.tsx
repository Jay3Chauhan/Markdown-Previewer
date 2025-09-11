import React from 'react'
import { Button } from '@/components/ui/button'
import { ExportService } from '@/services/exportService'
import { FallbackExportService } from '@/services/fallbackExportService'
import { toast } from 'sonner'

const testContent = `# Export Test Document

This is a test document to verify export functionality.

## Features to test:
- ✅ Markdown export
- ✅ HTML export  
- ✅ PDF export
- ✅ Text export
- ✅ JSON export

### Code Example
\`\`\`javascript
function test() {
  console.log("Export working!");
}
\`\`\`

> This is a blockquote to test formatting.

| Feature | Status |
|---------|---------|
| Markdown | ✅ |
| HTML | ✅ |
| PDF | ✅ |`

export function ExportTest() {
  const testExportMarkdown = async () => {
    try {
      ExportService.exportAsMarkdown(testContent)
      toast.success('Markdown export test successful')
    } catch (error) {
      console.error('Markdown export test failed:', error)
      toast.error('Markdown export test failed')
    }
  }

  const testExportHTML = async () => {
    try {
      // Simulate HTML content
      const htmlContent = '<h1>Test</h1><p>This is a test</p>'
      ExportService.exportAsHTML(testContent, htmlContent)
      toast.success('HTML export test successful')
    } catch (error) {
      console.error('HTML export test failed:', error)
      toast.error('HTML export test failed')
    }
  }

  const testExportText = async () => {
    try {
      ExportService.exportAsText(testContent)
      toast.success('Text export test successful')
    } catch (error) {
      console.error('Text export test failed:', error)
      toast.error('Text export test failed')
    }
  }

  const testExportJSON = async () => {
    try {
      ExportService.exportAsJSON(testContent)
      toast.success('JSON export test successful')
    } catch (error) {
      console.error('JSON export test failed:', error)
      toast.error('JSON export test failed')
    }
  }

  const testFallbackExport = async () => {
    try {
      FallbackExportService.exportAsMarkdown(testContent)
      toast.success('Fallback export test successful')
    } catch (error) {
      console.error('Fallback export test failed:', error)
      toast.error('Fallback export test failed')
    }
  }

  const testClipboard = async () => {
    try {
      await ExportService.copyToClipboard(testContent)
      toast.success('Clipboard test successful')
    } catch (error) {
      console.error('Clipboard test failed:', error)
      toast.error('Clipboard test failed')
    }
  }

  return (
    <div className="p-4 border rounded-lg space-y-4">
      <h3 className="text-lg font-semibold">Export Functionality Tests</h3>
      <div className="grid grid-cols-2 gap-2">
        <Button onClick={testExportMarkdown} variant="outline" size="sm">
          Test Markdown Export
        </Button>
        <Button onClick={testExportHTML} variant="outline" size="sm">
          Test HTML Export
        </Button>
        <Button onClick={testExportText} variant="outline" size="sm">
          Test Text Export
        </Button>
        <Button onClick={testExportJSON} variant="outline" size="sm">
          Test JSON Export
        </Button>
        <Button onClick={testFallbackExport} variant="outline" size="sm">
          Test Fallback Export
        </Button>
        <Button onClick={testClipboard} variant="outline" size="sm">
          Test Clipboard
        </Button>
      </div>
      <div className="text-sm text-muted-foreground">
        <p>Click the buttons above to test each export function.</p>
        <p>Check your downloads folder for exported files.</p>
      </div>
    </div>
  )
}