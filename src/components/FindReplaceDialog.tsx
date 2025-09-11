import React, { useState } from 'react'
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
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import { MagnifyingGlass, ReplaceIcon } from '@phosphor-icons/react'

interface FindReplaceDialogProps {
  content: string
  onContentChange: (content: string) => void
}

export function FindReplaceDialog({ content, onContentChange }: FindReplaceDialogProps) {
  const [open, setOpen] = useState(false)
  const [findText, setFindText] = useState('')
  const [replaceText, setReplaceText] = useState('')
  const [caseSensitive, setCaseSensitive] = useState(false)
  const [useRegex, setUseRegex] = useState(false)
  const [wholeWord, setWholeWord] = useState(false)

  const getMatches = () => {
    if (!findText) return []
    
    try {
      let searchPattern = findText
      let flags = 'g'
      
      if (!caseSensitive) flags += 'i'
      
      if (useRegex) {
        // Use the text as a regex pattern
        const regex = new RegExp(searchPattern, flags)
        const matches = Array.from(content.matchAll(regex))
        return matches.map(match => ({
          index: match.index || 0,
          text: match[0],
          length: match[0].length
        }))
      } else {
        // Escape special regex characters for literal search
        searchPattern = searchPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        
        if (wholeWord) {
          searchPattern = `\\b${searchPattern}\\b`
        }
        
        const regex = new RegExp(searchPattern, flags)
        const matches = Array.from(content.matchAll(regex))
        return matches.map(match => ({
          index: match.index || 0,
          text: match[0],
          length: match[0].length
        }))
      }
    } catch (error) {
      return []
    }
  }

  const handleReplaceAll = () => {
    if (!findText) return
    
    try {
      let searchPattern = findText
      let flags = 'g'
      
      if (!caseSensitive) flags += 'i'
      
      if (!useRegex) {
        searchPattern = searchPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        if (wholeWord) {
          searchPattern = `\\b${searchPattern}\\b`
        }
      }
      
      const regex = new RegExp(searchPattern, flags)
      const newContent = content.replace(regex, replaceText)
      
      const matches = getMatches()
      onContentChange(newContent)
      
      toast.success(`Replaced ${matches.length} occurrence${matches.length !== 1 ? 's' : ''}`)
      setOpen(false)
    } catch (error) {
      toast.error('Invalid regular expression')
    }
  }

  const handleReplaceFirst = () => {
    if (!findText) return
    
    try {
      let searchPattern = findText
      let flags = caseSensitive ? '' : 'i'
      
      if (!useRegex) {
        searchPattern = searchPattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        if (wholeWord) {
          searchPattern = `\\b${searchPattern}\\b`
        }
      }
      
      const regex = new RegExp(searchPattern, flags)
      const newContent = content.replace(regex, replaceText)
      
      if (newContent !== content) {
        onContentChange(newContent)
        toast.success('Replaced first occurrence')
        setOpen(false)
      } else {
        toast.info('No matches found')
      }
    } catch (error) {
      toast.error('Invalid regular expression')
    }
  }

  const matches = getMatches()

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <MagnifyingGlass size={16} className="mr-2" />
          Find & Replace
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ReplaceIcon size={20} />
            Find & Replace
          </DialogTitle>
          <DialogDescription>
            Search and replace text in your document
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="find-text">Find</Label>
            <Input
              id="find-text"
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              placeholder="Enter text to find..."
            />
            {findText && (
              <p className="text-xs text-muted-foreground">
                {matches.length} match{matches.length !== 1 ? 'es' : ''} found
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="replace-text">Replace with</Label>
            <Input
              id="replace-text"
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              placeholder="Enter replacement text..."
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="case-sensitive"
                checked={caseSensitive}
                onCheckedChange={(checked) => setCaseSensitive(checked as boolean)}
              />
              <Label htmlFor="case-sensitive" className="text-sm">
                Case sensitive
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="whole-word"
                checked={wholeWord}
                onCheckedChange={(checked) => setWholeWord(checked as boolean)}
                disabled={useRegex}
              />
              <Label htmlFor="whole-word" className="text-sm">
                Whole word only
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="use-regex"
                checked={useRegex}
                onCheckedChange={(checked) => {
                  setUseRegex(checked as boolean)
                  if (checked) setWholeWord(false)
                }}
              />
              <Label htmlFor="use-regex" className="text-sm">
                Use regular expressions
              </Label>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleReplaceFirst}
              disabled={!findText || matches.length === 0}
              className="flex-1"
            >
              Replace First
            </Button>
            <Button
              onClick={handleReplaceAll}
              disabled={!findText || matches.length === 0}
              variant="outline"
              className="flex-1"
            >
              Replace All
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}